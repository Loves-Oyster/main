import config from './config.js';
import { menu, categories, porchMenu, deals } from './menu.js';
import { art, porch, frame as photoFrame } from './art.js';
import { money, cashAppLink, priceLine, priceCart, checkMinimum, shortBy, shortText, dealSavings, pickupDates, nextPorchDay, withFull, longDate, clock, checkCustomer, OrderError } from './order.js';

const $ = s => document.querySelector(s);
const h = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const main = $('#main'), store = (s, k) => ({
  get() { try { return JSON.parse(s().getItem(k)); } catch { return null; } },
  set(v) { try { s().setItem(k, JSON.stringify(v)); } catch {} },
});
const cartStore = store(() => localStorage, 'porch-cart'), draftStore = store(() => sessionStorage, 'porch-checkout');
const saved = cartStore.get();
let cart = Array.isArray(saved) ? saved.filter(l => menu.some(i => i.id === l?.id)) : [];
let full = [];   // pickup days that already have the most orders we can bake
const openDates = () => pickupDates(withFull(config, full).pickup, config.timezone);
const say = t => { $('#status').textContent = t; };
const tel = config.phone.replace(/[^\d+]/g, '');
const usd = d => money(Math.round(d * 100)).replace('.00', '');
const pic = i => `<div class="pic ${h(i.tint)}">${i.photo ? `<img src="${h(i.photo)}" alt="${h(i.name)}" loading="lazy">` : art(i.art, h(i.name.toLowerCase()))}</div>`;
const priceText = i => { const p = i.sizes.map(s => s.price), lo = Math.min(...p), hi = Math.max(...p); return usd(lo) + (hi > lo ? ` to ${usd(hi)}` : i.sizes.length > 1 ? '' : ' each'); };
const dealNote = i => deals.find(d => d.id === i.deal)?.note || '';
const card = i => `<li class="item">${pic(i)}<h3><a href="#item-${h(i.id)}">${h(i.name)}</a></h3><p class="price">${i.soldOut ? '<span class="gone">Sold out</span>' : priceText(i)}</p></li>`;

function frame() {
  document.title = `${config.name}, ${config.kind[0].toLowerCase()}${config.kind.slice(1)}`;
  $('#notice').innerHTML = config.preview ? '<div class="notice"><p class="wrap">Preview: the hours, contact details and policies are samples.</p></div>' : '';
  $('#header').innerHTML = `<div class="wrap bar"><a class="logo" href="#home">${h(config.name)}<small>${h(config.kind)}</small></a>
    <nav aria-label="Main"><a href="#menu">Menu</a><a href="#porch">The porch</a><a href="#about">About</a><a href="#questions">Questions</a></nav>
    <a class="cart" href="#cart">Cart <b id="count">0</b></a></div>`;
  const links = [['Instagram', config.instagram], ['Facebook', config.facebook], ['Get our emails', config.newsletter]].filter(l => l[1]);
  $('#footer').innerHTML = `<div class="wrap"><div class="foot"><div><span class="logo">${h(config.name)}</span><p>${h(config.kind)}</p><p>Orders are for porch pickup only.</p></div>
    <div><h2>Get in touch</h2><a href="sms:${h(tel)}">${h(config.phone)}</a><br><a href="mailto:${h(config.email)}">${h(config.email)}</a></div>
    <div><h2>${links.length ? 'Follow along' : 'Order'}</h2>${(links.length ? links : [['See the menu', '#menu'], ['Your cart', '#cart']]).map(([t, u]) => `<a href="${h(u)}">${t}</a>`).join('<br>')}</div></div>
    <p class="small">${h(config.homeKitchen)}</p></div>`;
}
function save() { cartStore.set(cart); $('#count').textContent = cart.reduce((n, l) => n + l.qty, 0); }

