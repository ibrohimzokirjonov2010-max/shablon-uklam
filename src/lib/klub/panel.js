/* eslint-disable */
// @ts-nocheck
// BeZone Gaming admin panelining o'z kodi, Sayt Studio kabineti ichida. Farqi: PIN o'rniga egasining hisobi, bo'limlar orasida kabinet manzillari yuradi,
// sozlamalar saytning o'zida saqlanadi (env.save), zal va filial qo'shish, ish vaqti va qulayliklar qo'shilgan.
import { makeKit } from './kit';
import { ApiError } from './browser';
import { quote, money, H, D, TZ, dayStart, local, seatIds, seatName } from './pricing';

export function mountPanel(env) {
const on = (node, name, fn, opts) => { node.addEventListener(name, fn, opts ?? { passive: true }); env.off(() => node.removeEventListener(name, fn, opts)); };
const { $, $$, esc, icon, sheet, toast, api, lens, tabbar, buzz, stepper, hm, dayText, zoneName, seatList, tel, phoneMask, leftText, tile, GAMES } = makeKit(env);
const store = { get(k) { try { return localStorage.getItem(env.key + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(env.key + k, v); } catch {} } };
// Admin: umumiy holat, so‘rovlar va matnlar.

const A = { cat: env.cat(), st: null, branch: '', view: 'bugun', sub: '', pull: null, render: null, login: null };
A.branch = store.get('br') || ''; if (!A.cat.branches.some(b => b.id === A.branch)) A.branch = '';
const now = () => A.st?.now || Date.now();
const zoneBy = id => A.cat.zones.find(z => z.id === id) || { id, name: id, kind: 'pc', seats: 0, from: 0 };
const branchName = id => A.cat.branches.find(b => b.id === id)?.name.uz || id;
const zones = () => A.cat.zones.filter(z => !A.branch || z.branch === A.branch);
const seatsOf = b => seatList(zoneBy(b.zone), b.seats);
const place = b => [zoneName(zoneBy(b.zone)), A.cat.branches.length > 1 ? branchName(b.branch) : ''].filter(Boolean).join(', ');
const due = b => Math.max(0, b.total - b.cash - b.card);
const mins = ms => leftText(ms);
const isToday = ms => dayStart(ms) === dayStart(now());

const ST = { new: ['Tasdiqlash kerak', 'clock'], ok: ['Tasdiqlangan', 'check'], in: ['Klubda', 'seat'], done: ['Yakunlangan', 'check'], no: ['Bekor qilingan', 'x'], miss: ['Kelmagan', 'x'], exp: ['Belgilanmagan', 'bell'] };
const pill = s => `<span class="pl s-${s}">${icon(ST[s][1])}${ST[s][0]}</span>`;
const CALL = { headset: ['headset', 'naushnik kerak'], pc: ['pc', 'kompyuter qotib qoldi'], bar: ['cup', 'bardan buyurtma'], time: ['clock', 'vaqtni uzaytirmoqchi'], admin: ['bell', 'savoli bor'] };

const MSG = {
  login: 'Bu qurilma saytdan uzilgan. Hisobingizga qayta kiring', slow: 'Juda ko‘p urinish. Birozdan keyin qayta urining', zone: 'Bu zal hali saytga chiqmagan. Avval «Saytga chiqarish»ni bosing', hall: 'Zal nomini yozing', last: 'Kamida bitta zal qolsin', branch: 'Filial nomini yozing', net: 'Server bilan aloqa yo‘q', state: 'Bron holati allaqachon o‘zgargan', number: 'Raqamni to‘g‘ri yozing: faqat butun son',
  overlap: 'Bu joy raqamlari boshqa zonada ishlatilgan', used: 'Olib tashlanayotgan joyda faol bron bor', phone: 'Telefon raqamini to‘liq yozing', hours: 'Davomiyligi 1 soatdan 12 soatgacha', time: 'Bu vaqt o‘tib ketgan', seats: 'Joyni tanlang', notfound: 'Bron topilmadi', early: 'Bu bronning vaqti hali kelmagan: «Keldi» 2 soat qolganda ochiladi',
};
function errMsg(e) {
  if (e.code === 'taken') return e.data?.seats?.length ? `${e.data.seats.join(', ')}-joy bu vaqtda band` : e.data?.at ? `Soat ${hm(e.data.at)} dan bron bor` : 'Bu vaqtda joy band';
  return MSG[e.code] || 'Xatolik: ' + (e.code || e.message);
}
function fail(e) { if (e instanceof ApiError && e.code === 'login') return A.login(); if (!(e instanceof ApiError)) console.error(e); toast(errMsg(e), 'x'); }
/** Xabar va «Qaytarish» tugmasi. */
function snack(msg, undo) {
  toast(msg); if (!undo) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'undo'; b.textContent = 'Qaytarish'; b.onclick = () => { $('#toast').classList.remove('on'); undo(); }; $('#toast').append(b);
}
/** So‘rov yuboradi, yangi holatni oladi va sahifani yangilaydi. Xato bo‘lsa null. */
async function act(url, body, { ok, undo } = {}) {
  let r = null; try { r = await api('admin/' + url, body); } catch (e) { fail(e); if (e.code === 'login') return null; }
  try { await A.pull(); A.render(); } catch (e) { fail(e); }
  if (r && ok) snack(ok, undo); return r;
}
const DID = { ok: 'Bron tasdiqlandi', in: 'Mijoz klubda', done: 'Yakunlandi', no: 'Bron bekor qilindi', miss: 'Kelmadi deb belgilandi', new: 'Qaytarildi' };
function setStatus(b, status) {
  const back = { ok: b.status, in: b.status === 'new' ? 'ok' : b.status, done: b.status === 'in' ? 'in' : '', no: b.status, miss: b.status === 'ok' ? 'ok' : '' }[status], can = back && ['new', 'ok', 'in'].includes(back) && b.end > now();
  return act('bookings/' + b.id, { status }, { ok: `${seatsOf(b)}: ${DID[status]}`, undo: can ? () => act('bookings/' + b.id, { status: back }, { ok: 'Qaytarildi' }) : null });
}
const pay = (b, how) => act('pay/' + b.id, { how }, how === 'undo' ? { ok: 'To‘lov bekor qilindi' } : { ok: `${money(due(b))} so‘m, ${how === 'cash' ? 'naqd' : 'karta'}`, undo: () => act('pay/' + b.id, { how: 'undo' }, { ok: 'To‘lov bekor qilindi' }) });

const chips = (name, opts, v) => `<div class="chips" role="radiogroup" aria-label="${name}">${opts.map(([k, n]) => `<button type="button" role="radio" aria-checked="${k === v}" data-${name}="${esc(k)}">${n}</button>`).join('')}</div>`;
const call = b => b.phone ? `<a class="round ph" href="tel:${b.phone}" aria-label="Qo‘ng‘iroq: ${tel(b.phone)}">${icon('phone')}</a>` : '';
const history = b => !b.phone ? 'Raqamsiz mijoz' : [b.visits ? `${b.visits} marta kelgan` : 'Yangi mijoz', b.misses ? `<em>${b.misses} marta kelmagan</em>` : ''].filter(Boolean).join(', ');

// Admin ish stoli: Bugun, Zal, Bronlar, bron varag‘i va yangi bron.

const mineBr = b => !A.branch || b.branch === A.branch;
const byId = id => A.st.list.find(b => b.id === +id);

/* ================= BUGUN ================= */
function bugun(v) {
  const n = now(), d0 = dayStart(n), all = A.st.list.filter(mineBr), of = s => all.filter(b => b.status === s);
  const fresh = of('new').sort((a, b) => a.start - b.start), come = of('ok').filter(b => b.start < d0 + D + 6 * H).sort((a, b) => a.start - b.start), inside = of('in').sort((a, b) => a.end - b.end);
  const check = [...of('exp'), ...of('done').filter(b => due(b) > 0)], day = all.filter(b => isToday(b.start)), got = day.filter(b => ['in', 'done'].includes(b.status));
  const seated = A.st.busy.filter(b => mineBr(b) && b.start <= n && b.end > n && b.end - n < 40 * D).length, seats = zones().reduce((s, z) => s + z.seats, 0), sum = l => l.reduce((s, b) => s + b.total, 0), paid = got.reduce((s, b) => s + b.cash + b.card, 0), wait = sum(day.filter(b => ['new', 'ok'].includes(b.status)));
  const col = (id, title, list, empty) => `<section class="col1 c-${id}"><h2>${title}<b>${list.length}</b></h2>${list.map(b => card(b)).join('') || `<p class="none">${empty}</p>`}</section>`;
  v.innerHTML = `<div class="kpi"><p><small>Klubda hozir</small><b>${seated}<i>/ ${seats} joy</i></b></p><p class="${fresh.length ? 'hot' : ''}"><small>Tasdiqlash kerak</small><b>${fresh.length}</b></p><p><small>Keyingi mehmon</small><b>${come.find(b => b.start > n) ? hm(come.find(b => b.start > n).start) : '–'}</b></p><p><small>Bugungi tushum</small><b>${money(sum(got))}<i>so‘m</i></b><small>To‘landi ${money(paid)}. Yana kutilmoqda ${money(wait)}</small></p></div>
    ${check.length ? `<section class="look"><h2>Aniqlashtiring<b>${check.length}</b></h2><div>${check.map(b => card(b)).join('')}</div></section>` : ''}
    <div class="board">${col('new', 'Tasdiqlash kerak', fresh, 'Yangi bron yo‘q. Saytdan bron tushsa, shu yerda chiqadi va ovoz beradi.')}${col('ok', 'Kelishi kerak', come, 'Bugun kutilayotgan mehmon yo‘q.')}${col('in', 'Klubda', inside, 'Hozir klubda bron bilan o‘tirgan mijoz yo‘q.')}</div>`;
}
function when(b) {
  const n = now(), late = n - b.start;
  if (b.status === 'in') { const l = b.end - n; return `<span class="tg ${l < H / 4 ? 'warn' : ''}">${l < H / 4 ? 'Tugayapti: ' : ''}${mins(l)}${l < H / 4 ? '' : ' qoldi'}</span>`; }
  if (b.status === 'exp') return '<span class="tg warn">Keldimi?</span>';
  if (b.status === 'done') return due(b) ? '<span class="tg warn">To‘lanmagan</span>' : pill('done');
  if (!['new', 'ok'].includes(b.status)) return pill(b.status);
  return late > 60e3 ? `<span class="tg bad">${mins(late)} kechikdi</span>` : `<span class="tg">${isToday(b.start) ? mins(-late) + ' qoldi' : dayText(b.start)}</span>`;
}
/** Bitta bron. Asosiy tugma doim keyingi qadam: Tasdiqlash → Keldi → To‘lov → Yakunlash. */
function card(b) {
  const n = now(), k = b.status, btn = (d, t, c = 'line') => `<button type="button" class="btn ${c}" data-do="${d}" data-id="${b.id}">${t}</button>`;
  const go = k === 'new' ? btn('ok', 'Tasdiqlash', 'main') + btn('no', 'Rad etish') : k === 'ok' ? (n - b.start > 10 * 60e3 ? btn('in', 'Keldi', 'main') + btn('miss', 'Kelmadi') : b.start - n < 2 * H ? btn('in', 'Keldi', 'main') : btn('no', 'Bekor qilish')) : k === 'in' || (k === 'done' && due(b)) ? due(b) ? btn('cash', icon('cash') + 'Naqd', 'main') + btn('card', icon('card') + 'Karta', 'main') : btn('done', 'Yakunlash') : k === 'exp' ? btn('done', 'Ha, kelgan', 'main') + btn('miss', 'Kelmagan') : '';
  return `<article class="bc s-${k}"><button type="button" class="bo" data-open="${b.id}"><span class="r1"><b>${hm(b.start)}–${hm(b.end)}</b>${when(b)}</span><span class="r2"><b>${esc(seatsOf(b))}</b><small>${esc(place(b))}</small></span><span class="r3"><b>${esc(b.name)}</b><small>${history(b)}</small></span>${b.headset && ['new', 'ok'].includes(k) ? `<span class="r4">${icon('headset')}Naushnikni tekshiring</span>` : ''}${b.note ? `<span class="r4">${icon('list')}${esc(b.note)}</span>` : ''}<span class="r5"><small>${due(b) ? money(b.total) + ' so‘m' : icon('check') + money(b.total) + ' so‘m to‘langan'}</small></span>${k === 'in' ? `<span class="pr"><i style="transform:scaleX(${Math.min(1, Math.max(0, (n - b.start) / (b.end - b.start))).toFixed(3)})"></i></span>` : ''}</button><div class="do">${go}${call(b)}</div></article>`;
}
/** Kartadagi tugmalar: barcha sahifalar uchun bitta. */
async function onAct(e) {
  const o = e.target.closest('[data-open]'), d = e.target.closest('[data-do]');
  if (d) { const b = byId(d.dataset.id) || found.find(x => x.id === +d.dataset.id); if (!b) return true; d.disabled = true; ['cash', 'card'].includes(d.dataset.do) ? await pay(b, d.dataset.do) : await setStatus(b, d.dataset.do); return true; }
  if (o) { openB(+o.dataset.open); return true; } return false;
}

/* ================= BRON VARAG‘I ================= */
function openB(id, given) {
  let b = given || byId(id) || found.find(x => x.id === id); if (!b) return toast('Bron topilmadi', 'x');
  const s = sheet('<div class="dt"></div>', { label: 'Bron' }), box = $('.dt', s.el);
  const draw = () => {
    b = byId(b.id) || b; const z = zoneBy(b.zone), live = ['new', 'ok', 'in'].includes(b.status), h = Math.round((b.end - b.start) / H), over = b.end <= now(), add = k => Math.max(0, quote(z, b.start, h + k).each * b.seats.length - b.total);
    const step = { new: [['ok', 'Tasdiqlash', 'main'], ['in', 'Klubga keldi', 'line']], ok: [['in', 'Klubga keldi', 'main'], ['miss', 'Kelmadi', 'line']], in: [['done', 'Yakunlash', due(b) ? 'line' : 'main'], ['ok', 'Hali kelmagan', 'line']], exp: [['done', 'Ha, kelgan', 'main'], ['miss', 'Kelmagan', 'line']], done: over ? [['miss', 'Aslida kelmagan', 'line']] : [['in', 'Klubga qaytarish', 'line']], miss: over ? [['done', 'Aslida kelgan', 'line']] : [['in', 'Klubga keldi', 'main'], ['ok', 'Yana kutamiz', 'line']], no: over ? [] : [['ok', 'Bronni tiklash', 'line']] }[b.status] || [];
    if (b.start - now() > 2 * H) step.splice(0, 9, ...step.filter(x => x[0] !== 'in'));
    const paid1 = ['in', 'done'].includes(b.status) && due(b) > 0, stepH = `<div class="dg">${step.map(([k, n, c]) => `<button type="button" class="btn ${c}" data-st="${k}">${n}</button>`).join('')}</div>`, payH = ['ok', 'in', 'done'].includes(b.status) ? `<h3>To‘lov</h3><div class="dg">${due(b) ? `<button type="button" class="btn main" data-pay="cash">${icon('cash')}Naqd ${money(due(b))}</button><button type="button" class="btn main" data-pay="card">${icon('card')}Karta ${money(due(b))}</button>` : ''}${b.cash + b.card ? `<button type="button" class="btn line" data-pay="undo">${icon('undo')}To‘lovni bekor qilish</button>` : ''}</div>` : '';
    box.innerHTML = `<p class="dc">${b.code}<span>${b.source === 'desk' ? 'Admin ochgan' : 'Saytdan'}, ${dayText(b.created)} ${hm(b.created)}</span></p><h2>${esc(seatsOf(b))}</h2><p class="dp">${esc(place(b))}</p>${pill(b.status)}
      <dl><div><dt>Vaqti</dt><dd>${dayText(b.start)}, ${hm(b.start)}–${hm(b.end)}<small>${h} soat</small></dd></div><div><dt>Mijoz</dt><dd>${esc(b.name)}<small>${history(b)}</small></dd></div>${b.phone ? `<div><dt>Telefon</dt><dd>${tel(b.phone)}</dd></div>` : ''}${b.headset ? '<div><dt>Naushnik</dt><dd>Oldindan tekshirilsin</dd></div>' : ''}${b.note ? `<div><dt>Izoh</dt><dd>${esc(b.note)}</dd></div>` : ''}<div><dt>Jami</dt><dd>${money(b.total)} so‘m<small>${b.cash ? `Naqd ${money(b.cash)}. ` : ''}${b.card ? `Karta ${money(b.card)}. ` : ''}${due(b) ? `To‘lanmagan ${money(due(b))}` : 'To‘liq to‘langan'}</small></dd></div></dl>
      ${paid1 ? payH + stepH : stepH + payH}
      ${['ok', 'in'].includes(b.status) ? `<h3>Vaqtni uzaytirish</h3><div class="dg d3">${[1, 2, 3].map(k => `<button type="button" class="btn line ex" data-ex="${k}"><span>+${k} soat<small>${add(k) ? '+' + money(add(k)) : 'bepul'}</small></span></button>`).join('')}</div>` : ''}
      <h3>Boshqa</h3><div class="dg">${b.phone ? `<a class="btn line" href="tel:${b.phone}">${icon('phone')}Qo‘ng‘iroq</a><a class="btn line" target="_blank" rel="noopener" href="https://t.me/${b.phone}">${icon('tg')}Telegram</a>` : ''}${live && z.kind !== 'kino' ? `<button type="button" class="btn line" data-mv>${icon('move')}Joyni almashtirish</button>` : ''}${['new', 'ok'].includes(b.status) ? `<button type="button" class="btn line bad" data-st="no">${icon('x')}Bekor qilish</button>` : ''}</div>`;
  };
  draw();
  s.el.addEventListener('click', async e => {
    const x = e.target.closest('button'); if (!x || !box.contains(x)) return; const d = x.dataset;
    if ('mv' in d) { await s.close(); return moveSeats(b); }
    $$('button', box).forEach(y => y.disabled = true); let r;
    if (d.st) { r = await setStatus(b, d.st); if (r) return s.close(); } if (d.pay) r = await pay(b, d.pay); if (d.ex) r = await act('extend/' + b.id, { hours: +d.ex }, { ok: `${d.ex} soat uzaytirildi` });
    if (r?.id) b = r; if (s.el.isConnected) draw();
  });
}
/** Joylar jadvali: band joylar bosilmaydi. */
async function seatGrid(box, z, start, end, picked, onPick, own = []) {
  let off = new Set(); try { off = new Set((await api(`busy?branch=${z.branch}&start=${start}&end=${end}`)).seats.filter(x => !own.includes(x))); } catch (e) { fail(e); }
  const p = picked.filter(x => !off.has(x) && seatIds(z).includes(x)); onPick(p);
  box.innerHTML = seatIds(z).map(i => `<button type="button" data-seat="${i}" aria-pressed="${p.includes(i)}" ${off.has(i) ? 'disabled' : ''}>${z.kind === 'kino' ? esc(zoneName(z)) : seatName(z, i)}</button>`).join('');
}
function moveSeats(b) {
  let z = zoneBy(b.zone), pick = []; const same = A.cat.zones.filter(x => x.branch === b.branch && x.unit === z.unit), n = b.seats.length;
  const s = sheet(`<h2>Joyni almashtirish</h2><p>Hozirgi joy: ${esc(seatsOf(b))}. Yangi ${n} ta joyni tanlang. Narx o‘zgarmaydi.</p><div id="mz">${chips('z', same.map(x => [x.id, zoneName(x)]), z.id)}</div><div class="sg" id="mg"></div><button type="button" class="btn main wide" id="mo" disabled>Almashtirish</button>`, { label: 'Joyni almashtirish' });
  const upd = () => { const b1 = $('#mo', s.el); b1.disabled = pick.length !== n; b1.textContent = pick.length ? `${pick.length} / ${n} tanlandi. Almashtirish` : 'Almashtirish'; }, load = () => seatGrid($('#mg', s.el), z, Math.max(b.start, Date.now()), b.end, [], p => { pick = p; upd(); });
  s.el.addEventListener('click', async e => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.z) { z = zoneBy(x.dataset.z); $$('[data-z]', s.el).forEach(y => y.setAttribute('aria-checked', y === x)); return load(); }
    if (x.dataset.seat) { const id = +x.dataset.seat; pick = pick.includes(id) ? pick.filter(y => y !== id) : [...pick, id].slice(-n); $$('[data-seat]', s.el).forEach(y => y.setAttribute('aria-pressed', pick.includes(+y.dataset.seat))); return upd(); }
    if (x.id === 'mo') { x.disabled = true; const r = await act('move/' + b.id, { seats: pick }, { ok: 'Joy almashtirildi' }); if (r) s.close(); else load(); }
  }); load();
}

