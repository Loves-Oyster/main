import test from 'node:test';
import assert from 'node:assert/strict';
import config from '../public/js/config.js';
import { menu, categories, deals } from '../public/js/menu.js';
import { cashAppLink, countByDay, withFull, priceCart, checkMinimum, pickupDates, nextPorchDay, toUtc, checkCustomer } from '../public/js/order.js';
import { onRequestPost as pickupPost } from '../functions/api/pickup.js';
import { squareRequest, onRequestPost } from '../functions/api/checkout.js';

// Fixed test data, so editing the real menu does not break these.
const m = [{ id: 'rods', name: 'Rods', sizes: [{ id: 'd', name: 'Dozen', price: 22.1 }], choices: [{ id: 's', name: 'Style', options: [{ id: 'a', name: 'Plain' }, { id: 'b', name: 'Theme', add: 15 }] }], ask: { id: 'c', label: 'Colors?', required: true } },
  { id: 'gone', name: 'Gone', soldOut: true, sizes: [{ id: 'd', name: 'One', price: 5 }] }];
const line = { id: 'rods', size: 'd', choices: { s: 'b' }, answer: 'Blue', qty: 2, price: 0.01 };
const now = new Date('2026-12-31T02:27:00Z'); // Wed Dec 30, 8:27 PM in Chicago
const tz = 'America/Chicago';
const pickup = { minDays: 7, maxDays: 10, days: [4, 5, 6], times: ['09:00'], closed: ['2027-01-08'] };