function home() {
  const p = config.porch, next = nextPorchDay(p, config.timezone), a = config.about;
  main.innerHTML = `<section class="hero"><div class="wrap"><div class="hero-text"><h1 tabindex="-1">${h(config.tagline)}</h1><p>${h(config.intro)}</p>
    <div class="acts"><a class="btn" href="#menu">See the menu</a><a class="btn line" href="#porch">Visit the porch</a></div></div><div class="hero-art">${porch()}</div></div></section>
  <section class="band"><div class="wrap"><div class="head"><h2>Made to order</h2><a href="#menu">See all ${menu.length} treats</a></div><ul class="grid">${menu.filter(i => i.featured).slice(0, 4).map(card).join('')}</ul></div></section>
  <section class="band porch" id="porch"><div class="wrap"><div><h2>${next?.open ? 'The porch is open' : 'Next time the porch is open'}</h2>
    <p class="when">${next ? longDate(next.date).replace(/, \d{4}$/, '') : 'Back soon'}</p><p class="hours">${clock(p.open)} to ${clock(p.close)}, or until sold out</p><p>${h(config.city)}. ${h(p.findUs)}</p><p>${h(p.payNote)}</p>
    ${p.payLink || cashAppLink(config.cashApp) ? scanLink({ href: p.payLink || cashAppLink(config.cashApp), label: `Pay for porch treats${p.payLink ? '' : ' with Cash App'}`, title: 'Scan to pay', note: `Point your phone’s camera at the code, then enter the total for the treats you took.` }) : ''}</div>
    <div class="slate"><h3>On the porch this weekend</h3><ul>${porchMenu.map(i => `<li${i.soldOut ? ' class="out"' : ''}><span>${h(i.name)}</span><span>${i.soldOut ? 'Sold out' : money(i.price * 100)}</span></li>`).join('')}</ul></div></div></section>
  <section class="band"><div class="wrap"><h2>How ordering works</h2><ol class="steps">
    <li><h3>Choose your treats</h3><p>Pick your flavors and how many you want. ${h(deals.map(d => d.note + '.').join(' '))}${config.minOrder ? ` Orders start at ${usd(config.minOrder)}.` : ''}</p></li>
    <li><h3>See your ready date</h3><p>We bake to order. Your treats are ready in ${config.pickup.minDays} to ${config.pickup.maxDays} days.</p></li>
    <li><h3>Come to the porch</h3><p>We send the full address after you order. Your box will have your name on it.</p></li></ol></div></section>
  <section class="band about" id="about"><div class="wrap"><div><h2>${h(a.heading)}</h2>${a.lead ? `<p class="lead">${h(a.lead)}</p>` : ''}${a.text.map(t => `<p>${h(t)}</p>`).join('')}${a.signoff ? `<p class="sign">${a.signoff.map(h).join('<br>')}</p>` : ''}</div>
    ${a.photo ? `<div class="framed">${photoFrame()}<img src="${h(a.photo)}" alt="${h(a.photoAlt)}" loading="lazy"></div>` : `<div class="pic">${art('danish-cherry', 'cherry danishes')}</div>`}</div></section>
  ${config.reviews.length ? `<section class="band"><div class="wrap"><h2>What neighbors say</h2><div class="quotes">${config.reviews.map(r => `<figure><blockquote>${h(r.quote)}</blockquote><figcaption>${h(r.name)}</figcaption></figure>`).join('')}</div></div></section>` : ''}
  <section class="band faq" id="questions"><div class="wrap"><div><h2>Questions</h2><p style="margin-top:16px">Something else? Text us at <a href="sms:${h(tel)}">${h(config.phone)}</a>.</p></div><div>${config.faq.map(([q, t]) => `<details><summary>${h(q)}</summary><p>${h(t)}</p></details>`).join('')}</div></div></section>`;
}

let filter = 'All';
function menuPage() {
  const used = categories.filter(c => menu.some(i => i.category === c));
  main.innerHTML = `<div class="wrap page"><h1 tabindex="-1">Menu</h1><div class="chips" role="group" aria-label="Filter the menu">${['All', ...used].map(c => `<button data-filter="${h(c)}" aria-pressed="${c === filter}">${h(c)}</button>`).join('')}</div>
    <ul class="grid">${menu.filter(i => filter === 'All' || i.category === filter).map(card).join('')}</ul></div>`;
}