/* ================= YANGI BRON (stol oldida yoki telefonda) ================= */
function openNew({ zone, seat } = {}) {
  let z = zone ? zoneBy(zone) : zones()[0], pick = seat ? [seat] : [], later = false, hours = 1, start = 0; const iso = ms => local(ms).toISOString();
  const next = Math.ceil(Date.now() / (H / 2)) * (H / 2), s = sheet(`<form id="nf" novalidate><h2>Yangi bron</h2>
    <div class="nl" id="n-z">${chips('z', zones().map(x => [x.id, A.branch || A.cat.branches.length < 2 ? zoneName(x) : `${zoneName(x)}, ${branchName(x.branch)}`]), z.id)}</div>
    <div id="n-w">${chips('w', [['0', 'Hozir o‘tiradi'], ['1', 'Keyinroq keladi']], '0')}</div><div class="two2" id="n-t" hidden><label class="in1"><span>Kun</span><input type="date" id="n-d" min="${iso(Date.now()).slice(0, 10)}" max="${iso(Date.now() + 14 * D).slice(0, 10)}" value="${iso(next).slice(0, 10)}"></label><label class="in1"><span>Soat</span><input type="time" id="n-h" step="1800" value="${iso(next).slice(11, 16)}"></label></div>
    ${stepper('n-c', 'Necha soat', hours, 1, 12)}<h3>Joylar<small id="n-e"></small></h3><div class="sg" id="n-g"></div>
    <div class="two2"><label class="in1"><span>Ism, ixtiyoriy</span><input id="n-n" maxlength="40" autocomplete="off"></label><label class="in1"><span>Telefon, ixtiyoriy</span><input id="n-p" type="tel" inputmode="tel" autocomplete="off" placeholder="+998"></label></div>
    <button class="btn main wide" id="n-o" disabled>Joyni tanlang</button></form>`, { label: 'Yangi bron' });
  const el = s.el, at = () => { if (!later) return Date.now(); const [y, m, d] = $('#n-d', el).value.split('-').map(Number), [h, mi] = $('#n-h', el).value.split(':').map(Number); return Date.UTC(y, m - 1, d, h || 0, mi || 0) - TZ; };
  const upd = () => { const b = $('#n-o', el), q = quote(z, start, hours), sum = q.each * pick.length; b.disabled = !pick.length; b.textContent = pick.length ? `${later ? 'Band qilish' : 'O‘tqazish'}: ${money(sum)} so‘m` : 'Joyni tanlang'; $('#n-e', el).textContent = `${hm(start)}–${hm(start + hours * H)}, ${money(q.each)} so‘mdan`; };
  const load = () => { start = at(); if (!Number.isFinite(start)) return; return seatGrid($('#n-g', el), z, start, start + hours * H, pick, p => { pick = p; upd(); }); };
  el.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return; const d = x.dataset, mark = a => $$(`[data-${a}]`, el).forEach(y => y.setAttribute('aria-checked', y === x));
    if (d.z) { z = zoneBy(d.z); pick = []; mark('z'); load(); } if (d.w) { later = d.w === '1'; $('#n-t', el).hidden = !later; mark('w'); load(); }
    if (d.step) { hours = Math.max(1, Math.min(12, hours + +d.d)); $('#n-c', el).textContent = hours; $$('[data-step]', el).forEach(y => y.disabled = +y.dataset.d < 0 ? hours <= 1 : hours >= 12); load(); }
    if (d.seat) { const id = +d.seat; pick = pick.includes(id) ? pick.filter(y => y !== id) : [...pick, id]; x.setAttribute('aria-pressed', pick.includes(id)); upd(); }
  });
  $('#n-d', el).onchange = $('#n-h', el).onchange = load; const ph = $('#n-p', el); ph.oninput = () => { ph.value = phoneMask(ph.value); };
  $('#nf', el).onsubmit = async e => {
    e.preventDefault(); if (!pick.length) return; const b = $('#n-o', el); b.disabled = true;
    const r = await act('desk', { zone: z.id, seats: pick, hours, ...(later ? { start: at() } : {}), name: $('#n-n', el).value, phone: ph.value }, { ok: later ? 'Bron yozildi' : 'Mijoz o‘tqazildi' }); if (r) { await s.close(); if (!later) openB(r.id, r); } else { b.disabled = false; load(); }
  };
  load();
}