test('menu is well formed', () => {
  assert.equal(new Set(menu.map(i => i.id)).size, menu.length, 'two items share an id');
  for (const i of menu) { assert.match(i.id, /^[a-z0-9-]+$/); assert.ok(i.sizes.length); for (const s of i.sizes) assert.ok(s.price > 0, i.id); assert.ok(categories.includes(i.category), `${i.id}: category is not in the list`); assert.ok(!i.deal || deals.some(d => d.id === i.deal), `${i.id}: unknown deal`); if (config.payments === 'square' || config.cashApp) assert.ok(i.contains, `${i.id}: add its allergens before taking payment`); }
});
test('prices come from the menu, not the browser', () => {
  const c = priceCart([line], m, { taxPercent: 6 });
  assert.deepEqual([c.subtotal, c.tax, c.total], [7420, 445, 7865]);
});
test('any 3 danishes cost $10', () => {
  const dm = ['a', 'b'].map(id => ({ id, name: id, deal: 'd', sizes: [{ id: 'one', name: 'Each', price: 3.5 }] })), dd = [{ id: 'd', name: '3 for $10', qty: 3, price: 10 }];
  const total = (a, b) => priceCart([['a', a], ['b', b]].filter(x => x[1]).map(([id, qty]) => ({ id, size: 'one', qty })), dm, {}, dd).total;
  assert.deepEqual([total(1, 0), total(1, 1), total(2, 1), total(3, 1), total(3, 3), total(5, 2)], [350, 700, 1000, 1350, 2000, 2350]);
});
test('orders under the minimum are refused', () => {
  const m1 = [{ id: 'a', name: 'A', deal: 'd', sizes: [{ id: 'one', name: 'Each', price: 3.5 }] }], dd = [{ id: 'd', name: '3 for $10', qty: 3, price: 10 }];
  const go = qty => checkMinimum(priceCart([{ id: 'a', size: 'one', qty }], m1, {}, dd), { minOrder: 10 });
  assert.throws(() => go(2), /Add \$3\.00 more/);
  assert.equal(go(3).total, 1000);
  if (config.minOrder > 0) assert.throws(() => squareRequest({ ...body(), cart: [{ id: 'lemon-cupcake', size: 'one', qty: 1 }] }, 'https://x.com', 'L'));
});
test('bad carts are refused', () => {
  for (const bad of [[], [{ ...line, qty: -1 }], [{ ...line, qty: 1.5 }], [{ ...line, size: 'x' }], [{ ...line, answer: ' ' }], [{ ...line, choices: {} }], [{ id: 'gone', size: 'd', qty: 1 }], [null]])
    assert.throws(() => priceCart(bad, m, {}));
});
test('orders are ready in 7 to 10 days', () => {
  assert.deepEqual(pickupDates(pickup, tz, now), ['2027-01-07', '2027-01-09']);
  assert.deepEqual(pickupDates({ ...pickup, days: [0, 1, 2, 3, 4, 5, 6], closed: [] }, tz, now), ['2027-01-06', '2027-01-07', '2027-01-08', '2027-01-09']);
  assert.deepEqual(pickupDates({ ...pickup, closed: ['2027-01-07', '2027-01-08', '2027-01-09'] }, tz, now), ['2027-01-14'], 'a closed week moves to the next open day');
});
test('next porch day', () => {
  const p = { days: [6, 0], open: '09:30', close: '17:30' };
  assert.deepEqual(nextPorchDay(p, tz, now), { date: '2027-01-02', open: false });
  assert.deepEqual(nextPorchDay(p, tz, new Date('2027-01-02T18:00Z')), { date: '2027-01-02', open: true });
  assert.equal(nextPorchDay(p, tz, new Date('2027-01-04T00:00Z')).date, '2027-01-09');
});
test('pickup time converts in winter and summer', () => {
  assert.equal(toUtc('2027-01-08', '09:00', tz), '2027-01-08T15:00:00.000Z');
  assert.equal(toUtc('2027-07-08', '09:00', tz), '2027-07-08T14:00:00.000Z');
});
const customer = () => ({ name: 'Sam', phone: '(555) 010-0142', email: 'sam@example.com', date: pickupDates(config.pickup, config.timezone)[0], time: config.pickup.times[0] });
test('customer details are checked', () => {
  assert.equal(checkCustomer(customer(), config).phone, '+15550100142');
  for (const k of ['name', 'phone', 'email', 'date', 'time']) assert.throws(() => checkCustomer({ ...customer(), [k]: '' }, config));
});
const real = () => { const i = menu.find(i => !i.soldOut); return { id: i.id, size: i.sizes[0].id, qty: 20, answer: 'Blue', choices: Object.fromEntries((i.choices || []).map(c => [c.id, c.options[0].id])) }; };
const body = () => ({ cart: [real()], customer: customer(), requestId: crypto.randomUUID() });
test('Square request has the right shape', () => {
  const r = squareRequest(body(), 'https://x.com', 'LOC');
  assert.equal(r.order.location_id, 'LOC');
  assert.equal(r.order.fulfillments[0].type, 'PICKUP');
  assert.ok(Number.isInteger(r.order.line_items[0].base_price_money.amount));
  assert.equal(r.order.discounts?.length || 0, priceCart([real()], menu, config, deals).savings.length);
  const d = menu.filter(i => i.deal === 'danish').slice(0, 3);
  if (d.length === 3) assert.equal(squareRequest({ ...body(), cart: d.map(i => ({ id: i.id, size: i.sizes[0].id, qty: 1 })) }, 'https://x.com', 'LOC').order.discounts[0].amount_money.amount, 50);
  assert.equal(r.checkout_options.redirect_url, 'https://x.com/thanks.html');
});
test('checkout endpoint', async t => {
  const was = config.payments; config.payments = 'square';
  t.after(() => { config.payments = was; });
  const env = { SQUARE_ACCESS_TOKEN: 't', SQUARE_LOCATION_ID: 'L' };
  const send = (b, origin = 'https://x.com', e = env) => onRequestPost({ env: e, request: new Request('https://x.com/api/checkout', { method: 'POST', headers: { origin }, body: typeof b === 'string' ? b : JSON.stringify(b) }) });
  const calls = [];
  let booked = [];
  t.mock.method(globalThis, 'fetch', async (u, o) => { if (u.endsWith('/orders/search')) return Response.json({ orders: booked }); calls.push([u, o]); return Response.json({ payment_link: { url: 'https://sandbox.square.link/u/abc' } }); });
  t.mock.method(console, 'error', () => {});
  const ok = await send(body());
  assert.equal((await ok.json()).url, 'https://sandbox.square.link/u/abc');
  assert.match(calls[0][0], /squareupsandbox/, 'defaults to sandbox');
  assert.equal((await send(body(), 'https://evil.com')).status, 403);
  assert.equal((await send('nope')).status, 400);
  assert.equal((await send('null')).status, 400);
  assert.equal((await send(body(), undefined, {})).status, 503);
  assert.equal(calls.length, 1);
  const c = customer(), pickup_at = toUtc(c.date, c.time, config.timezone), one = { fulfillments: [{ type: 'PICKUP', state: 'PROPOSED', pickup_details: { pickup_at } }] };
  booked = Array(config.pickup.perDay - 1).fill(one);
  assert.equal((await send(body())).status, 200, 'the last spot can be booked');
  booked = Array(config.pickup.perDay).fill(one);
  const no = await send(body());
  assert.equal(no.status, 409);
  assert.deepEqual((await no.json()).full, [c.date]);
  assert.equal(calls.length, 2, 'no payment page for a full day');
  globalThis.fetch.mock.mockImplementation(async () => Response.json({ errors: [{ code: 'UNAUTHORIZED' }] }, { status: 401 }));
  assert.equal((await send(body())).status, 502);
});