function itemPage(id) {
  const i = menu.find(m => m.id === id);
  if (!i) { main.innerHTML = '<div class="wrap page narrow"><h1 tabindex="-1">That treat is not on the menu</h1><p><a class="btn" href="#menu">See the menu</a></p></div>'; return; }
  const radios = (name, label, list, price) => `<fieldset><legend>${h(label)}</legend><div class="opts">${list.map((o, n) => `<label class="opt"><input type="radio" name="${h(name)}" value="${h(o.id)}"${n ? '' : ' checked'}><span>${h(o.name)}</span><span>${price(o)}</span></label>`).join('')}</div></fieldset>`;
  main.innerHTML = `<div class="wrap page"><a class="crumb" href="#menu">Back to the menu</a><div class="product">${pic(i)}<form id="item" data-id="${h(i.id)}" novalidate>
    <h1 tabindex="-1">${h(i.name)}</h1><p class="price">${priceText(i)}</p><p>${h(i.text)}</p>${dealNote(i) ? `<p class="deal">${h(dealNote(i))}</p>` : ''}${i.soldOut ? '' : ready()}
    ${i.sizes.length > 1 ? radios('size', 'Size', i.sizes, s => usd(s.price)) : `<input type="hidden" name="size" value="${h(i.sizes[0].id)}">`}
    ${(i.choices || []).map(c => radios('c-' + c.id, c.name, c.options, o => o.add ? '+' + usd(o.add) : '')).join('')}
    ${i.ask ? `<div class="field"><label class="label" for="answer">${h(i.ask.label)}${i.ask.required ? '' : ' (optional)'}</label><input id="answer" maxlength="200" autocomplete="off"></div>` : ''}
    <p class="err" role="alert"></p>
    <div class="buy">${i.soldOut ? '<button class="btn" disabled>Sold out</button>' : `<div class="qty"><button type="button" data-step="-1" aria-label="One fewer">−</button><output id="n">1</output><button type="button" data-step="1" aria-label="One more">+</button></div><button class="btn" id="add"></button>`}</div>
    <p class="contains">${i.contains ? `<b>Contains:</b> ${h(i.contains)}.` : `<b>Allergies?</b> Text us at ${h(config.phone)} before you order. We are still adding the allergen list for this item.`} Our kitchen also handles peanuts, tree nuts and sesame.</p><p class="legal">${h(config.homeKitchen)}</p></form></div></div>`;
  refreshItem();
}
// The ready date shown before ordering. The cart lets customers move it within the window.
function ready(date = openDates()[0], time = config.pickup.times[0]) {
  return date ? `<p class="ready">Please note, your order will be ready on: <b>${longDate(date)}, at ${clock(time)}.</b></p>` : '<p class="ready">We are not taking new orders right now.</p>';
}
function readItem() {
  const f = $('#item'), i = menu.find(m => m.id === f.dataset.id), d = new FormData(f);
  return { id: i.id, size: d.get('size'), choices: Object.fromEntries((i.choices || []).map(c => [c.id, d.get('c-' + c.id)])), answer: $('#answer')?.value.trim() || '', qty: +($('#n')?.textContent || 1) };
}
function refreshItem() {
  if (!$('#add')) return;
  const l = readItem();
  const p = priceLine({ ...l, answer: l.answer || '-' }, menu), off = dealSavings([p], deals).reduce((n, s) => n + s.amount, 0);
  $('#add').textContent = `Add to cart, ${money(p.total - off)}`;
}