/* ================= ZAL ================= */
let mode = 'xarita';
function zal(v) {
  const n = now(), of = z => A.st.busy.filter(b => b.branch === z.branch && b.seat >= z.from && b.seat < z.from + z.seats), t0 = Math.floor(n / H) * H, W = 12 * H;
  const cell = (z, i, l) => { const on = l.find(b => b.start <= n && b.end > n), nx = l.find(b => b.start > n), bk = on?.booking && byId(on.booking), fix = on && on.end - n > 40 * D; return `<button type="button" class="${fix ? 'fix' : on ? bk && due(bk) ? 'on un' : 'on' : nx && nx.start - n < 2 * H ? 'next' : ''}" data-cell="${i}" data-zn="${z.id}"><b>${z.kind === 'kino' ? 'Kino' : seatName(z, i)}</b><small>${fix ? 'yopiq' : on ? hm(on.end) + ' gacha' : nx && nx.start - n < 12 * H ? hm(nx.start) + ' dan' : 'bo‘sh'}</small></button>`; };
  const bar = b => { const bk = b.booking && byId(b.booking), a = Math.max(0, (b.start - t0) / W), e = Math.min(1, (b.end - t0) / W); return e <= 0 || a >= 1 ? '' : `<button type="button" class="tb s-${bk ? bk.status : 'fix'}" style="left:${(a * 100).toFixed(2)}%;width:${((e - a) * 100).toFixed(2)}%" ${bk ? `data-open="${bk.id}"` : `data-cell="${b.seat}" data-zn="${zoneAt(b).id}"`} aria-label="${hm(b.start)}–${hm(b.end)}, ${bk ? esc(bk.name) : 'yopiq'}">${bk ? esc(bk.name) : 'yopiq'}</button>`; };
  const zoneAt = b => A.cat.zones.find(z => z.branch === b.branch && b.seat >= z.from && b.seat < z.from + z.seats);
  v.innerHTML = `<div class="bar">${chips('mode', [['xarita', 'Xarita'], ['jadval', 'Vaqt jadvali']], mode)}<p class="key"><span><i class="k0"></i>bo‘sh</span><span><i class="k2"></i>band</span><span><i class="k3"></i>band, to‘lanmagan</span><span><i class="k4"></i>2 soat ichida bron</span></p></div>` + zones().map(z => {
    const l = of(z), ids = seatIds(z), per = i => l.filter(b => b.seat === i), free = ids.filter(i => !per(i).some(b => b.start <= n && b.end > n)).length;
    return `<section class="hz"><h2>${esc(zoneName(z))}<small>${A.cat.branches.length > 1 ? branchName(z.branch) + '. ' : ''}${ids.length} joydan ${free} tasi bo‘sh</small></h2>${mode === 'xarita' ? `<div class="cells">${ids.map(i => cell(z, i, per(i))).join('')}</div>` : `<div class="tw"><div class="tt"><div class="th"><span></span><div>${Array.from({ length: 12 }, (_, i) => `<i>${hm(t0 + i * H).slice(0, 2)}</i>`).join('')}</div></div>${ids.map(i => `<div class="tr"><span>${z.kind === 'kino' ? 'Kino' : seatName(z, i)}</span><div>${per(i).map(bar).join('')}</div></div>`).join('')}<div class="tn" style="--x:${((n - t0) / W).toFixed(4)}"></div></div></div>`}</section>`;
  }).join('');
}
function zalClick(e) {
  const m = e.target.closest('[data-mode]'), c = e.target.closest('[data-cell]'); if (m) { mode = m.dataset.mode; A.render(); return; } if (!c) return;
  const i = +c.dataset.cell, z = zoneBy(c.dataset.zn), n = now(), l = A.st.busy.filter(b => b.branch === z.branch && b.seat === i), on = l.find(b => b.start <= n && b.end > n), nx = l.find(b => b.start > n);
  if (on?.booking) return openB(on.booking); const nb = nx?.booking && byId(nx.booking);
  const s = sheet(`<h2>${esc(zoneName(z))}${z.kind === 'kino' ? '' : ', ' + seatName(z, i)}</h2><p>${on ? on.end - n > 40 * D ? 'Joy ta’mir uchun yopilgan. Saytda band ko‘rinadi.' : `${hm(on.end)} gacha band.` : nx ? `Hozir bo‘sh. ${isToday(nx.start) ? '' : dayText(nx.start) + ' '}${hm(nx.start)} dan bron bor${nb ? `: ${esc(nb.name)}` : ''}.` : 'Joy bo‘sh.'}</p><div class="col">${on ? '<button type="button" class="btn main wide" data-free>Joyni ochish</button>' : `<button type="button" class="btn main wide" data-new>${icon('seat')}Mijoz o‘tqazish</button>${nb ? `<button type="button" class="btn line wide" data-see>${icon('clock')}Keyingi bronni ko‘rish</button>` : ''}<button type="button" class="btn line wide" data-fix>${icon('x')}Ta’mirga yopish</button>`}</div>`, { label: 'Joy' });
  s.el.addEventListener('click', async x => { const d = x.target.closest('button')?.dataset; if (!d) return; if ('new' in d) { await s.close(); return openNew({ zone: z.id, seat: i }); } if ('see' in d) { await s.close(); return openB(nb.id); } if ('free' in d || 'fix' in d) { const f = 'free' in d, r = await act('seat', { branch: z.branch, seat: i, free: f, hours: f ? 0 : 8760, force: true }, { ok: f ? 'Joy ochildi' : 'Joy yopildi' }); if (r) s.close(); } });
}

