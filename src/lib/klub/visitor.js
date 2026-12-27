/* eslint-disable */
// @ts-nocheck
// BeZone Gaming saytining mijoz tomoni: bosh sahifa va 3D sayr, narxlar, o'yinlar, bron, chiptalar. Asl saytning o'z kodi;
// farqi: sahifalar orasida `env.nav` yuradi (jonli saytda manzil, namunada ichki holat), klub ma'lumoti `env.cat()` dan keladi.
import { makeKit } from './kit';
import qrcode from './qrcode.mjs';
import { quote, money, H, D, dayStart, seatIds, seatName, hourOf, touchesNight, isOpen } from './pricing';

export function mountKlub(env) {
const nav = env.nav, on = (node, name, fn, opts) => { node.addEventListener(name, fn, opts ?? { passive: true }); env.off(() => node.removeEventListener(name, fn, opts)); };
const kit = makeKit(env);
const { $, $$, t, tr, esc, icon, sheet, toast, api, lens, tabbar, calm, buzz, stepper, count, wheel, seg, errText, getLang, setLang, hm, dayText, whenText, zoneName, seatList, seatText, lineText, tel, phoneMask, tile, GAMES } = kit, left = kit.leftText;
const S = { cat: env.cat() };
const store = { get(k) { try { return JSON.parse(env.box.getItem(env.key + k)); } catch { return null; } }, set(k, v) { try { env.box.setItem(env.key + k, JSON.stringify(v)); } catch {} } };
const zoneOf = id => S.cat.zones.find(z => z.id === id);
const branchOf = id => S.cat.branches.find(b => b.id === id);
const tgLink = text => `https://t.me/${env.tg}?text=${encodeURIComponent(text)}`;
const go = h => { if (nav.now() === h) route(); else nav.go(h); };
const saveTicket = b => { const a = store.get('tickets') || [], i = a.findIndex(x => x.code === b.code); i < 0 ? a.push(b) : a[i] = b; store.set('tickets', a.slice(-40)); badge(); };
const badge = () => { const n = (store.get('tickets') || []).filter(b => ['new', 'ok', 'in'].includes(b.status) && b.end > Date.now()).length; const el = $('#tickets-n'); if (el) el.textContent = n || ''; };

/* ---------- o‘rnatish ---------- */
let ask = null;
const standalone = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
on(window, 'appinstalled', () => { ask = null; toast(t('installed')); });
async function openInstall() {
  if (standalone()) return toast(t('installed'));
  if (await env.install()) return;
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  sheet(`<h2>${ios ? t('iosT') : t('andT')}</h2><ol class="how">${t(ios ? 'ios' : 'and').map((s, i) => `<li>${icon(ios ? ['share', 'plus', 'check'][i] : ['down', 'plus', 'check'][i])}<span>${s}</span></li>`).join('')}</ol>`, { label: t('install') });
}

/* ---------- qobiq ---------- */
const TABS = [['#/', 'home', 'home'], ['#/narxlar', 'tag', 'prices'], ['#/oyinlar', 'pad', 'games'], ['#/chiptam', 'ticket', 'tickets']];
let mark, current = '';
function shell() {
  $('#top').innerHTML = `<a class="brand" href="#/" aria-label="${esc(env.name)}">${env.mark(52)}</a><div class="tools"><button type="button" class="pill glass" id="lang" lang="${getLang() === 'uz' ? 'ru' : 'uz'}">${t('lang')}</button><button type="button" class="round glass" id="call" aria-label="${t('call')}">${icon('phone')}</button></div>`;
  $$('.tabs a').forEach((a, i) => { a.querySelector('span').textContent = t(TABS[i][2]); });
  $('#fab span').textContent = t('book');
  $('#lang').onclick = () => { setLang(getLang() === 'uz' ? 'ru' : 'uz'); shell(); route(true); };
  $('#call').hidden = !env.tg && !S.cat.branches.some(b => b.phone);
  $('#call').onclick = () => { const s = sheet(`<h2>${t('call')}</h2><div class="col">${S.cat.branches.filter(b => b.phone).map(b => `<a class="btn line wide two" href="tel:${b.phone}">${icon('phone')}<span><b>${b.phone.replace(/(\+998)(\d\d)(\d{3})(\d\d)(\d\d)/, '$1 $2 $3-$4-$5')}</b><small>${esc([tr(b.name), tr(b.address)].filter(Boolean).join(', '))}</small></span></a>`).join('')}${env.tg ? `<a class="btn line wide two" href="https://t.me/${env.tg}" target="_blank" rel="noopener">${icon('tg')}<span><b>Telegram</b><small>@${env.tg}</small></span></a>` : ''}</div>`, { label: t('call') }); };
}
let page = null;
const VIEWS = { '': home, narxlar: prices, oyinlar: games, bron: book, chiptam: tickets };
const order = ['', 'narxlar', 'oyinlar', 'chiptam', 'bron'], ys = {};
function route(keep) {
  const [path, qs = ''] = nav.now().replace(/^#\/?/, '').split('?'), [head, sub = ''] = path.split('/'), name = head in VIEWS ? head : '';
  if (keep !== true && !qs && name === current && page?.step) return page.step(sub); // bron ichida qadam almashdi
  const fn = VIEWS[name];
  $$('dialog.sheet').forEach(d => { d.close(); d.remove(); }); document.documentElement.classList.remove('kl-lock');
  if (keep !== true) ys[current] = nav.at(); const y = keep === true ? nav.at() : name === '' && current !== '' ? ys[''] || 0 : 0;
  page?.off?.(); const old = $('#view'), el = document.createElement('main'); el.id = 'view'; el.className = 'v-' + (name || 'home');
  if (keep !== true && current !== name && !calm.matches) el.classList.add(order.indexOf(name) >= order.indexOf(current) ? 'from-r' : 'from-l');
  old.replaceWith(el); env.root.dataset.view = name || 'home'; current = name; const got = fn(el, new URLSearchParams(qs), sub); page = typeof got === 'function' ? { off: got } : got;
  nav.to(y, keep === true); mark('#/' + name); $('#fab').toggleAttribute('aria-current', name === 'bron'); badge(); el.addEventListener('animationend', e => { if (e.target === el) el.classList.remove('from-r', 'from-l'); });
  if (env.live) document.title = name ? `${t({ narxlar: 'prices', oyinlar: 'games', bron: 'bT', chiptam: 'tT' }[name])}, ${env.name}` : env.name;
  env.painted?.(el);
}

function boot() {
  $('#dock').innerHTML = `<nav class="tabs glass" aria-label="${esc(env.name)}"><i class="blob" aria-hidden="true"></i>${TABS.map(([h, i], k) => `<a href="${h}" draggable="false" ${k === 2 && !club().length ? 'hidden' : ''}>${icon(i)}<span></span>${k === 3 ? '<em id="tickets-n"></em>' : ''}</a>`).join('')}</nav><a id="fab" class="glass" href="#/bron">${icon('seat')}<span></span></a>`;
  shell(); const bar = $('.tabs'); mark = tabbar(bar, h => go(h)); lens(bar); lens($('#fab'), { bezel: 16, power: 34 });
  nav.on(() => route()); on(window, 'storage', badge);
  // pastga aylantirganda panel ixchamlashadi, yorug‘lik burchagi o‘zgaradi
  let py = 0, dy = 0, busy = false; const dock = $('#dock');
  if (env.live) on(window, 'scroll', () => { if (busy) return; busy = true; requestAnimationFrame(() => { busy = false; const y = scrollY, d = y - py; py = y; dy = Math.sign(d) === Math.sign(dy) ? dy + d : d; if (y < 60 || dy < -30) dock.classList.remove('mini'); else if (dy > 60) dock.classList.add('mini'); dock.style.setProperty('--la', 200 + y * .06 % 360 + 'deg'); env.root.classList.toggle('scrolled', y > 24); }); }, { passive: true });
  route();
}

const spec = z => [z.gpu, z.cpu, [z.mon, z.hz ? z.hz + ' Hz' : ''].filter(Boolean).join(' ')].filter(Boolean);
const plate = (k, v) => `<li><span>${k}</span><b>${money(v)}</b></li>`;
const plates = z => `<ul class="plates">${plate(t('hs', 1), z.hour)}${z.day ? plate(t('dayp', z.day.from, z.day.to), z.day.price) : ''}${Object.entries(z.packs).map(([h, p]) => plate(t('hs', h), p)).join('')}${z.night ? plate(t('night') + ' 00–09', z.night) : ''}</ul>`;
const club = () => GAMES.filter(g => !S.cat.games || S.cat.games.includes(g.id));
const site = b => S.cat.known || S.cat.branches.length > 1 ? `${esc(tr(b.name))}` : '';

/* ================= BOSH SAHIFA ================= */
function home(el) {
  const stops = env.stops(), br = S.cat.branches, news = S.cat.news || [];
  el.innerHTML = `
  <section class="tour">
    <div class="stage" aria-hidden="true"><canvas></canvas></div>
    <div class="stops">
      <div class="stop hero"><div class="pitch">
        <h1 data-say="k1">${env.say('k1', t('h1'))}</h1><p data-say="k2">${env.say('k2', t('lead'))}</p>
        <div class="row"><a class="btn main" href="#/bron">${icon('seat')}${t('pick')}</a><a class="btn glass" href="#/narxlar">${t('seeprices')}</a></div>
        <p class="live" id="live" hidden></p>
      </div><span class="hint">${t('walk')}${icon('down')}</span></div>
      ${stops.map(({ id, z, n }) => { const name = n || zoneName(z), sp = spec(z); return `<article class="stop"><div class="slab glass">
        <h2>${esc(name)}</h2><p>${env.stopText(id, z, t)}</p>
        ${z.kind === 'pc' && (sp.length || S.cat.known) ? `<p class="spec">${icon('pc')}<span>${sp.length ? sp.map(esc).join(', ') : t('askspec')}</span></p>` : ''}
        ${plates(z)}<a class="btn main" href="#/bron?z=${id}" aria-label="${esc(t('bookzone', name))}">${t('pick')}</a></div></article>`; }).join('')}
    </div>
  </section>
  ${club().length ? `<section class="band gstrip"><div class="gsh"><h2>${t('gamesT')}</h2><a class="btn line" href="#/oyinlar">${t('allgames')}</a></div><div class="rail">${club().map(g => `<a href="#/oyinlar?g=${g.id}" aria-label="${g.name}">${tile(g)}</a>`).join('')}</div></section>` : ''}
  ${news.length ? `<section class="band news"><h2>${t('news')}</h2><div class="list">${news.map(n => `<article><h3>${esc(tr(n.title))}</h3>${n.when ? `<p class="when">${icon('cal')}${esc(n.when)}</p>` : ''}<p>${esc(tr(n.text))}</p></article>`).join('')}</div></section>` : ''}
  ${S.cat.more.length ? `<section class="band more"><h2>${t('moreT')}</h2><ul>${t('more').filter(([i]) => S.cat.more.includes(i)).map(([i, a, b]) => `<li>${icon(i)}<h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>${env.tg || br[0]?.phone ? `<a class="btn dark" href="${env.tg ? tgLink(t('askmsg')) : 'tel:' + br[0].phone}" ${env.tg ? 'target="_blank" rel="noopener"' : ''}>${icon(env.tg ? 'tg' : 'phone')}${t('askadmin')}</a>` : ''}</section>
  ` : ''}<section class="band places"><h2>${t('brT', S.cat)}</h2><div class="two">${br.map(b => { const all = S.cat.zones.filter(z => z.branch === b.id), pc = all.filter(z => z.kind === 'pc'), mine = pc.length ? pc : all, pcs = pc.reduce((n, z) => n + z.seats, 0), min = Math.min(...mine.map(z => Math.min(z.hour, z.day?.price || z.hour))); return `<article class="place">${pcs ? `<p class="big">${pcs}<small>${t('pcs')}</small></p>` : ''}<h3>${esc(tr(b.name))}</h3>${tr(b.address) ? `<p class="adr">${esc(tr(b.address))}</p>` : ''}${tr(b.hint) ? `<p>${esc(tr(b.hint))}</p>` : ''}
    <p class="fact">${icon('clock')}${t('br24', S.cat.open)}</p>${Number.isFinite(min) && min > 0 ? `<p class="fact">${icon('tag')}${t('from', money(min))}</p>` : ''}
    <div class="row"><a class="btn main" href="#/bron?b=${b.id}">${t('brbook')}</a>${b.map || tr(b.address) ? `<a class="btn line" href="${esc(/^https?:/.test(b.map || '') ? b.map : 'https://yandex.uz/maps/?text=' + encodeURIComponent(tr(b.address)))}" target="_blank" rel="noopener">${icon('pin')}${t('route')}</a>` : ''}${b.phone ? `<a class="btn line" href="tel:${b.phone}">${icon('phone')}${tel(b.phone)}</a>` : ''}</div></article>`; }).join('')}</div></section>
  <section class="band appband" id="app-install"><div><h2>${t('appT')}</h2><p>${t('appP')}</p><button class="btn main" type="button" data-install>${icon('down')}${t('install')}</button></div><div class="phones" aria-hidden="true"><img src="${env.pics.seat}" alt="" loading="lazy" width="390" height="844"><img src="${env.pics.home}" alt="" loading="lazy" width="390" height="844"></div></section>
  <section class="band faq"><h2>${t('faqT')}</h2><div>${t('faq').map(([q, a]) => `<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></section>
  <footer class="band foot">${env.mark(96)}<p>${esc(env.foot(t))}</p><nav><a href="#/narxlar">${t('prices')}</a>${club().length ? `<a href="#/oyinlar">${t('games')}</a>` : ''}<a href="#/bron">${t('book')}</a>${env.ig ? `<a href="https://instagram.com/${env.ig}" target="_blank" rel="noopener">Instagram</a>` : ''}${env.tg ? `<a href="https://t.me/${env.tg}" target="_blank" rel="noopener">Telegram</a>` : ''}</nav>${club().length ? `<p class="legal">${t('legal')}</p>` : ''}</footer>`;
  $('[data-install]', el).onclick = openInstall;
  live(el);
  return tour(el);
}
async function live(el) {
  try {
    const now = Date.now(), got = await Promise.all(S.cat.branches.map(b => api(`busy?branch=${b.id}&start=${now}&end=${now + H}`)));
    const p = $('#live', el); if (!p) return;
    p.innerHTML = `<i></i>${t('open')}: ${S.cat.branches.map((b, i) => { const ids = S.cat.zones.filter(z => z.branch === b.id && z.kind === 'pc').flatMap(seatIds), off = new Set(got[i].seats); return `<b>${t('openN', esc(tr(b.name)), ids.filter(x => !off.has(x)).length)}</b>`; }).join(', ')}`; p.hidden = false;
  } catch {}
}
/** 3D sahna: ikki ko‘rinish orasida qayta ishlatiladi. */
let scene, stageNode, making = false, seen3d = null;
function tour(el) {
  const stage = $('.stage', el), wrap = $('.tour', el), stops = $$('.stop', el);
  if (stageNode) stage.replaceWith(stageNode); else stageNode = stage;
  const keys = [0, ...env.stops().map(s => s.key)];
  const where = () => { const y = innerHeight * .5, c = s => { const r = s.getBoundingClientRect(); return r.top + r.height * .5; }; let i = 0; while (i < stops.length - 1 && c(stops[i + 1]) <= y) i++; const a = c(stops[i]), b = stops[i + 1] ? c(stops[i + 1]) : a + 1; return keys[i] + Math.max(0, Math.min(1, (y - a) / (b - a))) * (i < stops.length - 1 ? keys[i + 1] - keys[i] : 0); };
  const size = () => scene?.resize(stageNode.clientWidth, stageNode.clientHeight);
  let seen = true; const sync = () => { scene && (seen && !document.hidden ? scene.start() : scene.stop()); };
  const onScroll = () => scene?.go(where()), onMove = e => scene?.point(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }); io.observe(wrap);
  const ro = new ResizeObserver(() => { size(); onScroll(); }); ro.observe(stageNode);
  document.addEventListener('scroll', onScroll, { passive: true, capture: true }); document.addEventListener('visibilitychange', sync);
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', onMove, { passive: true });
  const mine = seen3d = { size, onScroll, sync };
  if (env.flat) { /* kichik ko'rinishda rasm yetarli */ } else if (!scene && !making) making = true, (window.requestIdleCallback || setTimeout)(async () => {
    try { const { createTour } = await import('./scene'); if (env.gone()) return; scene = createTour($('canvas', stageNode), { logo: await env.board(), score: env.known ? 'BEZ 2 : 1 UZB' : 'UZB 2 : 1 GG', still: calm.matches }); env.off(() => { scene?.dispose(); scene = undefined; }); if (env.gone()) return env.end(); seen3d?.size(); seen3d?.onScroll(); stageNode.classList.add('on'); seen3d?.sync(); } catch (e) { console.warn('3D yoqilmadi, rasm ko‘rsatiladi', e); }
  }); else if (scene) { size(); scene.go(where()); sync(); }
  return () => { if (seen3d === mine) seen3d = null; io.disconnect(); ro.disconnect(); scene?.stop(); document.removeEventListener('scroll', onScroll, { capture: true }); removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', sync); };
}

/* ================= NARXLAR ================= */
const P = { at: 18, hours: 3, people: 2 };
function prices(el) {
  el.innerHTML = `<section class="band calc"><div class="ask"><h1>${t('prT')}</h1><p>${t('prP')}</p>
    <label class="slide" for="p-at"><span>${t('arrive')}</span><output id="p-at-o"></output><input type="range" id="p-at" min="0" max="23" step="1" value="${P.at}"></label>
    ${stepper('p-hours', t('hours'), P.hours, 1, 12)}${stepper('p-people', t('people'), P.people, 1, 10)}</div>
    <div class="bars" id="bars" aria-live="polite"></div></section>
    <section class="band board"><h2>${t('board')}</h2><p>${t('per1', S.cat)}</p>${S.cat.branches.map(b => `${site(b) ? `<h3 class="bn">${site(b)}<small>${esc(tr(b.address))}</small></h3>` : ''}<div class="rows">${S.cat.zones.filter(z => z.branch === b.id).map(z => `<a class="zrow" href="#/bron?z=${z.id}"><span class="zn"><b>${esc(zoneName(z))}</b><small>${z.kind === 'pc' ? spec(z).map(esc).join(', ') || t('askspec') : z.kind === 'ps' ? t('forcons') : t('forroom')}</small></span>${plates(z)}</a>`).join('')}</div>`).join('')}</section>`;
  const zones = S.cat.zones.some(z => z.kind === 'pc') ? S.cat.zones.filter(z => z.kind === 'pc') : S.cat.zones, bars = $('#bars', el);
  bars.innerHTML = zones.map(z => `<a data-z="${z.id}"><span class="bz">${esc(zoneName(z))}${site(S.cat.branches.find(b => b.id === z.branch)) ? `<em>${site(S.cat.branches.find(b => b.id === z.branch))}</em>` : ''}</span><span class="track"><i></i></span><b class="bt"></b><small></small></a>`).join('') + `<p>${t('tapbook')}</p>`;
  const draw = () => {
    const start = dayStart(Date.now() + D) + P.at * H, q = zones.map(z => ({ z, q: quote(z, start, P.hours) })), max = Math.max(...q.map(x => x.q.each)), min = Math.min(...q.map(x => x.q.each));
    $('#p-at-o', el).textContent = `${String(P.at).padStart(2, '0')}:00 – ${String((P.at + P.hours) % 24).padStart(2, '0')}:00`; $('#p-at', el).style.setProperty('--v', P.at / 23);
    q.forEach(({ z, q }) => { const a = $(`[data-z="${z.id}"]`, bars); a.href = `#/bron?z=${z.id}&h=${P.hours}&s=${P.at}&n=${P.people}`; a.classList.toggle('best', q.each === min); $('i', a).style.transform = `scaleX(${q.each / max})`; count($('.bt', a), q.each * P.people, n => money(n) + ' ' + t('sum')); $('small', a).textContent = [q.each === min ? t('cheapest') : '', q.lines.map(lineText).join(' + '), q.save ? t('saves', money(q.save * P.people)) : ''].filter(Boolean).join('. '); });
  };
  $('#p-at', el).oninput = e => { P.at = +e.target.value; buzz(4); draw(); };
  steps(el, (id, v) => { P[id.slice(2)] = v; draw(); }, { 'p-hours': [1, 12], 'p-people': [1, 10] });
  draw();
}
function steps(el, on, lim) {
  el.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b || !lim[b.dataset.step]) return; const id = b.dataset.step, o = $('#' + id, el), [lo, hi] = lim[id], v = Math.max(lo, Math.min(hi, +o.textContent + +b.dataset.d)); o.textContent = v; buzz(5); $$(`[data-step=${id}]`, el).forEach(x => x.disabled = +x.dataset.d < 0 ? v <= lo : v >= hi); on(id, v); });
}

/* ================= O‘YINLAR ================= */
function games(el, qs) {
  let kind = '', q = ''; const all = club(), kinds = Object.entries(t('kinds')).filter(([k]) => all.some(g => g.kind === k));
  el.innerHTML = `<section class="band gm"><h1>${t('gT')}</h1><div class="gbar"><label class="find">${icon('search')}<input id="g-q" type="search" placeholder="${t('search')}" aria-label="${t('search')}" autocomplete="off"></label><div class="chips" id="g-k" role="radiogroup" aria-label="${t('games')}">${[['', t('all')], ...kinds].map(([v, n]) => `<button type="button" role="radio" data-k="${v}" aria-checked="${v === ''}">${n}</button>`).join('')}</div></div><div class="posters" id="g-l"></div><p class="legal">${t('legal')}</p></section>`;
  const list = $('#g-l', el), draw = () => {
    const f = all.filter(g => (!kind || g.kind === kind) && g.name.toLowerCase().includes(q.trim().toLowerCase()));
    list.innerHTML = f.map(g => `<button type="button" class="poster" data-g="${g.id}">${tile(g)}<span><b>${g.name}</b><small>${t('kinds.' + g.kind)}</small></span></button>`).join('') || `<div class="empty"><h2>${t('nogame')}</h2><p>${t('nogameP')}</p>${env.tg ? `<a class="btn main" target="_blank" rel="noopener" href="${tgLink(q.trim() ? t('gameq', q.trim()) : t('askmsg'))}">${icon('tg')}${t('asktg')}</a>` : ''}</div>`;
  };
  $('#g-q', el).oninput = e => { q = e.target.value; draw(); };
  $('#g-k', el).onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.dataset.k; $$('#g-k button', el).forEach(x => x.setAttribute('aria-checked', x === b)); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' }); buzz(5); draw(); };
  const open = id => {
    const g = all.find(x => x.id === id), z = g && env.zoneFor(g); if (!z) return; const n = z.unit === 'room' ? 1 : g.team;
    const s = sheet(`<div class="gs">${tile(g)}<div><h2>${g.name}</h2><p>${t('kinds.' + g.kind)}. ${z.unit === 'room' ? t('versus') : t('team', g.team)}.</p><p class="rec"><b>${t('best')}: ${esc(zoneName(z))}</b>${t('why.' + g.why, z)}</p>${plates(z)}<a class="btn main wide" href="#/bron?z=${z.id}&n=${n}">${icon('seat')}${t('gbook', n)}</a></div></div>`, { label: g.name });
    $('a', s.el).addEventListener('click', () => s.close());
  };
  list.onclick = e => { const b = e.target.closest('.poster'); if (b) open(b.dataset.g); };
  draw(); if (qs.get('g')) { nav.set('#/oyinlar'); setTimeout(() => el.isConnected && open(qs.get('g')), 380); }
}

/* ================= BRON ================= */
// Bron: Zona → Vaqt → Joy → Tasdiq. Har qadam alohida manzil (#/bron/vaqt), shuning uchun telefonning «Orqaga» tugmasi bir qadam qaytaradi.

const STEPS = ['zona', 'vaqt', 'joy', 'tasdiq'], HEAD = ['zone', 'time', 'seats', 'ok'];
const keep = { get() { try { return JSON.parse(env.keep.getItem(env.key + 'bron')) || {}; } catch { return {}; } }, set(v) { try { env.keep.setItem(env.key + 'bron', JSON.stringify(v)); } catch {} } };
const B = { zone: S.cat.zones[0]?.id, start: 0, dur: 3, night: false, pick: [], n: 1, seen: 0, ...keep.get() };
const works = (at, h = 1) => isOpen(S.cat.open, at, h);
const fit = at => { for (let i = 0; i < 96 && !works(at); i++) at += H / 2; return at; }; // yopiq vaqt tanlanmaydi
const soon = () => fit(Math.ceil(Date.now() / (H / 2)) * (H / 2));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function book(el, qs, sub) {
  /* ---------- havoladan kelgan tanlov ---------- */
  const q = k => qs.get(k), byLink = [...qs.keys()].length > 0; if (byLink) B.pick = [];
  if (zoneOf(q('z'))) { B.zone = q('z'); }
  if (q('b')) { const z = S.cat.zones.find(x => x.branch === q('b')); if (z && zoneOf(B.zone)?.branch !== z.branch) B.zone = z.id; }
  if (!zoneOf(B.zone)) { B.zone = S.cat.zones[0].id; B.pick = []; }
  if (q('h')) { B.dur = clamp(+q('h') || 3, 1, 12); B.night = false; }
  if (q('s')) { let x = dayStart(Date.now()) + clamp(+q('s') || 0, 0, 23) * H; if (x < soon()) x += D; B.start = fit(x); }
  let auto = +q('n') || 0; if (auto) B.n = clamp(auto, 1, 10);
  let at = STEPS.indexOf(sub); if (at < 0) at = zoneOf(q('z')) ? (q('h') && q('s') ? 2 : 1) : 0;
  if (at === 3 && !B.pick.length) at = 2;
  if (byLink || STEPS[at] !== sub) nav.set('#/bron/' + STEPS[at]);

  let zone, busy = null, dead = false, seq = 0, depth = 0, W = null, sending = false;
  const hours = () => B.night ? Math.floor(9 - hourOf(B.start)) : B.dur, end = () => B.start + hours() * H, price = () => quote(zone, B.start, hours()), save = () => keep.set(B);
  const free = () => seatIds(zone).filter(x => !busy?.has(x));

  el.innerHTML = `<section class="band wz"><header class="wh"><p class="sub" id="w-n"></p><h1 id="w-h" tabindex="-1"></h1><ol class="ws" id="w-s"></ol></header><div class="wb" id="w-b"></div>
    <aside class="wa"><div class="recap" id="w-r"></div><div class="sumbar glass" role="region" aria-label="${t('total')}"><button type="button" class="round" id="w-back" aria-label="${t('back')}">${icon('left')}</button><div aria-live="polite"><b id="w-t"></b><small id="w-i"></small></div><button type="button" class="btn main" id="w-next"></button></div></aside></section>`;
  const body = $('#w-b', el);

  /* ---------- umumiy qism: sarlavha, qadamlar, hisob, pastki panel ---------- */
  function frame() {
    const n = B.pick.length, p = price(), vals = [zoneName(zone), hm(B.start), n ? seatList(zone, B.pick) : '', ''];
    $('.wz', el).dataset.step = STEPS[at]; $('#w-n', el).textContent = t('step', at + 1, 4); $('#w-h', el).textContent = t('w.' + STEPS[at]);
    $('#w-s', el).innerHTML = STEPS.map((s, i) => { const can = i < at || (i <= B.seen && (i < 3 || n)); return `<li class="${i < at ? 'done' : i === at ? 'on' : ''}"><a ${can && i !== at ? `href="#/bron/${s}"` : ''} ${i === at ? 'aria-current="step"' : ''}><b>${i < at ? icon('check') : ''}${t(HEAD[i])}</b><span>${i <= Math.max(at, B.seen) ? esc(vals[i]) : ''}</span></a></li>`; }).join('');
    const br = S.cat.branches.find(b => b.id === zone.branch), each = p.each, total = each * Math.max(1, n);
    $('#w-r', el).innerHTML = `<p class="rz"><b>${esc(zoneName(zone))}</b><span>${esc([tr(br.name), tr(br.address)].filter(Boolean).join(', '))}</span></p><p><span>${t('time')}</span><b>${whenText(B.start, end())}</b></p><p><span>${t('seats')}</span><b>${n ? esc(seatList(zone, B.pick)) : '–'}</b></p>
      <div class="lns">${p.lines.map(l => `<p><span>${lineText(l)}${n > 1 ? ` × ${n}` : ''}</span><span>${money(l.p * l.n * Math.max(1, n))}</span></p>`).join('')}${p.save ? `<p class="sv"><span>${t('saves', money(p.save * Math.max(1, n)))}</span></p>` : ''}</div><p class="tot"><b>${t('total')}</b><b>${money(total)} ${t('sum')}</b></p>`;
    count($('#w-t', el), at === 0 ? zone.hour : total, v => money(v) + ' ' + t('sum'));
    $('#w-i', el).textContent = at === 0 ? `${zoneName(zone)}, 1 ${t('hr')}` : at === 1 ? `${zoneName(zone)}, ${t('hs', hours())}` : n ? seatText(zone, B.pick) + (at === 3 ? '' : `, ${hm(B.start)}–${hm(end())}`) : t('noneSel');
    const nx = $('#w-next', el); nx.disabled = sending || (at > 1 && !n); nx.textContent = sending ? t('sending') : t('next.' + STEPS[at]); save();
  }

  /* ---------- 1. zona ---------- */
  async function zona() {
    body.innerHTML = `${seg('w-br', t('branch'), S.cat.branches.map(b => ({ v: b.id, t: tr(b.name) })), zone.branch)}<p class="sub adr1" id="w-adr"></p><div class="zcs" id="w-z" role="radiogroup" aria-label="${t('zone')}"></div>`;
    const spec = z => z.kind === 'pc' ? [z.gpu.replace(' 12 GB', ''), z.hz ? z.hz + ' Hz' : ''].filter(Boolean).join(', ') || t('askspec') : z.kind === 'ps' ? t('forcons') : t('forroom');
    const list = () => {
      const b = S.cat.branches.find(x => x.id === zone.branch); $('#w-adr', el).textContent = [tr(b.address), tr(b.hint)].filter(Boolean).join('. '); $$('#w-br button', el).forEach(x => x.setAttribute('aria-checked', x.dataset.v === zone.branch));
      $('#w-z', el).innerHTML = S.cat.zones.filter(z => z.branch === zone.branch).map(z => `<button type="button" class="zc" role="radio" aria-checked="${z.id === B.zone}" data-z="${z.id}"><span><b>${esc(zoneName(z))}</b><small>${esc(spec(z))}</small><small class="fr" data-f="${z.id}"></small></span><span class="zp"><b>${money(z.hour)}</b><small>${t('sum')} / ${t('hr')}</small></span></button>`).join(''); now();
    };
    const now = async () => { const br = zone.branch, s = Date.now(); try { const r = new Set((await api(`busy?branch=${br}&start=${s}&end=${s + H}`)).seats); if (dead || at || zone.branch !== br) return; S.cat.zones.filter(z => z.branch === br).forEach(z => { const n = seatIds(z).filter(x => !r.has(x)).length, f = $(`[data-f="${z.id}"]`, el); if (f) { f.textContent = z.seats > 1 ? t('freenow', n) : t('freeroom', n); f.classList.toggle('no', !n); } }); } catch {} };
    const pickZone = id => { if (id !== B.zone) { B.zone = id; B.pick = []; if (!zoneOf(id).night) B.night = false; } zone = zoneOf(id); };
    $('#w-br', el).hidden = S.cat.branches.length < 2;
    $('#w-br', el).onclick = e => { const v = e.target.closest('button')?.dataset.v; if (!v || v === zone.branch) return; pickZone(S.cat.zones.find(z => z.branch === v).id); buzz(6); list(); frame(); };
    $('#w-z', el).onclick = e => { const v = e.target.closest('button')?.dataset.z; if (!v) return; pickZone(v); buzz(8); $$('.zc', body).forEach(x => x.setAttribute('aria-checked', x.dataset.z === v)); frame(); setTimeout(() => !dead && at === 0 && fwd(1), calm.matches ? 0 : 170); };
    W = { tick: now }; list();
  }

  /* ---------- 2. vaqt ---------- */
  function vaqt() {
    body.innerHTML = `<div class="chips" id="w-q"></div><div class="picker"><ul id="w-d"></ul><ul id="w-c"></ul><ul id="w-l"></ul><div class="pband" aria-hidden="true"></div></div><div class="qbox" id="w-x" aria-live="polite"></div>`;
    const wd = wheel($('#w-d', el), t('day'), v => { const h = B.start - dayStart(B.start); B.start = Math.max(v + h, v === dayStart(Date.now()) ? soon() : 0); if (B.night && hourOf(B.start) > 6) B.night = false; time(); });
    const wt = wheel($('#w-c', el), t('start'), v => { B.start = dayStart(B.start) + v; if (B.night && v > 6 * H) { B.night = false; B.dur = 3; } time(); });
    const wh = wheel($('#w-l', el), t('dur'), v => { if (v === 'n') { if (hourOf(B.start) > 6) B.start = dayStart(B.start) + D; B.night = true; } else { B.night = false; B.dur = v; } time(); });
    const eve = () => { const d0 = dayStart(Date.now()); return fit(d0 + 18 * H < soon() ? d0 + D + 18 * H : d0 + 18 * H); };
    const nightAt = () => hourOf(soon()) <= 6 ? soon() : dayStart(Date.now()) + D;
    function time() {
      const min = soon(); if (B.start < min) B.start = min; B.start = fit(B.start); while (!B.night && B.dur > 1 && !works(B.start, B.dur)) B.dur--; const d0 = dayStart(Date.now()), s0 = dayStart(B.start), from = s0 === d0 ? min - d0 : 0, w = zone.night > 0 && !S.cat.open;
      $('#w-q', el).innerHTML = [['now', t('soonest', hm(min))], ['eve', `${dayText(eve())}, ${hm(eve())}`], ...(w ? [['nt', `${t('tonight')}, ${t('until', '09:00')}`]] : [])].map(([v, n]) => `<button type="button" data-q="${v}" aria-pressed="${v === 'nt' ? B.night && B.start === nightAt() : !B.night && B.start === (v === 'now' ? min : eve())}">${n}</button>`).join('');
      wd.set(Array.from({ length: 15 }, (_, i) => ({ v: d0 + i * D, t: dayText(d0 + i * D) })), s0);
      wt.set(Array.from({ length: 48 }, (_, i) => i * H / 2).filter(v => v >= from && works(s0 + v)).map(v => ({ v, t: hm(s0 + v) })), B.start - s0);
      wh.set([...Array.from({ length: 12 }, (_, i) => ({ v: i + 1, t: t('hs', i + 1) })).filter(x => works(B.start, x.v)), ...(w ? [{ v: 'n', t: t('nightw') }] : [])], B.night ? 'n' : B.dur);
      frame(); box(); load();
    }
    function box() {
      const p = price(), left = busy && free().length; let deal = null;
      for (let k = 1; k <= 3 && !deal && !B.night && B.dur + k <= 12 && works(B.start, B.dur + k); k++) { const d = quote(zone, B.start, B.dur + k).each - p.each; if (d < zone.hour * k * .7) deal = { k, d: Math.max(0, d) }; }
      $('#w-x', el).innerHTML = `<p class="qt"><b>${dayText(B.start)}, ${hm(B.start)}–${hm(end())}</b><span class="${left === 0 ? 'no' : ''}">${busy ? zone.seats > 1 ? t('left', left) : t(left ? 'free' : 'busy') : ''}</span></p>${p.lines.map(l => `<p><span>${lineText(l)}</span><span>${money(l.p * l.n)}</span></p>`).join('')}${p.save ? `<p class="sv">${t('saves', money(p.save))}</p>` : ''}${deal ? `<button type="button" class="deal" data-add="${deal.k}"><span>${t('more1', deal.k, money(deal.d))}</span><b>${icon('plus')}${t('more1b')}</b></button>` : ''}`;
    }
    $('#w-q', el).onclick = e => { const v = e.target.closest('button')?.dataset.q; if (!v) return; B.night = v === 'nt'; B.start = v === 'now' ? soon() : v === 'eve' ? eve() : nightAt(); buzz(6); time(); };
    $('#w-x', el).onclick = e => { const k = +e.target.closest('[data-add]')?.dataset.add; if (k) { B.dur += k; buzz(8); time(); } };
    W = { tick: time, busy: box }; time();
  }

  /* ---------- 3. joy ---------- */
  function joy() {
    const room = zone.unit === 'room';
    body.innerHTML = `<div class="jt"><p class="qt"><b>${dayText(B.start)}, ${hm(B.start)}–${hm(end())}</b><span id="w-left" aria-live="polite"></span></p>${room ? '' : `<div class="team">${stepper('w-c', t('count'), B.pick.length || B.n, 1, 10)}<button type="button" class="btn line" id="w-find">${t('find')}</button></div>`}</div>
      <div class="map wait" id="w-m"></div><p class="key"><span><i class="k0"></i>${t('free')}</span><span><i class="k1"></i>${t('busy')}</span><span><i class="k2"></i>${t('chosen')}</span></p><div class="full" id="w-f" hidden></div>`;
    const m = $('#w-m', el); m.dataset.kind = zone.kind; m.style.setProperty('--isl', zone.island);
    const ids = seatIds(zone), lab = (id, b) => `${zone.kind === 'pc' ? t('seatw', seatName(zone, id)) : seatText(zone, [id])}, ${b ? t('busy') : t('free')}`;
    const one = id => `<button type="button" class="seat" data-s="${id}"><svg viewBox="0 0 48 48" aria-hidden="true">${zone.kind === 'pc' ? '<path class="m" d="M10 8h28v6H10z"/><path class="c" d="M9 24q0-6 6-6h18q6 0 6 6v11q0 7-7 7H16q-7 0-7-7z"/>' : ''}</svg><span>${zone.kind === 'kino' ? esc(zoneName(zone)) : seatName(zone, id)}</span></button>`;
    let h = ''; for (let i = 0; i < ids.length; i += zone.island) { const g = ids.slice(i, i + zone.island); h += `<div class="isl">${zone.kind !== 'pc' ? `<div class="tv">${t('screen')}</div>` : ''}<div class="r">${g.slice(0, 5).map(one).join('')}</div>${g.length > 5 ? `<div class="r flip">${g.slice(5).map(one).join('')}</div>` : ''}</div>`; } m.innerHTML = h;
    const paint = () => {
      $$('.seat', m).forEach(b => { const id = +b.dataset.s, x = !!busy?.has(id); b.disabled = x; b.setAttribute('aria-pressed', B.pick.includes(id)); b.setAttribute('aria-label', lab(id, x)); });
      const o = $('#w-c', el), n = B.pick.length || B.n; if (o) { o.textContent = n; $$('[data-step=w-c]', el).forEach(x => x.disabled = +x.dataset.d < 0 ? n <= 1 : n >= Math.min(10, zone.seats)); }
    };
    const find = (n, quiet) => {
      if (!busy) return; const ok = x => !busy.has(x), want = Math.min(n, zone.seats); let best = null;
      // avval bitta qatorda ketma-ket, keyin bitta stol atrofida, keyin istalgan joydan
      for (let i = 0; i < ids.length && !best; i += 5) { const row = ids.slice(i, i + 5); for (let k = 0; k + want <= row.length && !best; k++) if (row.slice(k, k + want).every(ok)) best = row.slice(k, k + want); }
      for (let i = 0; i < ids.length && !best; i += zone.island) { const g = ids.slice(i, i + zone.island).filter(ok); if (g.length >= want) best = g.slice(0, want); }
      if (!best && free().length >= want) best = free().slice(0, want);
      if (!best) { toast(t('nofind', want), 'x'); return; }
      B.pick = best; B.n = want; paint(); frame(); buzz([6, 30, 6]); if (!quiet) $(`[data-s="${best[0]}"]`, m).scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
    };
    let nearFor = '';
    const near = async () => {
      const box = $('#w-f', el), none = busy && !free().length; box.hidden = !none; if (!none) { nearFor = ''; return; } const key = [zone.id, B.start, hours()].join(); if (nearFor === key) return; nearFor = key;
      box.innerHTML = `<h2>${t('full')}</h2><p>${t('fullP')}</p><div class="chips"></div><a class="btn line" href="#/bron/vaqt">${icon('clock')}${t('chgtime')}</a>`;
      const got = await Promise.all(Array.from({ length: 10 }, (_, i) => B.start + (i + 1) * H).filter(s => works(s, hours())).map(s => api(`busy?branch=${zone.branch}&start=${s}&end=${s + hours() * H}`).then(r => ({ s, n: ids.filter(x => !r.seats.includes(x)).length })).catch(() => null)));
      if (dead || nearFor !== key) return; $('.chips', box).innerHTML = got.filter(x => x?.n).slice(0, 4).map(x => `<button type="button" data-at="${x.s}">${t('near', `${dayText(x.s)} ${hm(x.s)}`, x.n)}</button>`).join('');
    };
    m.onclick = e => { const b = e.target.closest('.seat'); if (!b) return; const id = +b.dataset.s; if (B.pick.includes(id)) B.pick = B.pick.filter(x => x !== id); else { if (B.pick.length >= 10) return toast(t('max'), 'x'); B.pick = [...B.pick, id]; } if (B.pick.length) B.n = B.pick.length; buzz(8); paint(); frame(); };
    if (!room) { $('#w-find', el).onclick = () => find(B.n); steps(body, (_, v) => find(v, true), { 'w-c': [1, Math.min(10, zone.seats)] }); }
    $('#w-f', el).onclick = e => { const s = +e.target.closest('[data-at]')?.dataset.at; if (s) { B.start = s; B.night = false; show(); } };
    W = { tick: load, busy() { m.classList.toggle('wait', !busy); $('#w-left', el).textContent = busy ? zone.seats > 1 ? t('left', free().length) : '' : t('offline'); paint(); near(); if (auto && busy) { const n = auto; auto = 0; if (free().length) find(n, true); } else if (busy && zone.seats === 1 && free().length && !B.pick.length) { B.pick = [...ids]; paint(); } frame(); } };
    paint(); load();
  }

  /* ---------- 4. tasdiq ---------- */
  function tasdiq() {
    const me = store.get('me') || {}, night = S.cat.rules?.adult && touchesNight(B.start, end());
    body.innerHTML = `<form id="w-form" novalidate><label class="in1"><span>${t('name')}</span><input id="f-name" autocomplete="given-name" maxlength="40" value="${esc(me.name || '')}"></label>
      <label class="in1"><span>${t('phone')}</span><input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(me.phone || '+998 ')}"></label>
      ${zone.kind === 'pc' ? `<label class="sw"><span><b>${t('headset')}</b><small>${t('headsetp')}</small></span><input type="checkbox" role="switch" id="f-head" checked><i></i></label>` : ''}
      ${night ? `<label class="sw ad"><span><b>${t('adult')}</b><small>${t('adultp')}</small></span><input type="checkbox" role="switch" id="f-adult"><i></i></label>` : ''}
      <label class="in1"><span>${t('note')}</span><input id="f-note" maxlength="200" placeholder="${t('noteph')}" value="${esc(B.note || '')}"></label>
      <div class="err" id="f-err" role="alert" hidden></div><p class="sub">${t('payat')}</p><button class="hid" tabindex="-1" aria-hidden="true"></button></form>`;
    const f = $('form', body), ph = $('#f-phone', f), err = $('#f-err', f);
    ph.oninput = () => { ph.value = phoneMask(ph.value); }; $('#f-note', f).oninput = e => { B.note = e.target.value; save(); };
    const bad = (m, x) => { err.textContent = m; err.hidden = false; x?.focus(); err.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' }); buzz([20, 40, 20]); };
    f.onsubmit = async e => {
      e.preventDefault(); if (sending) return; const name = $('#f-name', f).value.trim(), phone = ph.value.replace(/\D/g, ''), ad = $('#f-adult', f); err.hidden = true;
      if (name.length < 2) return bad(t('e.name'), $('#f-name', f)); if (phone.length !== 12) return bad(t('e.phone'), ph); if (ad && !ad.checked) return bad(t('e.adult'), ad);
      store.set('me', { name, phone: ph.value }); sending = true; frame();
      try {
        const b = await api('bookings', { zone: zone.id, start: B.start, hours: hours(), seats: B.pick, name, phone, note: $('#f-note', f).value, headset: !!$('#f-head', f)?.checked, adult: !!ad?.checked });
        saveTicket(b); Object.assign(B, { pick: [], seen: 0, n: 1, note: '' }); save(); buzz([10, 50, 20]); if (!dead) nav.swap('#/chiptam?new=' + b.code);
      } catch (x) {
        sending = false; if (dead) return; frame();
        if (x.code === 'taken' || x.code === 'time') { const lost = x.data?.seats || []; toast(x.code === 'taken' ? t('e.taken', seatList(zone, lost)) : errText(x), 'x'); B.pick = B.pick.filter(s => !lost.includes(s)); return nav.swap('#/bron/' + (x.code === 'time' ? 'vaqt' : 'joy')); }
        bad(errText(x)); if (x.code === 'net' && env.tg) { const a = document.createElement('a'); a.className = 'btn line wide'; a.target = '_blank'; a.rel = 'noopener'; a.href = tgLink(t('msg', '', zoneName(zone), seatText(zone, B.pick), whenText(B.start, end()), money(price().each * B.pick.length)) + ` ${name}, +${phone}`); a.innerHTML = icon('tg') + t('viatg'); err.append(a); }
      }
    };
    W = { tick: load }; load();
  }

  /* ---------- joylar holati ---------- */
  async function load() {
    const my = ++seq, s = B.start, e = end();
    if (s < Date.now() - H / 2) { toast(t('e.time'), 'x'); B.start = soon(); return nav.swap('#/bron/vaqt'); }
    let got = null; try { got = new Set((await api(`busy?branch=${zone.branch}&start=${s}&end=${e}`)).seats); } catch {}
    if (my !== seq || dead) return; busy = got;
    const lost = B.pick.filter(x => busy?.has(x)); if (lost.length && !sending) { B.pick = B.pick.filter(x => !lost.includes(x)); toast(at === 1 ? t('nofind', lost.length) : t('e.taken', seatList(zone, lost)), 'x'); frame(); if (at === 3 && !B.pick.length) return nav.swap('#/bron/joy'); }
    W?.busy?.();
  }

  /* ---------- qadamdan qadamga ---------- */
  function show(dir) {
    zone = zoneOf(B.zone); if (B.start < soon()) { if (B.start) B.pick = []; B.start = soon(); if (B.night && hourOf(B.start) > 6) B.night = false; } B.seen = Math.max(B.seen, at); busy = null; seq++;
    [zona, vaqt, joy, tasdiq][at](); frame(); body.classList.remove('from-r', 'from-l'); if (dir && !calm.matches) { void body.offsetWidth; body.classList.add(dir > 0 ? 'from-r' : 'from-l'); }
  }
  const fwd = i => { depth++; nav.go('#/bron/' + STEPS[i]); };
  $('#w-next', el).onclick = () => {
    if (at === 3) return $('#w-form', el).requestSubmit();
    if (at === 1 && zone.seats === 1 && busy && !busy.has(zone.from)) { B.pick = [zone.from]; return fwd(3); }
    fwd(at + 1);
  };
  $('#w-back', el).onclick = () => { if (depth > 0) nav.back(); else if (at === 0) go('#/'); else nav.swap('#/bron/' + STEPS[at - 1]); };
  body.addEventListener('animationend', e => { if (e.target === body) body.classList.remove('from-r', 'from-l'); });
  show(); const every = setInterval(() => { if (!document.hidden && !sending) W?.tick?.(); }, 20000);
  return {
    off() { dead = true; clearInterval(every); },
    step(s) { let i = STEPS.indexOf(s); if (i < 0) i = 0; if (i === 3 && !B.pick.length) { i = 2; nav.set('#/bron/joy'); } const dir = Math.sign(i - at); if (dir < 0 && depth) depth--; at = i; show(dir); nav.top(); $('#w-h', el).focus({ preventScroll: true }); },
  };
}

/* ================= CHIPTALAR ================= */
const qr = s => { const q = qrcode(0, 'M'); q.addData(s); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="QR"><path d="${d}"/></svg>`; };
const liveT = b => ['new', 'ok', 'in'].includes(b.status) && b.end > Date.now();
const zn = b => zoneName(zoneOf(b.zone)) || b.zone;
const msg = b => t('msg', b.code, zn(b), seatText(zoneOf(b.zone), b.seats), whenText(b.start, b.end), money(b.total));
const STAGE = ['new', 'ok', 'in', 'done'];
const line = b => { const n = STAGE.indexOf(b.status); return `<ol class="tl">${t('line').map((x, i) => `<li class="${i < n ? 'done' : i === n ? 'on' : ''}" ${i === n ? 'aria-current="step"' : ''}><i>${i < n ? icon('check') : ''}</i>${x}</li>`).join('')}</ol>`; };

function tickets(el, qs) {
  const fresh = qs.get('new');
  const card = b => {
    const z = zoneOf(b.zone), br = S.cat.branches.find(x => x.id === b.branch), now = Date.now(), going = now >= b.start, svc = now > b.start - H / 2 && now < b.end;
    return `<div class="tk"><article class="pass st-${b.status} ${b.code === fresh ? 'fresh' : ''}" data-c="${b.code}">
      <header>${env.mark(54)}<p><b>${esc(zn(b))}</b><span>${esc([tr(br?.name), tr(br?.address)].filter(Boolean).join(', '))}</span></p></header>
      <div class="pm"><p class="sn"><small>${z?.kind === 'pc' ? t('seat') : t('zone')}</small><b class="${b.seats.length > 3 || z?.kind === 'kino' ? 'many' : ''}">${esc(seatList(z, b.seats))}</b></p>
      <p><small>${dayText(b.start)}</small><b>${hm(b.start)}–${hm(b.end)}</b></p><p><small>${going ? t('endsin') : t('startsin')}</small><b data-left="${going ? b.end : b.start}">${left((going ? b.end : b.start) - now)}</b></p><p><small>${t('guest')}</small><b>${esc(b.name)}</b></p><p><small>${t('total')}</small><b>${money(b.total)} ${t('sum')}</b></p></div>
      ${line(b)}<div class="cut" aria-hidden="true"></div>
      <footer>${qr(`${location.origin}/kabinet/buyurtmalar?kod=${b.code}`)}<div><p class="code">${b.code}</p><p class="status" aria-live="polite">${icon(b.status === 'new' ? 'clock' : 'check')}<span>${t('st.' + b.status)}</span></p><p class="sub">${t('showqr')}</p></div></footer></article>
      <div class="acts">${svc ? `<section class="svc"><h2>${t('svcT')}</h2><p>${t('svcP')}</p><div>${['headset', 'pc', 'bar', 'time', 'admin'].map((k, i) => k === 'bar' && !env.cat().more.includes('cup') ? '' : `<button type="button" data-call="${k}">${icon(['headset', 'pc', 'cup', 'clock', 'bell'][i])}${t('svc.' + k)}</button>`).join('')}</div></section>` : ''}
      ${env.tg ? `<a class="btn line" target="_blank" rel="noopener" href="${tgLink(msg(b))}">${icon('tg')}${t('sendtg')}</a>` : ''}<button type="button" class="btn line" data-a="cal">${icon('cal')}${t('cal')}</button><button type="button" class="btn line" data-a="share">${icon('share')}${t('share')}</button>${b.status !== 'in' ? `<button type="button" class="btn line bad" data-a="cancel">${icon('x')}${t('cancel')}</button>` : ''}</div></div>`;
  };
  const draw = () => {
    const all = (store.get('tickets') || []).sort((a, b) => a.start - b.start), on = all.filter(liveT), old = all.filter(b => !liveT(b)).reverse().slice(0, 12);
    el.innerHTML = `<section class="band tix"><h1>${t('tT')}</h1>${env.note() ? `<p class="sub">${env.note()}</p>` : ''}${on.map(card).join('') || `<div class="empty"><div class="ghost" aria-hidden="true">${icon('ticket')}</div><h2>${t('none')}</h2><p>${t('noneP')}</p><a class="btn main" href="#/bron">${icon('seat')}${t('pick')}</a></div>`}
      ${old.length ? `<h2 class="pastT">${t('past')}</h2><ul class="past">${old.map(b => `<li><div><b>${esc(zn(b))}, ${esc(seatList(zoneOf(b.zone), b.seats))}</b><small>${whenText(b.start, b.end)}. ${b.status === 'in' ? t('st.done') : b.status === 'new' || b.status === 'ok' ? t('st.exp') : t('st.' + b.status)}</small></div><a class="btn line" href="#/bron?z=${esc(b.zone)}">${t('again')}</a></li>`).join('')}</ul>` : ''}</section>`;
  };
  draw(); if (fresh) { toast(t('done')); nav.set('#/chiptam'); }
  const find = e => (store.get('tickets') || []).find(b => b.code === e.target.closest('.tk')?.querySelector('.pass').dataset.c);
  const sync = async () => {
    if (document.hidden) return; let ch = false;
    for (const b of (store.get('tickets') || []).filter(liveT)) try { const n = await api(`bookings/${b.code}?t=${encodeURIComponent(b.token)}`); if (n.status !== b.status || n.end !== b.end || n.total !== b.total || n.seats.join() !== b.seats.join()) { const was = b.status; saveTicket(n); ch = true; if (n.status === 'ok' && was === 'new') { toast(t('st.ok')); buzz([10, 40, 10]); } } } catch {}
    if (ch && !$('dialog')) draw(); else $$('[data-left]', el).forEach(x => x.textContent = left(+x.dataset.left - Date.now()));
  };
  el.onclick = async e => {
    const call = e.target.closest('[data-call]'), a = e.target.closest('[data-a]')?.dataset.a, b = (call || a) && find(e); if (!b) return;
    if (call) { call.disabled = true; try { await api(`bookings/${b.code}/call`, { token: b.token, kind: call.dataset.call }); toast(t('called'), 'bell'); buzz([10, 40, 10]); } catch (x) { toast(errText(x), 'x'); } setTimeout(() => call.disabled = false, 4000); }
    if (a === 'cal') {
      const f = ms => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, ''), br = S.cat.branches.find(x => x.id === b.branch), cl = s => s.replace(/[\\,;]/g, m => '\\' + m);
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sayt Studio//UZ', 'BEGIN:VEVENT', `UID:${b.code}@saytstudio`, `DTSTAMP:${f(Date.now())}`, `DTSTART:${f(b.start)}`, `DTEND:${f(b.end)}`, `SUMMARY:${cl(`${env.name} ${zn(b)}, ${seatText(zoneOf(b.zone), b.seats)}`)}`, `LOCATION:${cl([env.name, tr(br?.address)].filter(Boolean).join(', '))}`, `DESCRIPTION:${b.code}`, 'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', `DESCRIPTION:${cl(env.name)}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); l.download = b.code + '.ics'; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000);
    }
    if (a === 'share') { const text = msg(b); if (navigator.share) navigator.share({ text }).catch(() => {}); else try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch {} }
    if (a === 'cancel') {
      const s = sheet(`<h2>${t('cancelQ')}</h2><p>${t('cancelP')}</p><div class="col"><button class="btn red wide" data-y>${t('yescancel')}</button><button class="btn line wide" data-n>${t('keep')}</button></div>`, { label: t('cancelQ') });
      $('[data-n]', s.el).onclick = s.close;
      $('[data-y]', s.el).onclick = async () => { try { saveTicket(await api(`bookings/${b.code}/cancel`, { token: b.token })); await s.close(); toast(t('cancelled')); draw(); } catch (x) { await s.close(); toast(errText(x), 'x'); } };
    }
  };
  sync(); const iv = setInterval(sync, 15000); return () => { clearInterval(iv); el.onclick = null; };
}

boot();
env.off(() => page?.off?.());
return { again() { S.cat = env.cat(); shell(); route(true); }, go };
}