function cartPage() {
  if (!cart.length) { main.innerHTML = '<div class="wrap page narrow"><h1 tabindex="-1">Your cart is empty</h1><p>Pick a few treats and they will show up here.</p><p><a class="btn" href="#menu">See the menu</a></p></div>'; return; }
  const d = draftStore.get() || {}, dates = openDates(), live = config.payments === 'square';
  const input = (id, label, type, auto) => `<div class="field"><label class="label" for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${auto}" value="${h(d[id])}"></div>`;
  main.innerHTML = `<div class="wrap page"><h1 tabindex="-1">Your cart</h1><div id="ready" aria-live="polite"></div><form id="checkout" class="checkout" novalidate><div><ul class="lines" id="lines"></ul>
    <h2>Pickup</h2><p>${h(config.city)}. We send the full address after you order. You can move your date within our ${config.pickup.minDays} to ${config.pickup.maxDays} day window.</p><div class="two">
    <div class="field"><label class="label" for="date">Date</label><select id="date">${dates.map(x => `<option value="${x}"${x === d.date ? ' selected' : ''}>${longDate(x)}</option>`).join('')}</select></div>
    <div class="field"><label class="label" for="time">Time</label><select id="time">${config.pickup.times.map(x => `<option value="${x}"${x === d.time ? ' selected' : ''}>${clock(x)}</option>`).join('')}</select></div></div>
    <h2 style="margin-top:44px">Your details</h2>${input('name', 'Name', 'text', 'name')}<div class="two">${input('phone', 'Phone', 'tel', 'tel')}${input('email', 'Email', 'email', 'email')}</div>
    <div class="field"><label class="label" for="note">Allergies or notes (optional)</label><textarea id="note" maxlength="300">${h(d.note)}</textarea></div></div>
    <aside class="total" aria-label="Order total"><h2>Total</h2><dl id="sums"></dl><p id="min" role="status"></p><p class="err" role="alert"></p><button class="btn" id="go">${live ? 'Continue to payment' : 'Review my order'}</button>
    <p>${live ? 'You will pay on Square’s secure page. We never see your card number.' : cashAppLink(config.cashApp) ? 'Next, text us your order and pay with Cash App.' : 'Online payment is not on yet. Next, text us your order. You pay at pickup.'}</p><p class="legal">${h(config.homeKitchen)}</p></aside></form></div>`;
  showReady(); cartLines();
}
const showReady = () => { $('#ready').innerHTML = ready($('#date').value, $('#time').value); };
function cartLines() {
  if (!cart.length) { cartPage(); $('h1').focus(); return; }
  $('#lines').innerHTML = cart.map((l, n) => {
    const i = menu.find(m => m.id === l.id); let p, bad;
    try { p = priceLine(l, menu); } catch (e) { bad = e.message; }
    return `<li>${pic(i)}<div><h3>${h(i.name)}</h3>${p ? `<p>${h([p.size, ...p.details].join('. '))}</p>` : `<p class="gone">${h(bad)}</p>`}
      <div class="acts"><div class="qty"><button type="button" data-line="${n}" data-by="-1" aria-label="One fewer ${h(i.name)}">−</button><output>${l.qty}</output><button type="button" data-line="${n}" data-by="1" aria-label="One more ${h(i.name)}">+</button></div><button type="button" class="link" data-remove="${n}">Remove<span class="sr"> ${h(i.name)}</span></button></div></div><span class="sum">${p ? money(p.total) : ''}</span></li>`;
  }).join('');
  try {
    const c = priceCart(cart, menu, config, deals);
    $('#sums').innerHTML = `<div><dt>Subtotal</dt><dd>${money(c.subtotal)}</dd></div>${c.savings.map(s => `<div class="save"><dt>${h(s.name)}</dt><dd>−${money(s.amount)}</dd></div>`).join('')}${config.taxPercent ? `<div><dt>Sales tax</dt><dd>${money(c.tax)}</dd></div>` : ''}<div class="big"><dt>Total</dt><dd>${money(c.total)}</dd></div>`;
    $('.err').textContent = '';
    const n = shortBy(c, config);
    $('#min').innerHTML = n ? `${h(shortText(n, config))} <a href="#menu">See the menu</a>` : '';
    $('#go').disabled = n > 0;
  } catch (e) { $('#sums').innerHTML = ''; $('.err').textContent = e.message; }
}
const details = () => Object.fromEntries(['name', 'phone', 'email', 'date', 'time', 'note'].map(k => [k, $('#' + k).value]));

