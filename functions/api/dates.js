// Cloudflare Pages Function: GET /api/dates
// Lists pickup days that are already full. It returns dates only, no order details.
import config from '../../public/js/config.js';
import { fullDays } from '../../lib/square.js';

export async function onRequestGet({ env }) {
  let full = [];
  if (config.payments === 'square' && env.SQUARE_ACCESS_TOKEN && env.SQUARE_LOCATION_ID) {
    try { full = await fullDays(env, config); } catch (e) { console.error(e.message); }
  }
  return new Response(JSON.stringify({ full }), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=30' } });
}
