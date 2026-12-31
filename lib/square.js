// Counts paid pickup orders in Square and lists the days that are full.
import { countByDay } from '../public/js/order.js';

export const squareHost = env => env.SQUARE_ENV === 'production' ? 'connect.squareup.com' : 'connect.squareupsandbox.com';
export const squareHeaders = env => ({ authorization: `Bearer ${env.SQUARE_ACCESS_TOKEN}`, 'content-type': 'application/json', 'square-version': '2026-12-16' });

export async function fullDays(env, config) {
  const limit = config.pickup.perDay;
  if (!limit) return [];
  const orders = [];
  let cursor;
  do {
    const res = await fetch(`https://${squareHost(env)}/v2/orders/search`, {
      method: 'POST', headers: squareHeaders(env),
      body: JSON.stringify({
        location_ids: [env.SQUARE_LOCATION_ID], limit: 500, ...(cursor && { cursor }),
        query: {
          filter: {
            state_filter: { states: ['OPEN', 'COMPLETED'] },   // unpaid orders are DRAFT and do not count
            fulfillment_filter: { fulfillment_types: ['PICKUP'] },
            date_time_filter: { created_at: { start_at: new Date(Date.now() - 45 * 864e5).toISOString() } },
          },
          sort: { sort_field: 'CREATED_AT', sort_order: 'DESC' },
        },
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(`Square order search failed: ${res.status} ${JSON.stringify(data.errors)}`);
    orders.push(...(data.orders || []));
    cursor = data.cursor;
  } while (cursor);
  return Object.entries(countByDay(orders, config.timezone)).filter(([, n]) => n >= limit).map(([d]) => d);
}