test('address is given only for a paid order at this bakery', async t => {
  const was = config.payments; config.payments = 'square';
  t.after(() => { config.payments = was; });
  const env = { SQUARE_ACCESS_TOKEN: 't', SQUARE_LOCATION_ID: 'L', PICKUP_ADDRESS: '1 Test St' };
  const paid = { location_id: 'L', state: 'OPEN', tenders: [{}], net_amount_due_money: { amount: 0 }, fulfillments: [{ pickup_details: { pickup_at: '2027-01-08T15:00:00Z' } }] };
  let order = paid;
  t.mock.method(globalThis, 'fetch', async () => Response.json({ order }));
  const ask = async (orderId = 'ORDER1234567', origin = 'https://x.com') => { const r = await pickupPost({ env, request: new Request('https://x.com/api/pickup', { method: 'POST', headers: { origin }, body: JSON.stringify({ orderId }) }) }); return [r.status, await r.json()]; };
  const [s, d] = await ask();
  assert.equal(s, 200); assert.equal(d.address, '1 Test St'); assert.match(d.ready, /Friday, January 8 at 9:00\sAM/);
  for (order of [{ ...paid, state: 'DRAFT' }, { ...paid, tenders: [] }, { ...paid, location_id: 'other' }, { ...paid, net_amount_due_money: { amount: 5 } }, { ...paid, state: 'CANCELED' }, undefined])
    assert.equal((await ask())[1].address, undefined);
  order = paid;
  assert.equal((await ask('../locations'))[0], 400);
  assert.equal((await ask(undefined, 'https://evil.com'))[0], 403);
});

test('full days are counted in local time and skipped', () => {
  const o = (at, state = 'PROPOSED') => ({ fulfillments: [{ type: 'PICKUP', state, pickup_details: { pickup_at: at } }] });
  assert.deepEqual(countByDay([o('2027-01-07T04:00:00Z'), o('2027-01-06T15:00:00Z'), o('2027-01-06T15:00:00Z', 'CANCELED'), {}], tz), { '2027-01-06': 2 });
  const c = { pickup: { minDays: 7, maxDays: 10, days: [0, 1, 2, 3, 4, 5, 6], closed: [] } };
  assert.deepEqual(pickupDates(withFull(c, ['2027-01-06']).pickup, tz, now), ['2027-01-07', '2027-01-08', '2027-01-09']);
  assert.deepEqual(pickupDates(withFull(c, ['2027-01-06', '2027-01-07', '2027-01-08', '2027-01-09']).pickup, tz, now), ['2027-01-10']);
});

test('Cash App links', () => {
  assert.equal(cashAppLink('$MyBakery', 1350), 'https://cash.app/$MyBakery/13.50');
  assert.equal(cashAppLink('MyBakery'), 'https://cash.app/$MyBakery');
  for (const bad of ['', '$', '$a/b', '$a?x=1', 'https://evil.com']) assert.equal(cashAppLink(bad, 100), '');
  if (config.cashApp) assert.ok(cashAppLink(config.cashApp), 'cashApp in config.js is not a valid $Cashtag');
});