function review(c, who) {
  const text = [`Order for ${who.name}`, `Pickup: ${longDate(who.date)}, ${clock(who.time)}`, '', ...c.items.map(i => `${i.qty} × ${i.item.name}, ${i.size}${i.details.length ? ` (${i.details.join('; ')})` : ''}: ${money(i.total)}`), '', ...c.savings.map(s => `${s.name}: −${money(s.amount)}`), `Total: ${money(c.total)}`, `Phone: ${who.phone}`, `Email: ${who.email}`, ...(who.note ? [`Notes: ${who.note}`] : [])].join('\n');
  const pay = cashAppLink(config.cashApp, c.total), sms = `<a href="sms:${h(tel)}">${h(config.phone)}</a>`;
  const send = scanLink({ href: `sms:${tel}?&body=${encodeURIComponent(text)}`, code: `SMSTO:${tel}:${text}`, label: 'Text my order', title: 'Scan to text your order', note: 'Point your phone’s camera at the code. A text to us opens with your order filled in, so all you do is press send.' });
  const copy = `<button class="btn line" id="copy">Copy my order</button>`, back = '<a class="btn line" href="#cart" id="back">Back to cart</a>';
  main.innerHTML = `<div class="wrap page narrow">${pay
    ? `<h1 tabindex="-1">Two steps to finish your order</h1><ol class="finish">
        <li><h2>Text us your order</h2><p>It goes to ${sms}.</p><pre class="receipt" id="receipt"></pre><div class="acts">${send}${copy}</div></li>
        <li><h2>Pay ${money(c.total)} with Cash App</h2><p>In the note, put <b>${h(who.name)}, pickup ${shortDay(who.date)}</b> so we can match your payment. Check that the name on Cash App is ours before you send.</p>
        ${scanLink({ id: 'pay', href: pay, label: `Pay ${money(c.total)} with Cash App`, title: 'Scan to pay', amount: money(c.total), note: `Use Cash App or your phone’s camera. In the note, put “${who.name}, pickup ${shortDay(who.date)}”.` })}</li></ol>
        <p>Your order is confirmed when we text you back with the pickup address. No Cash App? Tell us in your text and we will find another way.</p>${back}`
    : `<h1 tabindex="-1">One more step: send us your order</h1><p>Text your order to ${sms}. When we text back to confirm, we will include the pickup address.</p><pre class="receipt" id="receipt"></pre><div class="acts">${send}${copy}${back}</div>`}</div>`;
  $('#receipt').textContent = text;
  scrollTo({ top: 0, behavior: 'instant' }); $('h1').focus({ preventScroll: true });
}

const shortDay = d => longDate(d).replace(/^\w+, |, \d{4}$/g, '');