/* ================= BRONLAR ================= */
let day = 0, only = '', q = '', found = [], wait;
const GROUP = { '': 'Hammasi', new: 'Tasdiqlash kerak', ok: 'Tasdiqlangan', in: 'Klubda', done: 'Yakunlangan', off: 'Bekor va kelmagan' };
function bronlar(v) {
  v.innerHTML = `<label class="find">${icon('search')}<input id="q" type="search" placeholder="Kod, ism yoki telefon" aria-label="Qidirish" value="${esc(q)}" autocomplete="off"></label><div id="b-l"></div>`; rows();
  $('#q').oninput = e => { q = e.target.value.trim(); clearTimeout(wait); wait = setTimeout(async () => { if (q.length >= 2) { const my = q; try { const r = await api('admin/find?q=' + encodeURIComponent(q)); if (my === q) found = r; } catch (x) { fail(x); } } rows(); }, 220); };
}
function rows() {
  const box = $('#b-l'); if (!box) return; const d0 = dayStart(now()), per = i => A.st.list.filter(b => mineBr(b) && b.start < d0 + (i + 1) * D && b.end > d0 + i * D), find = q.length >= 2, l = (find ? found.map(b => byId(b.id) || b) : per(day)).filter(b => !only || (only === 'off' ? ['no', 'miss', 'exp'].includes(b.status) : b.status === only)), sum = l.filter(b => !['no', 'miss', 'exp'].includes(b.status)).reduce((s, b) => s + b.total, 0);
  box.innerHTML = `${find ? '' : `<div class="days" role="radiogroup" aria-label="Kun">${Array.from({ length: 15 }, (_, i) => { const x = local(d0 + i * D), n = per(i).filter(b => !['no', 'miss'].includes(b.status)).length; return `<button type="button" role="radio" aria-checked="${i === day}" data-day="${i}"><small>${i ? ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'][x.getUTCDay()] : 'Bugun'}</small><b>${x.getUTCDate()}</b><em>${n || ''}</em></button>`; }).join('')}</div>`}${chips('only', Object.entries(GROUP), only)}
    <p class="sub">${l.length} ta bron${l.length ? `, ${money(sum)} so‘m` : ''}</p><div class="bl">${l.map(b => `<button type="button" class="ln1 s-${b.status}" data-open="${b.id}"><span><b>${hm(b.start)}–${hm(b.end)}</b><small>${find ? dayText(b.start, true) + ', ' : ''}${b.code}</small></span><span><b>${esc(seatsOf(b))}</b><small>${esc(place(b))}</small></span><span><b>${esc(b.name)}</b><small>${b.phone ? tel(b.phone) : 'raqamsiz'}</small></span><span><b>${money(b.total)}</b><small>${['in', 'done'].includes(b.status) ? due(b) ? 'to‘lanmagan' : 'to‘langan' : ''}</small></span>${pill(b.status)}</button>`).join('') || `<p class="none">${find ? 'Hech narsa topilmadi.' : 'Bu kunga bron yo‘q.'}</p>`}</div>`;
  const cur = $('.days [aria-checked=true]', box); if (cur) cur.parentNode.scrollLeft = cur.offsetLeft - 60;
}
function bronClick(e) { const d = e.target.closest('[data-day]'), o = e.target.closest('[data-only]'); if (d) { day = +d.dataset.day; rows(); } if (o) { only = o.dataset.only; rows(); } }
async function openCode(code) { const b = A.st.list.find(x => x.code === code); if (b) return openB(b.id); try { const r = await api('admin/find?q=' + encodeURIComponent(code)); r[0] ? openB(r[0].id, r[0]) : toast(`${code}: bron topilmadi`, 'x'); } catch (e) { fail(e); } }

// Admin idorasi: Hisobot, Mijozlar va Sozlamalar.

