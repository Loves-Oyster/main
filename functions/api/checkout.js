// Cloudflare Pages Function: POST /api/checkout
// Re-prices the cart from menu.js, asks Square for a payment page, returns its link.
// Card details are typed on Square's page and never reach this site.
import config from '../../public/js/config.js';
import { menu, deals } from '../../public/js/menu.js';
import { priceCart, checkMinimum, checkCustomer, pickupDates, withFull, toUtc, OrderError } from '../../public/js/order.js';
import { fullDays, squareHost, squareHeaders } from '../../lib/square.js';

const reply = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

export function squareRequest(body, origin, locationId, now, full) {
  const cart = checkMinimum(priceCart(body.cart, menu, config, deals), config);
  const who = checkCustomer(body.customer, withFull(config, full), now);
  if (!/^[\w-]{16,64}$/.test(body.requestId || '')) throw new OrderError('Refresh the page and try again.');
  return {
    idempotency_key: body.requestId,
    order: {
      location_id: locationId,
      line_items: cart.items.map(i => ({
        name: i.item.name,
        variation_name: i.size,
        quantity: String(i.qty),
        base_price_money: { amount: i.unit, currency: 'USD' },
        ...(i.details.length && { note: i.details.join('; ').slice(0, 500) }),
      })),
      ...(config.taxPercent > 0 && { taxes: [{ uid: 'sales-tax', name: 'Sales tax', percentage: String(config.taxPercent), scope: 'ORDER' }] }),
      ...(cart.savings.length && { discounts: cart.savings.map(s => ({ uid: 'deal-' + s.id, name: s.name, amount_money: { amount: s.amount, currency: 'USD' }, scope: 'ORDER' })) }),
      fulfillments: [{
        type: 'PICKUP',
        state: 'PROPOSED',
        pickup_details: {
          schedule_type: 'SCHEDULED',
          pickup_at: toUtc(who.date, who.time, config.timezone),
          recipient: { display_name: who.name, email_address: who.email, phone_number: who.phone },
          ...(who.note && { note: who.note }),
        },
      }],
    },
    checkout_options: {
      redirect_url: origin + '/thanks.html',
      allow_tipping: !!config.allowTips,
      ask_for_shipping_address: false,
      accepted_payment_methods: { apple_pay: true, google_pay: true, cash_app_pay: true, afterpay_clearpay: false },
    },
    pre_populated_data: { buyer_email: who.email, buyer_phone_number: who.phone },
  };
}

export async function onRequestPost({ request, env }) {
  const { origin } = new URL(request.url);
  if (request.headers.get('origin') !== origin) return reply(403, { error: 'Order from our website.' });
  if (config.payments !== 'square' || !env.SQUARE_ACCESS_TOKEN || !env.SQUARE_LOCATION_ID)
    return reply(503, { error: 'Online payment is not set up yet. Text us your order instead.' });

  const text = await request.text();
  if (text.length > 20000) return reply(413, { error: 'That order is too large to send. Text us instead.' });
  let payload;
  try {
    const body = JSON.parse(text);
    payload = squareRequest(body, origin, env.SQUARE_LOCATION_ID);   // check the order before asking Square anything
    let full;
    try { full = await fullDays(env, config); }
    catch (e) { console.error(e.message); return reply(502, { error: 'We could not check that pickup day. You have not been charged. Try again, or text us your order.' }); }
    if (!pickupDates(withFull(config, full).pickup, config.timezone).includes(body.customer.date))
      return reply(409, { error: 'That day just filled up. We moved you to the next open day. Check it, then continue.', full });
  } catch (e) {
    return reply(400, { error: e instanceof OrderError ? e.message : 'We could not read that order. Refresh the page and try again.' });
  }

  try {
    const res = await fetch(`https://${squareHost(env)}/v2/online-checkout/payment-links`, {
      method: 'POST',
      headers: squareHeaders(env),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.payment_link?.url) return reply(200, { url: data.payment_link.url, orderId: data.payment_link.order_id });
    console.error('Square refused the order', res.status, JSON.stringify(data.errors));
  } catch (e) {
    console.error('Square could not be reached', e.message);
  }
  return reply(502, { error: 'The payment page did not open. You have not been charged. Try again, or text us your order.' });
}
