// Prices, dates and order checks. Used by the website AND by the payment
// function, so the server never trusts a price sent by a browser.
export class OrderError extends Error {}
const fail = m => { throw new OrderError(m); };
const cents = d => Math.round((d || 0) * 100);
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
export const money = c => '$' + (c / 100).toFixed(2);

export function priceLine(line, menu) {
  const item = menu.find(i => i.id === line?.id) || fail('An item in your cart is no longer on the menu. Remove it to continue.');
  if (item.soldOut) fail(`${item.name} is sold out. Remove it to continue.`);
  const size = item.sizes.find(s => s.id === line.size) || fail(`Choose a size for ${item.name}.`);
  const qty = Number(line.qty);
  if (!Number.isInteger(qty) || qty < 1 || qty > 20) fail('Quantities can be 1 to 20. For more, text us.');
  let unit = cents(size.price);
  const details = [];
  for (const c of item.choices || []) {
    const o = c.options.find(o => o.id === line.choices?.[c.id]) || fail(`Choose an option for ${c.name.toLowerCase()}.`);
    unit += cents(o.add);
    details.push(`${c.name}: ${o.name}`);
  }
  if (item.ask) {
    const a = clean(line.answer, 200);
    if (!a && item.ask.required) fail(`Answer this first: ${item.ask.label}`);
    if (a) details.push(`${item.ask.label} ${a}`);
  }
  return { item, size: size.name, qty, unit, total: unit * qty, details };
}

// Takes the deal price off each full set, such as every 3 danishes.
export function dealSavings(items, deals = []) {
  return deals.map(d => {
    const units = items.filter(i => i.item.deal === d.id).flatMap(i => Array(i.qty).fill(i.unit)).sort((a, b) => b - a);
    const sets = Math.floor(units.length / d.qty);
    return { id: d.id, name: d.name, amount: units.slice(0, sets * d.qty).reduce((n, u) => n + u, 0) - sets * cents(d.price) };
  }).filter(d => d.amount > 0);
}

export function priceCart(lines, menu, config, deals) {
  if (!Array.isArray(lines) || !lines.length) fail('Your cart is empty.');
  if (lines.length > 30) fail('That is a big order! Text us and we will set it up with you.');
  const items = lines.map(l => priceLine(l, menu));
  const subtotal = items.reduce((n, i) => n + i.total, 0);
  const savings = dealSavings(items, deals), net = subtotal - savings.reduce((n, s) => n + s.amount, 0);
  const tax = Math.round(net * (config.taxPercent || 0) / 100);
  return { items, subtotal, savings, tax, total: net + tax };
}

// How many cents a cart is below the minimum order. 0 when it is met.
export const shortBy = (c, config) => Math.max(0, cents(config.minOrder) - (c.total - c.tax));
export const shortText = (n, config) => `Orders start at ${money(cents(config.minOrder)).replace('.00', '')}. Add ${money(n)} more to check out.`;
export function checkMinimum(c, config) { const n = shortBy(c, config); if (n) fail(shortText(n, config)); return c; }

// A Cash App link with the amount filled in. Returns '' if the $Cashtag is missing or not valid.
export function cashAppLink(tag, amount) {
  const t = String(tag || '').trim().replace(/^\$/, '');
  return /^[A-Za-z][\w-]{0,19}$/.test(t) ? `https://cash.app/$${t}${amount ? '/' + (amount / 100).toFixed(2) : ''}` : '';
}

// Dates are plain 'YYYY-MM-DD' strings in the bakery's own time zone.
export const today = (tz, now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00Z') + n * 864e5).toISOString().slice(0, 10);
const weekday = d => new Date(d + 'T00:00Z').getUTCDay();

export function pickupDates(p, tz, now) {
  const out = [], start = today(tz, now);
  // If days off leave nothing in the usual window, offer the first open day after it.
  for (let i = p.minDays; i <= p.maxDays || (!out.length && i < p.minDays + 120); i++) {
    const d = addDays(start, i);
    if (p.days.includes(weekday(d)) && !p.closed.includes(d)) out.push(d);
  }
  return out;
}
// The settings with full days treated as days off.
export const withFull = (config, full = []) => ({ ...config, pickup: { ...config.pickup, closed: [...config.pickup.closed, ...full] } });
export function countByDay(orders, tz) {
  const days = {};
  for (const o of orders) {
    const f = o.fulfillments?.find(f => f.type === 'PICKUP' && !['CANCELED', 'FAILED'].includes(f.state));
    const at = f?.pickup_details?.pickup_at;
    if (at) { const d = today(tz, new Date(at)); days[d] = (days[d] || 0) + 1; }
  }
  return days;
}
export function nextPorchDay(p, tz, now = new Date()) {
  const start = today(tz, now);
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(now);
  for (let i = 0; i < 8; i++) {
    const d = addDays(start, i);
    if (p.days.includes(weekday(d)) && (i || time < p.close)) return { date: d, open: !i && time >= p.open };
  }
  return null;
}
export const longDate = d => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(d + 'T00:00Z'));
export const clock = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };

// '2027-01-08' + '09:00' in the bakery's time zone -> exact UTC time.
export function toUtc(date, time, tz) {
  const want = Date.parse(`${date}T${time}:00Z`);
  let t = want;
  for (let i = 0; i < 2; i++) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(t)).map(x => [x.type, x.value]));
    t += want - Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`);
  }
  return new Date(t).toISOString();
}

export function checkCustomer(c, config, now) {
  const name = clean(c?.name, 80), email = clean(c?.email, 120), note = clean(c?.note, 300);
  const digits = String(c?.phone ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  if (!name) fail('Enter your name.');
  if (digits.length !== 10) fail('Enter a 10-digit phone number.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('Enter an email address, such as sam@example.com.');
  if (!pickupDates(config.pickup, config.timezone, now).includes(c.date)) fail('Choose a pickup date.');
  if (!config.pickup.times.includes(c.time)) fail('Choose a pickup time.');
  return { name, email, note, phone: '+1' + digits, date: c.date, time: c.time };
}