/* ================= HISOBOT ================= */
let days = 7, rep = null;
const dm = ms => local(ms).toISOString().slice(8, 10) + '.' + local(ms).toISOString().slice(5, 7);
const short = n => n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0).replace('.', ',') + ' mln' : n >= 1e3 ? Math.round(n / 1e3) + ' ming' : String(Math.round(n));
const nice = m => { if (m <= 0) return 1; const p = 10 ** Math.floor(Math.log10(m)); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= m); };
/** Ustunli diagramma: bitta rang, ustun ustiga borilganda aniq qiymat. */
function columns(rows, { label, fmt, every = 1, unit }) {
  const max = nice(Math.max(...rows.map(r => r.v)));
  return `<div class="ch" role="group" aria-label="${label}"><div class="gy">${[max, max / 2, 0].map(v => `<span>${v ? fmt(v) : 0}</span>`).join('')}</div><div class="gp" style="--n:${rows.length}">${rows.map((r, i) => `<button type="button" class="gc" data-tip="${esc(r.tip)}" aria-label="${esc(r.tip)}"><i style="height:${(r.v / max * 100).toFixed(2)}%"></i><em>${i % every ? '' : r.x}</em></button>`).join('')}</div></div>${unit ? `<p class="sub">${unit}</p>` : ''}`;
}
async function hisobot(v) {
  v.innerHTML = `<div class="bar">${chips('days', [[7, '7 kun'], [14, '14 kun'], [30, '30 kun'], [90, '90 kun']].map(([a, b]) => [String(a), b]), String(days))}<button type="button" class="btn line" data-csv>${icon('down')}Excel uchun (CSV)</button></div><div id="rp"><p class="none">Hisoblanmoqda…</p></div>`;
  try { rep = await api(`admin/report?days=${days}&branch=${A.branch}`); } catch (e) { return fail(e); }
  const r = rep, box = $('#rp'); if (!box) return; const planned = r.visits + r.miss + r.exp, zs = Object.entries(r.zones).sort((a, b) => b[1].sum - a[1].sum), zmax = Math.max(1, ...zs.map(x => x[1].sum)), peak = r.hours.indexOf(Math.max(...r.hours));
  if (!r.visits) { box.innerHTML = `<section class="pn"><h2>Hali ma’lumot yo‘q</h2><p>Mijoz kelganda «Keldi» tugmasini bosing. Tushum, zonalar va gavjum soatlar shu yerda chiqadi.</p></section>`; return; }
  box.innerHTML = `<div class="kpi"><p><small>Tushum</small><b>${money(r.total)}<i>so‘m</i></b><small>Kuniga o‘rtacha ${money(r.total / r.days)}</small></p><p><small>To‘langan</small><b>${money(r.cash + r.card)}<i>so‘m</i></b><small>Naqd ${money(r.cash)}, karta ${money(r.card)}</small></p><p class="${r.due ? 'hot' : ''}"><small>To‘lanmagan</small><b>${money(r.due)}<i>so‘m</i></b></p><p><small>Kelgan bronlar</small><b>${r.visits}</b><small>Shundan saytdan ${r.web}</small></p><p><small>Kelmaganlar</small><b>${r.miss}</b><small>${planned ? Math.round(r.miss / planned * 100) : 0}%. Bekor qilingan ${r.no}</small></p></div>
    <section class="pn"><h2>Kunlik tushum</h2>${columns(r.day.map(d => ({ v: d.sum, x: r.days > 14 ? dm(d.t) : local(d.t).getUTCDate(), tip: `${dayText(d.t, true)}: ${money(d.sum)} so‘m, ${d.n} ta bron` })), { label: 'Kunlik tushum', fmt: short, every: r.days > 60 ? 14 : r.days > 14 ? 5 : 1 })}</section>
    <div class="two3"><section class="pn"><h2>Zonalar bo‘yicha tushum</h2><div class="hb">${zs.map(([id, z]) => `<div data-tip="${esc(zoneName(zoneBy(id)))}: ${money(z.sum)} so‘m, ${z.n} ta bron, ${money(z.hours)} o‘yin soati" tabindex="0"><span>${esc(zoneName(zoneBy(id)))}</span><b>${money(z.sum)}</b><i><u style="width:${(z.sum / zmax * 100).toFixed(1)}%"></u></i></div>`).join('')}</div></section>
    <section class="pn"><h2>Qaysi soat gavjum</h2>${columns(r.hours.map((h, i) => ({ v: h, x: i, tip: `${String(i).padStart(2, '0')}:00–${String(i + 1).padStart(2, '0')}:00: o‘rtacha ${h.toFixed(1).replace('.', ',')} ta joy` })), { label: 'Soatlar bo‘yicha band joylar', fmt: n => n % 1 ? n.toFixed(1).replace('.', ',') : n, every: 3, unit: `Bir kunda o‘rtacha band joylar. Eng gavjum soat: ${String(peak).padStart(2, '0')}:00.` })}</section></div>
    <details class="pn"><summary><h2>Jadval ko‘rinishi</h2>${icon('plus')}</summary><div class="ov"><table><thead><tr><th>Kun</th><th>Bronlar</th><th>Tushum, so‘m</th></tr></thead><tbody>${[...r.day].reverse().map(d => `<tr><td>${dayText(d.t, true)}</td><td>${d.n}</td><td>${money(d.sum)}</td></tr>`).join('')}</tbody></table></div></details>
    <p class="sub">Hisobga «Klubda» va «Yakunlangan» bronlar kiradi. Kun boshlanishi 00:00.</p>`;
}
function hisClick(e) {
  const d = e.target.closest('[data-days]'), t = e.target.closest('[data-tip]'); if (d) { days = +d.dataset.days; A.render(); } if (t) tip(t);
  if (e.target.closest('[data-csv]') && rep) {
    const rows = [['Kun', 'Bronlar', 'Tushum'], ...rep.day.map(d => [dm(d.t) + '.' + local(d.t).getUTCFullYear(), d.n, d.sum]), [], ['Zona', 'Bronlar', 'Tushum', 'O‘yin soati'], ...Object.entries(rep.zones).map(([id, z]) => [zoneName(zoneBy(id)), z.n, z.sum, z.hours])];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.join(';')).join('\r\n')], { type: 'text/csv' })); a.download = `hisobot-${days}-kun.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
}
/* bitta suzuvchi izoh */
let tp; const tip = el => { tp ||= env.out.appendChild(Object.assign(document.createElement('div'), { className: 'tip' })); if (!el) return tp.classList.remove('on'); tp.textContent = el.dataset.tip; const r = (el.querySelector('i') || el).getBoundingClientRect(); tp.classList.add('on'); tp.style.left = Math.max(8, Math.min(innerWidth - tp.offsetWidth - 8, r.left + r.width / 2 - tp.offsetWidth / 2)) + 'px'; tp.style.top = Math.max(8, r.top - tp.offsetHeight - 8) + 'px'; };
for (const ev of ['pointerover', 'focusin']) on(env.root, ev, e => { const el = e.target.closest?.('[data-tip]'); if (el) tip(el); else if (tp && ev === 'pointerover') tip(null); });
on(window, 'scroll', () => tp && tip(null), { passive: true });

/* ================= MIJOZLAR ================= */
let cq = '', ct;
async function mijozlar(v) {
  v.innerHTML = `<label class="find">${icon('search')}<input id="cq" type="search" placeholder="Ism yoki telefon" aria-label="Mijoz qidirish" value="${esc(cq)}" autocomplete="off"></label><div id="cl"></div>`;
  const load = async () => { let l; const my = cq; try { l = await api('admin/clients?q=' + encodeURIComponent(cq)); } catch (e) { return fail(e); } const box = $('#cl'); if (!box || my !== cq) return; box.innerHTML = l.length ? `<p class="sub">${l.length} ta mijoz, ko‘p pul sarflaganlar yuqorida</p><div class="cls">${l.map(c => `<div class="cl1"><span><b>${esc(c.name)}</b><small>${tel(c.phone)}</small></span><span><b>${c.visits}</b><small>marta kelgan</small></span><span class="${c.miss ? 'bad' : ''}"><b>${c.miss}</b><small>marta kelmagan</small></span><span><b>${money(c.spent)}</b><small>so‘m jami</small></span><span><b>${dayText(c.last)}</b><small>oxirgi bron</small></span><a class="round ph" href="tel:${c.phone}" aria-label="Qo‘ng‘iroq">${icon('phone')}</a></div>`).join('')}</div>` : `<p class="none">${cq ? 'Bunday mijoz topilmadi.' : 'Telefon raqamini qoldirgan mijozlar shu yerda yig‘iladi.'}</p>`; };
  $('#cq').oninput = e => { cq = e.target.value.trim(); clearTimeout(ct); ct = setTimeout(load, 220); }; load();
}

/* ================= SOZLAMALAR ================= */
const SOZ = { narx: ['tag', 'Narxlar va zallar', 'Soatlik, paket va tungi narxlar, joy raqamlari, kompyuterlar'], oyin: ['pad', 'O‘yinlar', 'Klubda bor o‘yinlarni belgilash'], elon: ['bell', 'E’lonlar', 'Turnir va aksiyalar, bosh sahifada chiqadi'], filial: ['pin', 'Filiallar', 'Telefon, manzil va mo‘ljal'], qoida: ['gear', 'Ish vaqti va qoidalar', 'Ochiq soatlar, tungi bron sharti, klubdagi qulayliklar'] };
const inp = (k, l, val, mode = 'numeric', extra = '') => `<label><span>${l}</span><input data-k="${k}" inputmode="${mode}" value="${esc(val ?? '')}" ${extra}></label>`;
function soz(v, sub) {
  sub = SOZ[sub] ? sub : 'narx'; v.innerHTML = `<div class="sz"><nav class="snav">${Object.entries(SOZ).map(([k, [i, n]]) => `<a href="${env.path('soz', k)}" data-go="soz/${k}" ${k === sub ? 'aria-current="page"' : ''}>${icon(i)}${n}</a>`).join('')}</nav><div class="sb"></div></div>`; ({ narx, oyin, elon, filial, qoida })[sub]($('.sb', v));
  const cur = $('.snav [aria-current]', v); cur.parentNode.scrollLeft = cur.offsetLeft - 40;
}
const saved = fm => { const b = $('button.main', fm); b.disabled = true; fm.oninput = () => { b.disabled = false; }; };
function narx(v) {
  v.innerHTML = `<p class="sub">Saqlagan narxingiz saytda o‘zgaradi. Avval yozilgan bronlar eski narxda qoladi. Bo‘sh qoldirilgan paket saytda ko‘rinmaydi.</p>` + A.cat.zones.map(z => `<details class="pn"><summary><h2>${esc(zoneName(z))}<small>${A.cat.branches.length > 1 ? branchName(z.branch) : ''}</small></h2><b>${money(z.hour)} so‘m</b>${icon('plus')}</summary><form data-z="${z.id}">
    ${A.cat.known ? '' : `<div class="g g2">${inp('name', 'Zal nomi', z.name, 'text', 'maxlength="40"')}</div>`}<h3>Narxlar, so‘m</h3><div class="g">${inp('hour', '1 soat', z.hour)}${z.kind === 'pc' ? [3, 5, 7].map(h => inp('p' + h, h + ' soatlik paket', z.packs[h] || '')).join('') + inp('night', 'Tungi 00:00–09:00', z.night || '') : ''}</div>
    ${z.kind === 'pc' ? `<h3>Kunduzgi chegirma</h3><div class="g">${inp('dp', '1 soat narxi', z.day?.price || '')}${inp('df', 'Soat nechadan', z.day?.from ?? 10)}${inp('dt', 'Soat nechagacha', z.day?.to ?? 16)}</div><h3>Kompyuterlar</h3><div class="g">${inp('gpu', 'Videokarta', z.gpu, 'text')}${inp('cpu', 'Protsessor', z.cpu, 'text')}${inp('mon', 'Monitor', z.mon, 'text')}${inp('hz', 'Hz', z.hz || '')}</div><h3>Joy raqamlari</h3><div class="g">${inp('from', 'Birinchi raqam', z.from)}${inp('seats', 'Nechta joy', z.seats)}</div>` : z.kind === 'ps' ? `<h3>Konsollar</h3><div class="g">${inp('seats', 'Nechta konsol', z.seats)}</div>` : ''}
    <div class="row"><button class="btn main">Saqlash</button><button type="button" class="btn line bad" data-del="${z.id}">${icon('x')}Zalni o‘chirish</button></div></form></details>`).join('') + newHall();
  hallAdd(v);
  $$('form[data-z]', v).forEach(fm => { saved(fm); fm.onsubmit = async e => {
    e.preventDefault(); const z = zoneBy(fm.dataset.z), pc = z.kind === 'pc', g = k => $(`[data-k=${k}]`, fm)?.value.trim() ?? '', n = k => { const s = g(k).replace(/[\s.,]/g, ''); return s === '' ? 0 : /^\d+$/.test(s) ? +s : -1; }, pk = { ...z.packs }; if (pc) [3, 5, 7].forEach(h => pk[h] = n('p' + h));
    try { Object.assign(z, await saveZone(z, { name: g('name') || z.name, hour: n('hour'), night: n('night'), packs: pk, day: pc && n('dp') ? { price: n('dp'), from: n('df'), to: n('dt') } : null, cpu: pc ? g('cpu') : z.cpu, gpu: pc ? g('gpu') : z.gpu, mon: pc ? g('mon') : z.mon, hz: pc ? n('hz') : z.hz, from: pc ? n('from') : z.from, seats: z.kind === 'kino' ? z.seats : n('seats') })); toast(`${zoneName(z)}: saqlandi`); $('summary>b', fm.parentNode).textContent = money(z.hour) + ' so‘m'; saved(fm); } catch (x) { fail(x); }
  }; });
}
function oyin(v) {
  v.innerHTML = `<p class="sub">Klubda bor o‘yinlarni yoqing. O‘chirilgani saytda ko‘rinmaydi.</p><div class="posters">${GAMES.map(g => `<button type="button" class="poster" role="switch" aria-checked="${A.cat.games.includes(g.id)}" data-g="${g.id}">${tile(g)}<span><b>${g.name}</b><small></small></span></button>`).join('')}</div>`;
  const mark = () => $$('[data-g]', v).forEach(b => { const on = A.cat.games.includes(b.dataset.g); b.setAttribute('aria-checked', on); $('small', b).textContent = on ? 'Saytda ko‘rinadi' : 'Yashirilgan'; }); mark();
  $('.posters', v).onclick = async e => { const id = e.target.closest('[data-g]')?.dataset.g; if (!id) return; const games = A.cat.games.includes(id) ? A.cat.games.filter(x => x !== id) : [...A.cat.games, id]; buzz(6); try { await save({ games }); mark(); } catch (x) { fail(x); } };
}
function elon(v) {
  const row = n => `<div class="pn nw"><div class="g g2">${inp('tu', 'Sarlavha, o‘zbekcha', n.title?.uz, 'text', 'maxlength="80"')}${inp('tr', 'Sarlavha, ruscha', n.title?.ru, 'text', 'maxlength="80"')}${inp('w', 'Qachon', n.when, 'text', 'maxlength="40" placeholder="5-yanvar, 18:00"')}</div><div class="g g2"><label><span>Matn, o‘zbekcha</span><textarea data-k="xu" maxlength="300">${esc(n.text?.uz)}</textarea></label><label><span>Matn, ruscha</span><textarea data-k="xr" maxlength="300">${esc(n.text?.ru)}</textarea></label></div><button type="button" class="btn line bad" data-del>${icon('x')}O‘chirish</button></div>`;
  v.innerHTML = `<p class="sub">Bosh sahifada chiqadi. Ruschasini bo‘sh qoldirsangiz, o‘zbekchasi ko‘rinadi.</p><div class="zl" id="nl">${A.cat.news.map(row).join('') || row({})}</div><div class="bar"><button type="button" class="btn line" data-add>${icon('plus')}Yana qo‘shish</button><button type="button" class="btn main" data-save>Saqlash</button></div>`;
  v.onclick = async e => { const b = e.target.closest('button'); if (!b) return; if ('del' in b.dataset) b.closest('.nw').remove(); if ('add' in b.dataset) $('#nl', v).insertAdjacentHTML('beforeend', row({}));
    if ('save' in b.dataset) try { await save({ news: $$('.nw', v).map(n => { const g = k => $(`[data-k=${k}]`, n).value; return { title: { uz: g('tu'), ru: g('tr') }, text: { uz: g('xu'), ru: g('xr') }, when: g('w') }; }).filter(n => n.title.uz.trim()) }); toast('E’lonlar saqlandi'); elon(v); } catch (x) { fail(x); } };
}
function filial(v) {
  v.innerHTML = A.cat.branches.map(b => `<form class="pn" data-b="${b.id}"><h2>${esc(b.name.uz)}</h2><div class="g g2">${A.cat.branches.length > 1 ? inp('nm', 'Filial nomi', b.name.uz, 'text', 'maxlength="40"') : ''}${inp('phone', 'Telefon', tel(b.phone || ''), 'tel')}</div><div class="g g2">${inp('au', 'Manzil, o‘zbekcha', b.address.uz, 'text')}${inp('ar', 'Manzil, ruscha', b.address.ru, 'text')}${inp('hu', 'Mo‘ljal, o‘zbekcha', b.hint.uz, 'text')}${inp('hr', 'Mo‘ljal, ruscha', b.hint.ru, 'text')}${inp('map', 'Xarita havolasi, ixtiyoriy', b.map, 'url')}</div><div class="row"><button class="btn main">Saqlash</button>${A.cat.branches.length > 1 ? `<button type="button" class="btn line bad" data-bdel="${b.id}">${icon('x')}Filialni o‘chirish</button>` : ''}</div></form>`).join('') + newBranch();
  branchAdd(v); $$('form[data-b]', v).forEach(fm => { saved(fm); const p = $('[data-k=phone]', fm); p.addEventListener('input', () => { p.value = phoneMask(p.value); }); fm.onsubmit = async e => { e.preventDefault(); const g = k => $(`[data-k=${k}]`, fm)?.value ?? ''; try { await saveBranch(fm.dataset.b, { name: g('nm'), phone: p.value, address: { uz: g('au'), ru: g('ar') }, hint: { uz: g('hu'), ru: g('hr') }, map: g('map') }); toast('Saqlandi'); saved(fm); } catch (x) { fail(x); } }; });
}
const MORE = { cup: 'Bar', mic: 'Striming xonasi', dice: 'Stol o‘yinlari', cake: 'Tug‘ilgan kun', keyboard: 'O‘z qurilmasi bilan kelish', hanger: 'Garderob' };
const sw = (id, on, b, s = '') => `<label class="sw"><span><b>${b}</b>${s ? `<small>${s}</small>` : ''}</span><input type="checkbox" role="switch" ${id} ${on ? 'checked' : ''}><i></i></label>`;
const clock = h => `${String(Math.floor(h) % 24).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
function qoida(v) {
  const o = A.cat.open;
  v.innerHTML = `<form class="pn" id="r-open"><h2>Ish vaqti</h2>${sw('id="r-24"', !o, 'Kecha-yu kunduz ochiq')}<div class="g g2" id="r-h" ${o ? '' : 'hidden'}><label><span>Ochiladi</span><input type="time" step="1800" id="r-a" value="${clock(o?.from ?? 10)}"></label><label><span>Yopiladi</span><input type="time" step="1800" id="r-b" value="${clock(o?.to ?? 26)}"></label></div><p class="sub">Yopiq paytga saytda bron qilib bo‘lmaydi.</p><button class="btn main">Saqlash</button></form>
    <section class="pn">${sw('id="r-ad"', A.cat.rules?.adult, 'Tungi bronda yoshni so‘rash', '22:00–06:00 oralig‘iga tushadigan bronda mijoz «18 yoshdaman yoki ota-onam bilan kelaman» deb tasdiqlaydi.')}</section>
    <section class="pn" id="r-more"><h2>Klubda yana nimalar bor</h2><p>Belgilanganlari bosh sahifada chiqadi.</p>${Object.entries(MORE).map(([k, n]) => sw(`data-m="${k}"`, A.cat.more.includes(k), n)).join('')}</section>`;
  const half = x => { const [h, m] = x.split(':').map(Number); return h + (m >= 30 ? .5 : 0); }, keep = async (part, el) => { try { await save(part); toast('Saqlandi'); } catch (x) { fail(x); if (el) el.checked = !el.checked; } };
  $('#r-24', v).onchange = e => { $('#r-h', v).hidden = e.target.checked; };
  $('#r-open', v).onsubmit = e => { e.preventDefault(); const from = half($('#r-a', v).value), to = half($('#r-b', v).value); keep({ open: $('#r-24', v).checked || from === to ? undefined : { from, to: to <= from ? to + 24 : to } }); };
  $('#r-ad', v).onchange = e => keep({ rules: { adult: e.target.checked } }, e.target);
  $('#r-more', v).onchange = e => { const k = e.target.dataset.m; keep({ more: Object.keys(MORE).filter(x => x === k ? e.target.checked : A.cat.more.includes(x)) }, e.target); };
}

/* ================= SAQLASH ================= */
const stop = (code) => { throw new ApiError(code); };
/** Klub ma'lumoti sayt ichida turadi: shu yerda o'zgaradi va saytga chiqadi. */
async function save(part) { const next = { ...A.cat, ...part }; await env.save(next); A.cat = next; }
/** Joyda faol bron bo'lsa, u joy olib tashlanmaydi. */
const inUse = (z, keep) => A.st?.busy.some(b => b.branch === z.branch && b.booking && b.seat >= z.from && b.seat < z.from + z.seats && !keep(b.seat)) || A.st?.list.some(b => b.zone === z.id && ['new', 'ok', 'in'].includes(b.status) && b.end > now() && b.seats.some(s => !keep(s)));
async function saveZone(z, n) {
  const last = n.from + n.seats - 1;
  if ([n.hour, n.night, n.hz, n.from, n.seats, ...Object.values(n.packs), ...(n.day ? [n.day.price, n.day.from, n.day.to] : [])].some(x => x < 0) || !n.hour || n.from < 1 || n.seats < 1 || n.seats > 300 || last > 9999 || (n.day && (n.day.from >= n.day.to || n.day.to > 24))) stop('number');
  if (A.cat.zones.some(o => o.id !== z.id && o.branch === z.branch && n.from < o.from + o.seats && last >= o.from)) stop('overlap');
  if (inUse(z, s => s >= n.from && s <= last)) stop('used');
  const next = { ...z, ...n, packs: Object.fromEntries(Object.entries(n.packs).filter(([, p]) => p > 0)), island: z.kind === 'pc' ? (z.island > 1 ? z.island : 5) : Math.min(n.seats, 3) }; if (next.name !== z.name) delete next.title;
  await save({ zones: A.cat.zones.map(o => o.id === z.id ? next : o) }); return next;
}
const newHall = () => `<form class="pn" id="nz"><h2>Yangi zal qo‘shish</h2><div class="g g2">${inp('n', 'Zal nomi', '', 'text', 'maxlength="40" placeholder="VIP zal"')}</div><div class="g">${inp('p', '1 soat narxi, so‘m', '')}${inp('s', 'Nechta joy', '')}</div>${chips('kind', [['pc', 'Kompyuterlar'], ['ps', 'PlayStation'], ['kino', 'Kinozal']], 'pc')}${A.cat.branches.length > 1 ? chips('at', A.cat.branches.map(b => [b.id, b.name.uz]), A.cat.branches[0].id) : ''}<button class="btn main">Qo‘shish</button></form>`;
const pickOne = (box, name) => $(`[data-${name}][aria-checked=true]`, box)?.dataset[name];
function hallAdd(v) {
  const fm = $('#nz', v);
  fm.onclick = e => { for (const k of ['kind', 'at']) { const b = e.target.closest(`[data-${k}]`); if (b) $$(`[data-${k}]`, fm).forEach(x => x.setAttribute('aria-checked', x === b)); } $('[data-k=s]', fm).closest('label').hidden = pickOne(fm, 'kind') === 'kino'; };
  fm.onsubmit = async e => {
    e.preventDefault(); const g = k => $(`[data-k=${k}]`, fm).value.trim(), num = k => /^\d+$/.test(g(k).replace(/[\s.,]/g, '')) ? +g(k).replace(/[\s.,]/g, '') : 0, kind = pickOne(fm, 'kind'), branch = pickOne(fm, 'at') || A.cat.branches[0].id, seats = kind === 'kino' ? 1 : num('s');
    try { if (!g('n')) stop('hall'); if (!num('p') || seats < 1 || seats > 300) stop('number'); const from = Math.max(0, ...A.cat.zones.filter(z => z.branch === branch).map(z => z.from + z.seats - 1)) + 1; await save({ zones: [...A.cat.zones, { id: env.id('zal'), branch, name: g('n'), kind, unit: kind === 'pc' ? 'seat' : 'room', from, seats, island: kind === 'pc' ? (seats > 12 ? 10 : 5) : Math.min(seats, 3), hour: num('p'), day: null, packs: {}, night: 0, cpu: '', gpu: '', mon: '', hz: 0 }] }); toast(`${g('n')}: qo‘shildi`); narx(v); } catch (x) { fail(x); }
  };
  $$('[data-del]', v).forEach(b => { b.onclick = () => { const z = zoneBy(b.dataset.del); ask(`${esc(zoneName(z))} o‘chirilsinmi?`, 'Zal saytdan olinadi. Avvalgi bronlar hisobotda qoladi.', async () => { if (A.cat.zones.length < 2) stop('last'); if (inUse(z, () => false)) stop('used'); await save({ zones: A.cat.zones.filter(o => o.id !== z.id) }); toast('Zal o‘chirildi'); narx(v); }); }; });
}
function ask(title, text, yes) {
  const s = sheet(`<h2>${title}</h2><p>${text}</p><div class="col"><button class="btn red wide" data-y>Ha, o‘chirilsin</button><button class="btn line wide" data-n>Yo‘q, qolsin</button></div>`, { label: 'Tasdiqlash' });
  $('[data-n]', s.el).onclick = s.close; $('[data-y]', s.el).onclick = async () => { await s.close(); try { await yes(); } catch (x) { fail(x); } };
}
const phoneOk = p => { const d = p.replace(/\D/g, ''); return !d || d === '998' ? '' : /^998\d{9}$/.test(d) ? `+${d}` : stop('phone'); };
const both = x => ({ uz: x.uz.trim(), ru: x.ru.trim() || x.uz.trim() });
async function saveBranch(id, n) { const phone = phoneOk(n.phone), map = n.map.trim(); await save({ branches: A.cat.branches.map(b => b.id === id ? { ...b, ...(n.name.trim() && n.name.trim() !== b.name.uz ? { name: { uz: n.name.trim(), ru: n.name.trim() } } : {}), phone, address: both(n.address), hint: both(n.hint), map: /^https:\/\//.test(map) ? map : '' } : b) }); }
const newBranch = () => `<form class="pn" id="nb"><h2>Yangi filial qo‘shish</h2><div class="g g2">${inp('n', 'Filial nomi', '', 'text', 'maxlength="40" placeholder="Chilonzor"')}${inp('ph', 'Telefon', '', 'tel', 'placeholder="+998"')}${inp('a', 'Manzil', '', 'text')}</div><button class="btn main">Qo‘shish</button><p class="sub">Keyin «Narxlar va zallar»da shu filial uchun zal qo‘shasiz.</p></form>`;
function branchAdd(v) {
  const fm = $('#nb', v), p = $('[data-k=ph]', fm); p.oninput = () => { p.value = phoneMask(p.value); };
  fm.onsubmit = async e => { e.preventDefault(); const g = k => $(`[data-k=${k}]`, fm).value.trim(), same = x => ({ uz: x, ru: x }); try { if (!g('n')) stop('branch'); await save({ branches: [...A.cat.branches, { id: env.id('fil'), name: same(g('n')), address: same(g('a')), hint: same(''), phone: phoneOk(p.value), map: '' }] }); toast('Filial qo‘shildi'); filial(v); } catch (x) { fail(x); } };
  $$('[data-bdel]', v).forEach(b => { b.onclick = () => ask('Filial o‘chirilsinmi?', 'Shu filialning zallari ham saytdan olinadi.', async () => { const id = b.dataset.bdel, zs = A.cat.zones.filter(z => z.branch === id); if (zs.some(z => inUse(z, () => false))) stop('used'); if (zs.length === A.cat.zones.length) stop('last'); await save({ branches: A.cat.branches.filter(x => x.id !== id), zones: A.cat.zones.filter(z => z.branch !== id) }); toast('Filial o‘chirildi'); filial(v); }); });
}

// Admin: kirish, menyu, jonli yangilanish va ovoz.

const NAV = { bugun: ['clock', 'Bugun'], zal: ['seat', 'Zal'], bronlar: ['list', 'Bronlar'], mijozlar: ['users', 'Mijozlar'], hisobot: ['chart', 'Hisobot'], soz: ['gear', 'Sozlamalar'] }, BAR = { bugun: 'Bugun', zal: 'Zal', bronlar: 'Bronlar', hisobot: 'Hisobot', yana: 'Yana' };
const VIEW = { bugun, zal, bronlar, mijozlar, hisobot, soz, yana, sayt }, LIVE = ['bugun', 'zal', 'bronlar'];
let timer, sig = '', lastId = null, callN = 0, lost = 0, mark = null, wanted = '';

/* ---------- ovoz ---------- */
let ac, loud = env.loud();
on(window, 'pointerdown', () => { const C = window.AudioContext || window.webkitAudioContext; if (C) { ac ||= new C(); ac.resume?.(); } }, { passive: true });
function beep(notes) { if (!ac || !loud) return; notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .17; o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.3, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .17); }); }
const sound = () => { loud = !loud; env.setLoud(loud); $$('[data-sound]').forEach(b => { b.innerHTML = icon(loud ? 'sound' : 'mute') + (loud ? 'Ovoz yoqilgan' : 'Ovoz o‘chirilgan'); }); if (loud) beep([660, 880]); };

A.login = () => { clearInterval(timer); env.denied(); };

/* ---------- qobiq ---------- */
async function start() {
  shell(); show(first); try { await A.pull(); } catch (e) { fail(e); if (e.code === 'login') return; } if (env.gone()) return;
  paint(); clearInterval(timer); timer = setInterval(() => { if (!document.hidden || ++nap % 4 === 0) tick(); }, 10000); if (wanted) { openCode(wanted); wanted = ''; }
}
function shell() {
  $('[data-k=side]').innerHTML = `<aside class="side">${env.mark()}<nav aria-label="Bo‘limlar">${Object.entries({ ...NAV, sayt: ['pc', 'Sayt va hisob'] }).map(([k, [i, n]]) => `<a href="${env.path(k)}" data-go="${k}" data-nav="${k}">${icon(i)}${n}<em></em></a>`).join('')}</nav><button type="button" data-sound>${icon(loud ? 'sound' : 'mute')}${loud ? 'Ovoz yoqilgan' : 'Ovoz o‘chirilgan'}</button><a href="${env.url}" target="_blank">${icon('home')}Saytni ochish</a></aside>`;
  $('[data-k=main]').innerHTML = `<div class="mn"><header class="ahd"><h1 id="a-h"></h1><div id="a-br" ${A.cat.branches.length < 2 ? 'data-one' : ''}>${chips('br', [['', 'Hammasi'], ...A.cat.branches.map(b => [b.id, b.name.uz])], A.branch)}</div><button type="button" class="btn main" id="a-new" aria-label="Yangi bron">${icon('plus')}<span>Yangi bron</span></button></header><p class="lost" role="status" hidden></p><div class="calls" aria-live="assertive"></div><div id="v"></div></div>`;
  $('[data-k=bar]').innerHTML = `<nav class="tabs glass abar" aria-label="Bo‘limlar"><i class="blob" aria-hidden="true"></i>${Object.entries(BAR).map(([k, n]) => `<a href="${env.path(k)}" draggable="false" data-go="${k}" data-nav="${k}">${icon(NAV[k]?.[0] || 'dots')}<span>${n}</span><em></em></a>`).join('')}</nav>`;
  mark = tabbar($('.abar'), h => env.push(h)); lens($('.abar'));
  $('#a-new').onclick = () => openNew(); $('[data-sound]').onclick = sound;
  $('#a-br').onclick = e => { const b = e.target.closest('[data-br]'); if (!b) return; A.branch = b.dataset.br; store.set('br', A.branch); $$('[data-br]').forEach(x => x.setAttribute('aria-checked', x === b)); A.render(); };
  $('.calls').onclick = async e => { const d = e.target.closest('[data-c]'), o = e.target.closest('[data-cb]'); if (o) openB(+o.dataset.cb); if (d) act('calls/' + d.dataset.c, {}, { ok: 'Chaqiruv yopildi' }); };
  $('#v').onclick = async e => { if (await onAct(e)) return; if (A.view === 'zal') zalClick(e); if (A.view === 'bronlar') bronClick(e); if (A.view === 'hisobot') hisClick(e); if (e.target.closest('[data-sound]')) sound(); };
}
async function tick() {
  try { const ch = await A.pull(); if (lost) { lost = 0; $('.lost').hidden = true; } if (ch && LIVE.includes(A.view) && !$('dialog')) paint(true); else frame(); }
  catch (e) { if (e.code === 'login') return A.login(); lost ||= Date.now(); const p = $('.lost'); if (p) { p.hidden = false; p.textContent = `Server bilan aloqa yo‘q. Ekrandagi ma’lumot ${hm(lost)} holatida.`; } }
}
A.pull = async () => {
  const n = await api('admin/state'), first = lastId === null;
  if (!first && n.last > lastId) { beep([660, 880]); const b = n.list.find(x => x.id === n.last); if (b) toast(`Yangi bron: ${zoneName(zoneBy(b.zone))}, ${seatsOf(b)}`, 'seat'); }
  if (n.calls.length > callN && !first) beep([990, 740, 990]); lastId = n.last; callN = n.calls.length; A.st = n;
  const s = JSON.stringify([n.list, n.calls, n.busy, Math.floor(n.now / 60e3)]), ch = s !== sig; sig = s; return ch;
};
/* ---------- sahifalar ---------- */
function show([v, sub = '']) {
  A.view = v; A.sub = sub; $$('dialog.sheet').forEach(d => { d.close(); d.remove(); }); document.documentElement.classList.remove('kl-lock'); if (!v) return frame(); if (A.st || v === 'soz' || v === 'sayt') paint(); else { $('#v').innerHTML = ''; $('#a-h').textContent = NAV[v]?.[1] || ''; }
  $$('[data-k=side] [data-nav]').forEach(x => x.toggleAttribute('aria-current', x.dataset.nav === v));
}
function frame() {
  const place_ = BAR[A.view] ? env.path(A.view) : env.path('yana'); mark(place_); if (!A.st) return;
  const n = A.st.list.filter(b => b.status === 'new').length, calls = A.st.calls;
  $$('[data-nav=bugun] em').forEach(e => { e.textContent = n || ''; }); env.count(n + calls.length);
  $('.calls').innerHTML = calls.map(c => { const b = byId(c.booking); if (!b) return ''; const m = Math.max(0, Math.round((now() - c.created) / 60e3)); return `<div>${icon(CALL[c.kind]?.[0])}<p><b>${esc(seatsOf(b))}: ${CALL[c.kind]?.[1] || esc(c.kind)}</b>${esc(place(b))}. ${esc(b.name)}, ${m ? m + ' daqiqa oldin' : 'hozir'}</p><button type="button" class="btn dl" data-cb="${b.id}">Bron</button><button type="button" class="btn dark" data-c="${c.id}">Bajarildi</button></div>`; }).join('');
}
function paint(live) {
  const v = $('#v'), a = document.activeElement; frame(); if (!VIEW[A.view]) return; if (live && A.view === 'bronlar') return a?.id === 'q' ? null : rows(); if (!live) { v.className = 'w-' + A.view; v.innerHTML = ''; }
  $('#a-h').textContent = A.view === 'yana' ? 'Yana' : A.view === 'sayt' ? 'Sayt va hisob' : NAV[A.view][1]; $('#a-br').hidden = ['soz', 'yana', 'sayt', 'mijozlar'].includes(A.view); $$('[data-k=side] [data-nav]').forEach(x => x.toggleAttribute('aria-current', x.dataset.nav === A.view)); VIEW[A.view](v, A.sub);
}
A.render = () => { if ($('#v') && A.st) { if (A.view === 'bronlar' && $('#b-l')) { frame(); rows(); } else if (A.view === 'soz') frame(); else paint(LIVE.includes(A.view)); } };
function yana(v) {
  v.innerHTML = `<div class="yn"><a href="${env.path('mijozlar')}" data-go="mijozlar">${icon('users')}<span><b>Mijozlar</b><small>Kim necha marta kelgan, kim kelmagan</small></span></a>${Object.entries(SOZ).map(([k, [i, n, d]]) => `<a href="${env.path('soz', k)}" data-go="soz/${k}">${icon(i)}<span><b>${n}</b><small>${d}</small></span></a>`).join('')}</div>${own()}<div class="yn"><button type="button" data-sound>${icon(loud ? 'sound' : 'mute')}${loud ? 'Ovoz yoqilgan' : 'Ovoz o‘chirilgan'}</button><a href="${env.url}" target="_blank">${icon('home')}Saytni ochish</a></div>`;
}
/** Sayt Studio'ning o'z bo'limlari: sayt ko'rinishi, manzil, tarif, hisob. */
const own = () => `<div class="yn">${env.pages.map(([h, i, n, d]) => `<a href="${h}" data-href>${icon(i)}<span><b>${n}</b><small>${d}</small></span></a>`).join('')}</div>`;
function sayt(v) { v.innerHTML = own(); }
on(document, 'visibilitychange', () => { if (!document.hidden && A.st) tick(); });
on(env.root, 'click', e => { const a = e.target.closest('a[data-go],a[data-href]'); if (!a || e.metaKey || e.ctrlKey || a.target) return; if (e.defaultPrevented) return; e.preventDefault(); env.push(a.getAttribute('href')); }, { capture: false });
let nap = 0, first = env.view();
env.off(() => clearInterval(timer));
start();
return {
  show(at) { first = at; if (mark) show(at); },
  open(code) { if (A.st) openCode(code); else wanted = code; },
  again() { A.cat = env.cat(); if (!A.cat.branches.some(b => b.id === A.branch)) A.branch = ''; if (mark && A.st && A.view && !['soz', 'sayt', 'yana'].includes(A.view)) A.render(); },
};
}