// A button that opens the app on a phone, and shows a code to scan on a computer.
function scanLink({ id, href, code = href, label, title, amount = '', note }) {
  return `<a class="btn"${id ? ` id="${id}"` : ''} href="${h(href)}" target="_blank" rel="noopener" data-scan="${h(code)}" data-title="${h(title)}" data-amount="${h(amount)}" data-note="${h(note)}">${h(label)}</a>`;
}
async function scan(link) {
  const d = link.dataset, box = $('#scan');
  try {
    const { default: qr } = await import('./qr.js');
    const code = qr(0, 'M');
    qr.stringToBytes = s => [...new TextEncoder().encode(s)];
    code.addData(d.scan); code.make();
    if (code.getModuleCount() > 101) throw new Error('too dense to scan');
    const n = code.getModuleCount(); let path = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (code.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
    box.innerHTML = `<button class="shut" aria-label="Close">×</button><div class="code"><svg viewBox="-4 -4 ${n + 8} ${n + 8}" role="img" aria-label="${h(d.title)}" shape-rendering="crispEdges"><path d="${path}"/></svg></div>
      <div class="how"><p>${h(config.name)}</p><h2 id="scan-title">${h(d.title)}</h2>${d.amount ? `<p class="amount">${h(d.amount)}</p>` : ''}<p>${h(d.note)}</p><a href="${h(link.href)}" target="_blank" rel="noopener">Open on this device instead</a></div>`;
    box.showModal();
  } catch { location.href = link.href; }   // no code possible, so just open the link
}
$('#scan').addEventListener('click', e => { if (e.target.id === 'scan' || e.target.closest('.shut')) $('#scan').close(); });
document.addEventListener('click', e => {
  const link = e.target.closest('a[data-scan]');
  if (!link || e.metaKey || e.ctrlKey || !matchMedia('(min-width:700px) and (hover:hover)').matches) return;
  e.preventDefault(); scan(link);
});

let tries = null;
async function submit() {
  const err = $('.err'), go = $('#go'); let c, who;
  err.textContent = '';
  try { c = checkMinimum(priceCart(cart, menu, config, deals), config); who = checkCustomer(details(), withFull(config, full)); }
  catch (e) { err.textContent = e instanceof OrderError ? e.message : 'Something went wrong. Refresh the page and try again.'; return; }
  if (config.payments !== 'square') return review(c, who);
  const body = { cart, customer: details() }, key = JSON.stringify(body);
  if (tries?.key !== key) tries = { key, id: crypto.randomUUID() };   // a retry of the same order reuses its id
  go.disabled = true; go.textContent = 'Opening payment…';
  try {
    const r = await fetch('/api/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...body, requestId: tries.id }) });
    const d = await r.json();
    if (d.url) { try { localStorage.setItem('porch-order', d.orderId || ''); } catch {} location.href = d.url; return; }
    if (d.full) { full = d.full; cartPage(); draftStore.set(details()); $('.err').textContent = d.error; return; }
    err.textContent = d.error;
  } catch { err.textContent = `The payment page did not open. You have not been charged. Try again, or text us at ${config.phone}.`; }
  go.disabled = false; go.textContent = 'Continue to payment';
}

document.addEventListener('click', async e => {
  const b = e.target.closest('button, #back'); if (!b) return;
  const d = b.dataset;
  if (d.filter) { filter = d.filter; menuPage(); document.querySelector(`[data-filter="${CSS.escape(filter)}"]`).focus(); }
  else if (d.step) { $('#n').textContent = Math.min(20, Math.max(1, +$('#n').textContent + +d.step)); refreshItem(); }
  else if (d.by) { const l = cart[d.line]; l.qty = Math.min(20, Math.max(1, l.qty + +d.by)); save(); cartLines(); $(`[data-line="${d.line}"][data-by="${d.by}"]`).focus(); say(`Quantity ${l.qty}`); }
  else if (d.remove) { const [l] = cart.splice(d.remove, 1); save(); cartLines(); if (cart.length) { $('#lines button').focus(); } say(`${menu.find(i => i.id === l.id).name} removed`); }
  else if (b.id === 'back') { e.preventDefault(); show(); }
  else if (b.id === 'copy') {
    try { await navigator.clipboard.writeText($('#receipt').textContent); b.textContent = 'Copied'; say('Order copied'); }
    catch { getSelection().selectAllChildren($('#receipt')); b.textContent = 'Selected. Now copy it'; }
  }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'checkout') return submit();
  const l = readItem();
  try { priceLine(l, menu); } catch (x) { $('.err').textContent = x.message; $('#answer')?.focus(); return; }
  const key = x => JSON.stringify([x.id, x.size, x.choices, x.answer]), same = cart.find(x => key(x) === key(l));
  if (same) same.qty = Math.min(20, same.qty + l.qty); else cart.push(l);
  save(); location.hash = 'cart'; say('Added to cart');
});
document.addEventListener('input', e => { if (e.target.closest('#item')) { refreshItem(); $('.err').textContent = ''; } if (e.target.closest('#checkout')) { draftStore.set(details()); showReady(); } });

function show() {
  const r = location.hash.slice(1), part = ['porch', 'about', 'questions'].includes(r);
  if (r === 'main') return main.focus();
  if (r === 'menu') menuPage(); else if (r === 'cart') cartPage(); else if (r.startsWith('item-')) itemPage(r.slice(5));
  else if (!(part && $('#porch'))) home();
  if (part) $('#' + r).scrollIntoView(); else { scrollTo({ top: 0, behavior: 'instant' }); if (r) $('h1')?.focus({ preventScroll: true }); }
}
addEventListener('hashchange', show);
addEventListener('storage', e => { if (e.key === 'porch-cart') { cart = cartStore.get() || []; save(); if (location.hash === '#cart') cartPage(); } });
frame(); save(); show();
if (config.payments === 'square' && config.pickup.perDay) fetch('/api/dates').then(r => r.json()).then(d => {
  if (!d.full?.length) return;
  full = d.full;
  if ($('#checkout')) cartPage(); else if ($('#item .ready')) $('#item .ready').outerHTML = ready();
}).catch(() => {});
