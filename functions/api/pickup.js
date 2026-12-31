// Cloudflare Pages Function: POST /api/pickup
// Gives the pickup address only after Square says the order is paid.
// The address lives in the PICKUP_ADDRESS setting in Cloudflare, never in this code.
import config from '../../public/js/config.js';

const reply = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

export async function onRequestPost({ request, env }) {
  if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403, {});
  if (config.payments !== 'square' || !env.SQUARE_ACCESS_TOKEN || !env.SQUARE_LOCATION_ID || !env.PICKUP_ADDRESS) return reply(503, {});
  let id;
  try { id = JSON.parse((await request.text()).slice(0, 500)).orderId; } catch {}
  if (typeof id !== 'string' || !/^[\w-]{10,192}$/.test(id)) return reply(400, {});
  const host = env.SQUARE_ENV === 'production' ? 'connect.squareup.com' : 'connect.squareupsandbox.com';
  try {
    const res = await fetch(`https://${host}/v2/orders/${id}`, { headers: { authorization: `Bearer ${env.SQUARE_ACCESS_TOKEN}`, 'square-version': '2026-12-16' } });
    const { order } = await res.json();
    const paid = res.ok && order?.location_id === env.SQUARE_LOCATION_ID && ['OPEN', 'COMPLETED'].includes(order.state)
      && order.tenders?.length > 0 && order.net_amount_due_money?.amount === 0;
    if (!paid) return reply(202, { pending: true });
    const at = order.fulfillments?.[0]?.pickup_details?.pickup_at;
    const ready = at && new Intl.DateTimeFormat('en-US', { timeZone: config.timezone, weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(at));
    return reply(200, { address: env.PICKUP_ADDRESS, ready });
  } catch (e) {
    console.error('Could not check the order', e.message);
    return reply(502, {});
  }
}
