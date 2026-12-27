/* eslint-disable */
// @ts-nocheck
// Home Beka saytining o‘z mantig‘i: uy kesimidagi bosh sahifa, katalog, qidiruv, mahsulot, savat, buyurtma, profil va shisha tab panel.
// Farqi: hamma narsa o‘z qutisida yashaydi, mahsulot, narx va shartlar egasining panelidan keladi (env), buyurtma panelga yuboriladi.
import { LOGO, LOGO_W, LOGO_H, SLOGAN, PETALS } from './art.js';

export function mountHome(env) {
  const root = env.root, B = root.querySelector('.hb-in'), live = env.live;
  const $ = (s, el = root) => el.querySelector(s), $$ = (s, el = root) => [...el.querySelectorAll(s)];
  const on = (n, name, fn, o) => { n.addEventListener(name, fn, o); env.off(() => n.removeEventListener(name, fn, o)); };
  const timers = new Set(), later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; }; env.off(() => timers.forEach(clearTimeout));

  /* ================= Yordamchilar (lib.js) ================= */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  class Safe { constructor(s) { this.s = s; } toString() { return this.s; } }
  const raw = (s) => new Safe(s);
  const put = (v) => (v === null || v === undefined || v === false || v === true ? '' : Array.isArray(v) ? v.map(put).join('') : v instanceof Safe ? v.s : String(v).replace(/[&<>"']/g, (c) => ESC[c]));
  const html = (st, ...v) => new Safe(st.reduce((o, s, i) => o + put(v[i - 1]) + s));
  const som = env.pul;
  const digits = (s) => String(s ?? '').replace(/\D/g, '');
  const phoneView = (p) => digits(p).replace(/^(998)(\d{2})(\d{3})(\d{2})(\d{2})$/, '+$1 $2 $3 $4 $5');
  const plural = (n, w) => `${n} ta ${w}`;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const when = (iso) => { const d = new Date(iso), t = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; return new Date().toDateString() === d.toDateString() ? `Bugun, ${t}` : `${d.getDate()}-${MONTHS[d.getMonth()]}, ${t}`; };
  const phoneMask = (v) => { let d = digits(v); if (d.startsWith('998')) d = d.slice(3); d = d.slice(0, 9); return ['+998', d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' '); };
  const I = {
    home: '<path d="M2.8 11.6 9.4 4.3a1.6 1.6 0 0 1 2.1-.2l9.7 7.1"/><path d="M5.2 10.4v7.4a2.2 2.2 0 0 0 2.2 2.2h9.2a2.2 2.2 0 0 0 2.2-2.2V10"/><path d="M10 20v-4.4a2 2 0 0 1 4 0V20"/>',
    grid: '<rect x="3.8" y="3.8" width="7" height="7" rx="2.2"/><rect x="13.2" y="3.8" width="7" height="7" rx="2.2"/><rect x="3.8" y="13.2" width="7" height="7" rx="2.2"/><rect x="13.2" y="13.2" width="7" height="7" rx="2.2"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.6"/><path d="m15.8 15.8 4.4 4.4"/>',
    cart: '<path d="M4 8.6h16l-1.3 9a2.6 2.6 0 0 1-2.6 2.2H7.9a2.6 2.6 0 0 1-2.6-2.2z"/><path d="M8.4 11.6V8a3.6 3.6 0 0 1 7.2 0v3.6"/>',
    user: '<circle cx="12" cy="8.2" r="4"/><path d="M4.4 20.2c.7-3.7 3.7-5.6 7.6-5.6s6.9 1.9 7.6 5.6"/>',
    heart: '<path d="M12 20S3.6 15.2 3.6 9.1A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.4 2.6C20.4 15.2 12 20 12 20z"/>',
    back: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>', next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', check: '<path d="m5 12.5 4.7 4.7L19 7.5"/>',
    share: '<path d="M12 15V3.8M8 7.4l4-3.8 4 3.8"/><path d="M7.5 11H6.2A2.2 2.2 0 0 0 4 13.2v4.6A2.2 2.2 0 0 0 6.2 20h11.6a2.2 2.2 0 0 0 2.2-2.2v-4.6a2.2 2.2 0 0 0-2.2-2.2h-1.3"/>',
    phone: '<path d="M8.3 4H5.8A1.8 1.8 0 0 0 4 5.9C4.5 13.6 10.4 19.5 18.1 20a1.8 1.8 0 0 0 1.9-1.8v-2.5l-4.2-1.7-1.8 2c-2.5-1.1-4.9-3.5-6-6l2-1.8z"/>',
    tg: '<path d="M20.5 4.2 3.6 10.9c-.8.3-.8 1.4.1 1.6l4.4 1.3 1.7 5c.3.8 1.2 1 1.8.4l2.4-2.3 4.2 3.1c.6.5 1.5.1 1.7-.6l2.6-13.8c.2-1-.9-1.8-2-1.4z"/><path d="m8.2 13.8 8.6-5.9-6.6 7.3"/>',
    insta: '<rect x="4" y="4" width="16" height="16" rx="4.8"/><circle cx="12" cy="12" r="3.7"/><path d="M16.7 7.3h.01"/>',
    pin: '<path d="M12 20.8s6.8-5.9 6.8-11.1a6.8 6.8 0 0 0-13.6 0c0 5.2 6.8 11.1 6.8 11.1z"/><circle cx="12" cy="9.8" r="2.4"/>', clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3 2"/>',
    truck: '<path d="M3 6.8h10.8v9.7H3z"/><path d="M13.8 10h3.7l3.5 3.5v3h-7.2z"/><circle cx="7.3" cy="17.5" r="1.9"/><circle cx="16.9" cy="17.5" r="1.9"/>', trash: '<path d="M4.8 7h14.4M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7M6.7 7l.8 11.3A1.8 1.8 0 0 0 9.3 20h5.4a1.8 1.8 0 0 0 1.8-1.7L17.3 7"/>',
    sort: '<path d="M7.5 5v14m0 0-3.3-3.3M7.5 19l3.3-3.3M16.5 19V5m0 0-3.3 3.3M16.5 5l3.3 3.3"/>', app: '<rect x="6.5" y="2.8" width="11" height="18.4" rx="3"/><path d="M12 7.5v6M9.5 11l2.5 2.5 2.5-2.5"/>', drop: '<path d="M12 3.5s6 6.2 6 10.7a6 6 0 0 1-12 0C6 9.7 12 3.5 12 3.5z"/>', box: '<path d="m4 7.6 8-4 8 4v8.8l-8 4-8-4z"/><path d="m4 7.6 8 4 8-4M12 11.6v8.8"/>',
    image: '<rect x="3.8" y="4.8" width="16.4" height="14.4" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4.5 17 4.7-4.2 3 2.6 3.3-3.4 4.5 4.5"/>',
  };
  const icon = (n, cls = '') => raw(`<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`);
  const D = env.dokon();
  // Home Beka o‘z logotipi bilan; egasining sayti o‘z belgisi yoki nomi bilan.
  const logo = (cls = '') => env.known ? raw(`<svg class="logo ${cls}" viewBox="0 0 ${LOGO_W} ${LOGO_H}" role="img" aria-label="${put(D.nom)}"><path fill="currentColor" fill-rule="evenodd" d="${LOGO}"/></svg>`) : D.belgi ? html`<img class="logo pic ${cls}" src="${D.belgi}" alt="${D.nom}">` : html`<span class="logo word ${cls}">${D.nom}</span>`;
  const slogan = () => env.known ? raw(`<svg class="slogan" viewBox="0 0 670 125" role="img" aria-label="messenger of goodness"><path fill="currentColor" fill-rule="evenodd" d="${SLOGAN}"/></svg>`) : '';
  const say = (id, text) => html`<span data-say="${id}">${env.matn(id, text)}</span>`;

  const toast = (msg, act) => {
    const box = $('.toasts'), t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html`<span>${msg}</span>${act?.href ? html`<a href="${act.href}">${act.label}</a>` : act ? html`<button type="button">${act.label}</button>` : ''}`;
    $('button', t)?.addEventListener('click', () => { act.run(); t.remove(); }); while (box.children.length > 1) box.firstChild.remove(); box.append(t);
    later(() => { t.classList.add('out'); later(() => t.remove(), 260); }, act ? 5000 : 3200);
  };
  let sheets = 0;
  /* Pastdan chiqadigan varaq. Tashqarisini bosish, Esc yoki pastga tortish yopadi */
  function sheet({ title, body, foot, onOpen, cls = '' }) {
    const d = document.createElement('dialog'), tid = `hb-sheet-${env.no}-${++sheets}`; d.className = `sheet ${cls}`; d.setAttribute('aria-labelledby', tid);
    d.innerHTML = html`<div class="sheet-h"><h2 id="${tid}">${title}</h2><button class="ib" type="button" data-close aria-label="Yopish">${icon('x')}</button></div><div class="sheet-b">${body}</div>${foot ? html`<div class="sheet-f">${foot}</div>` : ''}`;
    const close = (v) => new Promise((r) => { d.classList.add('closing'); later(() => { d.close(); d.remove(); r(v); }, reduced() ? 0 : 210); });
    d.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) close(); });
    let y0 = null; const h = $('.sheet-h', d); h.style.touchAction = 'none';
    h.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; y0 = e.clientY; h.setPointerCapture(e.pointerId); }); h.addEventListener('pointermove', (e) => { if (y0 !== null) d.style.translate = `0 ${Math.max(0, e.clientY - y0)}px`; });
    const up = (e) => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; if (dy > 90) close(); else { d.animate([{ translate: `0 ${Math.max(0, dy)}px` }, { translate: '0 0' }], { duration: 250, easing: 'cubic-bezier(.2,.8,.2,1)' }); d.style.translate = ''; } }; h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
    B.append(d); d.showModal(); env.off(() => d.remove()); onOpen?.(d, close); return close;
  }
  /* Saqlash: sayt o‘z kalitida, namuna esa faqat xotirada */
  const disk = { get(k, d) { try { return JSON.parse(env.box.getItem(env.key + k)) ?? d; } catch { return d; } }, set(k, v) { try { env.box.setItem(env.key + k, JSON.stringify(v)); } catch {} } };

  /* ================= Liquid Glass (glass.js) ================= */
  const canRefract = !!window.chrome && CSS.supports('backdrop-filter', 'url(#a)');
  let lensSvg = null, lensN = 0;
  const PAD = 44;
  function lensMap(w, h, r, bezel) {
    const W = w + PAD * 2, H = h + PAD * 2, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), im = g.createImageData(W, H), d = im.data; d.fill(128); for (let i = 3; i < d.length; i += 4) d[i] = 255;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const qx = Math.abs(x + .5 - w / 2) - (w / 2 - r), qy = Math.abs(y + .5 - h / 2) - (h / 2 - r), ax = Math.max(qx, 0), ay = Math.max(qy, 0), len = Math.hypot(ax, ay);
      const dist = r - (len + Math.min(Math.max(qx, qy), 0));
      let nx = 0, ny = 0; if (len > 0) { nx = ax / len; ny = ay / len; } else if (qx > qy) nx = 1; else ny = 1;
      const t = Math.max(0, 1 - dist / bezel), k = 1 - Math.sqrt(1 - Math.min(1, t) ** 2.2), i = ((y + PAD) * W + x + PAD) * 4; if (dist < 0) continue;
      d[i] = 128 - nx * Math.sign(x - w / 2) * k * 127; d[i + 1] = 128 - ny * Math.sign(y - h / 2) * k * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
    g.putImageData(im, 0, 0); return c.toDataURL();
  }
  function lens(el, { bezel = 20, scale = 46 } = {}) {
    if (!canRefract || !el || matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
    const id = `hb-lens${env.no}-${++lensN}`; let last = '';
    const draw = () => {
      const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h || last === `${w}x${h}`) return; last = `${w}x${h}`;
      if (!lensSvg) { lensSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lensSvg.setAttribute('aria-hidden', 'true'); lensSvg.style.cssText = 'position:absolute;width:0;height:0'; B.append(lensSvg); }
      root.querySelector(`#${id}`)?.remove();
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2), f = `<filter id="${id}" x="0" y="0" width="${w + PAD * 2}" height="${h + PAD * 2}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${lensMap(w, h, r, Math.min(bezel, h / 2))}" x="0" y="0" width="${w + PAD * 2}" height="${h + PAD * 2}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
      lensSvg.insertAdjacentHTML('beforeend', f); el.style.setProperty('--lens', `url(#${id})`); el.classList.add('lensed');
    };
    const ro = new ResizeObserver(() => (el.isConnected ? draw() : (ro.disconnect(), root.querySelector(`#${id}`)?.remove()))); ro.observe(el); env.off(() => ro.disconnect());
  }
  const glassLevel = { get: () => disk.get('glass', .5), set(v) { disk.set('glass', v); this.apply(); }, apply() {
    const v = this.get(), blur = (2 + 26 * v).toFixed(1), at = `.hb-all[data-hb="${env.no}"]`; let s = root.querySelector('style[data-glass]'); if (!s) { s = document.createElement('style'); s.dataset.glass = ''; B.prepend(s); }
    s.textContent = `${at} .hb-in{--glass:${v}} @media not ((prefers-reduced-transparency: reduce) or (prefers-contrast: more)){${at} .glass::before{-webkit-backdrop-filter:blur(${blur}px) saturate(1.75);backdrop-filter:blur(${blur}px) saturate(1.75)}${at} .glass.lensed::before{backdrop-filter:var(--lens) blur(${(1 + 25 * v).toFixed(1)}px) saturate(1.8)}}`;
  } };
  /* Tab panel: bosish yoki barmoqni sirpantirib tanlash (iOS’dagi kabi tomchi barmoqqa ergashadi) */
  function tabBar(host, items, onGo) {
    host.innerHTML = html`<nav class="tabs glass" aria-label="Asosiy menyu"><span class="drop" hidden></span>${items.map((t) => html`<a href="${t.href}" data-tab="${t.id}" draggable="false">${icon(t.icon)}<span>${t.label}</span></a>`)}</nav>`;
    const nav = $('.tabs', host), drop = $('.drop', nav), links = $$('a', nav); let cur = -1, down = null, near = -1, swallow = false;
    const cell = () => (nav.clientWidth - 8) / links.length, move = (x) => { drop.style.width = `${cell()}px`; drop.style.transform = `translateX(${x}px)`; };
    const set = (id) => { cur = links.findIndex((a) => a.dataset.tab === id); links.forEach((a, i) => (i === cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))); const first = drop.hidden; drop.hidden = cur < 0; if (cur >= 0) { if (first) drop.style.transition = 'none'; move(cur * cell()); if (first) requestAnimationFrame(() => (drop.style.transition = '')); } };
    const mark = (i) => { if (i === near) return; near = i; links.forEach((a, k) => a.toggleAttribute('data-near', k === i)); if (down && i >= 0) navigator.vibrate?.(4); };
    on(nav, 'pointerdown', (e) => { if (e.button) return; const i = links.indexOf(e.target.closest('a')); if (i < 0) return; down = { x: e.clientX, i, moved: false }; nav.classList.add('held'); if (cur < 0) drop.hidden = false; move(i * cell()); mark(i); });
    on(window, 'pointermove', (e) => { if (!down) return; if (!down.moved && Math.abs(e.clientX - down.x) < 7) return; down.moved = true; nav.classList.add('drag'); const c = cell(), x = Math.min(Math.max(e.clientX - nav.getBoundingClientRect().left - 4 - c / 2, 0), c * (links.length - 1)); move(x); mark(Math.round(x / c)); });
    const end = (e) => { if (!down) return; const { moved } = down, i = near; down = null; nav.classList.remove('held', 'drag'); mark(-1); if (e.type === 'pointercancel') return set(links[cur]?.dataset.tab); if (moved) { swallow = true; later(() => (swallow = false), 60); if (i !== cur) onGo(links[i].getAttribute('href'), links[i].dataset.tab); move(i * cell()); } };
    on(window, 'pointerup', end); on(window, 'pointercancel', end); on(nav, 'click', (e) => { if (swallow) { e.preventDefault(); e.stopPropagation(); } }, true); on(nav, 'dragstart', (e) => e.preventDefault());
    const ro = new ResizeObserver(() => cur >= 0 && move(cur * cell())); ro.observe(nav); env.off(() => ro.disconnect()); lens(nav, { bezel: 22, scale: 52 });
    return { set, badge(id, v) { const a = links.find((l) => l.dataset.tab === id); let b = $('.badge', a); if (!v) return b?.remove(); if (!b) { b = document.createElement('b'); b.className = 'badge'; a.append(b); } if (b.textContent !== String(v)) { b.textContent = v; if (!reduced()) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } } } };
  }

  /* ================= Ma’lumot (store.js) ================= */
  // Mahsulotlar egasining panelidan keladi: { id, name, category, price, oldPrice, featured, images, variants, descr, specs, inStock }
  const S = { products: [], categories: [], settings: env.sozlama(), cart: disk.get('cart', []), favs: disk.get('favs', []), orders: disk.get('orders', []), me: disk.get('me', {}) };
  const load = () => { const { products, categories } = env.katalog(); S.products = products; S.categories = categories; S.settings = env.sozlama(); S.cart = S.cart.filter((l) => S.products.some((p) => p.id === l.id)); };
  load();
  const subs = new Set(), onChange = (f) => subs.add(f);
  const save = (k) => { disk.set(k, S[k]); subs.forEach((f) => f(k)); };
  const byId = (id) => S.products.find((p) => p.id === id);
  const cat = (id) => S.categories.find((c) => c.id === id);
  const imageOf = (p, variant) => p.variants.find((v) => v.id === variant)?.image ?? p.images[0] ?? null;
  /* Savat faqat id saqlaydi: nom va narx har doim yangi katalogdan olinadi */
  const lines = () => S.cart.map((l) => ({ ...l, p: byId(l.id) })).filter((l) => l.p).map((l) => ({ ...l, v: l.p.variants.find((v) => v.id === l.variant) ?? null }));
  const count = () => lines().reduce((n, l) => n + l.qty, 0);
  const buyable = () => lines().filter((l) => l.p.inStock);
  const subtotal = () => buyable().reduce((n, l) => n + l.qty * l.p.price, 0);
  const unpriced = () => buyable().filter((l) => !l.p.price).length;
  const inCart = (id, variant = '') => S.cart.find((l) => l.id === id && l.variant === variant)?.qty ?? 0;
  function setQty(id, variant, qty) {
    const i = S.cart.findIndex((l) => l.id === id && l.variant === variant), q = Math.min(env.qoldi(id, variant), 99, qty);
    if (q <= 0) { if (i >= 0) S.cart.splice(i, 1); } else if (i >= 0) S.cart[i].qty = q; else S.cart.push({ id, variant, qty: q }); save('cart'); return q;
  }
  const restore = (snapshot) => { S.cart = snapshot; save('cart'); };
  const clearCart = () => { S.cart = []; save('cart'); };
  const isFav = (id) => S.favs.includes(id);
  const toggleFav = (id) => { S.favs = isFav(id) ? S.favs.filter((x) => x !== id) : [id, ...S.favs]; save('favs'); return isFav(id); };
  const addOrder = (o) => { S.orders = [o, ...S.orders.filter((x) => x.n !== o.n)].slice(0, 30); save('orders'); };
  const setMe = (m) => { S.me = { ...S.me, ...m }; save('me'); };
  // Yetkazish narxi egasining qoidasidan; qo‘yilmagan bo‘lsa, operator aytadi (null).
  const deliveryFee = (method, sum, zone) => { if (method === 'olib-ketish') return 0; return env.yetkazish(sum, zone); };
  /* Qidiruv: o‘ / o' / o` va bir-ikki harf xatosi farq qilmaydi */
  const norm = (s) => s.toLowerCase().replace(/[‘’ʻʼ'`´]/g, '').replace(/x/g, 'h');
  const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, e = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++e > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } } } return true; };
  function find(q) {
    const ws = norm(q).split(/[^a-z0-9]+/).filter(Boolean); if (!ws.length) return [];
    return S.products.map((p) => {
      const name = norm(p.name).split(/[^a-z0-9]+/), rest = norm(`${cat(p.category)?.name} ${p.descr} ${p.specs.flat().join(' ')} ${p.variants.map((v) => v.name).join(' ')}`).split(/[^a-z0-9]+/); let s = 0;
      for (const w of ws) { const k = name.some((n) => n.startsWith(w)) ? 6 : name.some((n) => n.includes(w)) ? 4 : rest.some((n) => n.startsWith(w)) ? 2 : w.length > 3 && name.some((n) => near(w, n.slice(0, w.length)) || near(w, n)) ? 1 : 0; if (!k) return null; s += k; } return { p, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s).map((x) => x.p);
  }

  /* ================= Yo‘l: sayt o‘zida hash, oldindan ko‘rishda ichki ro‘yxat ================= */
  const app = $('.app'), shop = S.settings.shop, tgUrl = (h) => `https://t.me/${h}`;
  const mapUrl = (b) => b.map || `https://yandex.uz/maps/?text=${encodeURIComponent(`${shop.name} ${b.address || b.name}`)}`;
  const isDesk = () => (live ? matchMedia('(min-width: 900px)').matches : root.offsetWidth >= 900);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  B.classList.toggle('standalone', standalone); glassLevel.apply();
  let stack = [{ h: '#/', k: 'k0' }], depth = 0;
  const hashNow = () => (live ? (location.hash.startsWith('#/') ? location.hash : '#/') : stack[stack.length - 1].h);
  const where = () => { const [p, q = ''] = hashNow().slice(1).split('?'); return { path: p.replace(/\/+$/, '') || '/', q: new URLSearchParams(q) }; };
  const stateKey = () => (live ? history.state?.hbk ?? 'k0' : stack[stack.length - 1].k);
  const scrollY0 = () => (live ? scrollY : 0);
  const scrollTop = (y = 0, smooth) => { if (live) scrollTo({ top: y, behavior: smooth && !reduced() ? 'smooth' : 'auto' }); else env.tepaga(); };
  if (live) { if (!history.state?.hbk) history.replaceState({ ...(history.state ?? {}), hbd: 0, hbk: 'k0' }, ''); depth = history.state.hbd ?? 0; }

  /* ================= Umumiy bo‘laklar ================= */
  const wallOf = (id) => { const c = cat(id); return raw(`--wall:${c?.wall ?? '#eee'};--floor:${c?.floor ?? '#ddd'}`); };
  const pic = (im, alt = '', o = {}) => im ? html`<img src="${o.big ? im.src : im.thumb}" ${o.big || im.thumb === im.src ? '' : html`srcset="${im.thumb} 400w, ${im.src} 760w" sizes="${o.sizes ?? '(min-width: 900px) 290px, 46vw'}"`} alt="${alt}" class="${im.cover ? 'cover' : 'cut'}" ${o.eager ? raw('fetchpriority="high"') : raw('loading="lazy"')} decoding="async" draggable="false">` : html`<span class="noimg">${icon('image')}</span>`;
  const sale = (p) => (p.oldPrice && p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
  const favBtn = (p, cls = '') => html`<button class="ib fav ${cls}" type="button" data-act="fav" data-id="${p.id}" aria-pressed="${isFav(p.id) ? 'true' : 'false'}" aria-label="Saralanganga qo‘shish: ${p.name}">${icon('heart')}</button>`;
  const priceTag = (p, cls = '') => html`<span class="price ${cls}">${p.price ? html`<b class="num">${som(p.price)}${p.from ? ' dan' : ''}</b>${p.oldPrice ? html` <s class="num"><span class="vh">Eski narxi </span>${som(p.oldPrice)}</s>` : ''}` : html`<b class="ask">Narxini so‘rang</b>`}</span>`;
  const priceLabel = (p) => (p.price ? som(p.price) : 'narxini so‘rang');
  const quick = (p) => { if (!p.inStock) return ''; const n = p.variants.length ? S.cart.filter((l) => l.id === p.id).reduce((a, l) => a + l.qty, 0) : inCart(p.id); return html`<button class="add ${n ? 'has' : ''}" type="button" data-act="add" data-id="${p.id}" aria-label="Savatga qo‘shish: ${p.name}${n ? `. Savatda ${n} ta` : ''}">${n ? html`<b class="num">${n}</b>` : icon('plus')}</button>`; };
  const card = (p, o = {}) => html`<article class="card ${p.inStock ? '' : 'gone'}" data-pid="${p.id}"><a class="card-a" href="#/mahsulot/${p.slug}" aria-label="${p.name}, ${priceLabel(p)}"><div class="stage" style="${wallOf(p.category)}">${pic(p.images[0], '', o)}${sale(p) ? html`<span class="off num">−${sale(p)}%</span>` : ''}</div>${priceTag(p)}<h3>${p.name}</h3>${p.inStock ? (p.variants.length > 1 && p.variants[0].hex ? html`<span class="dots" aria-hidden="true">${p.variants.map((v) => html`<i style="background:${v.hex}"></i>`)}</span>` : '') : html`<span class="muted small">Hozir tugagan</span>`}</a>${favBtn(p, 'on-card')}${quick(p)}</article>`;
  const grid = (ps, o) => html`<div class="grid">${ps.map((p, i) => card(p, { ...o, eager: i < 2 && o?.eager }))}</div>`;
  const empty = (ic, title, text, href, label, ext) => html`<div class="empty"><span class="empty-i">${icon(ic)}</span><h2>${title}</h2><p class="muted">${text}</p>${href ? html`<a class="btn btn-red" href="${href}" ${ext ? raw('target="_blank" rel="noopener"') : ''}>${label}</a>` : ''}</div>`;
  const top = (title, o = {}) => html`<div class="mtop ${o.root ? 'is-root' : ''}">${o.root ? '' : html`<button class="ib glass" type="button" data-act="back" aria-label="Orqaga">${icon('back')}</button>`}<span class="mtop-t" aria-hidden="true">${title}</span>${o.right ?? html`<span class="ib ghost"></span>`}</div>`;
  const head = (title, sub) => html`<div class="head"><h1>${title}</h1>${sub ? html`<p class="muted">${sub}</p>` : ''}</div>`;
  const stepper = (id, variant, qty) => html`<span class="step"><button type="button" data-act="dec" data-id="${id}" data-v="${variant}" data-k="dec${id}${variant}" aria-label="Kamaytirish">${icon(qty > 1 ? 'minus' : 'trash')}</button><output class="num" aria-label="Soni">${qty}</output><button type="button" data-act="inc" data-id="${id}" data-v="${variant}" data-k="inc${id}${variant}" aria-label="Ko‘paytirish" ${qty >= Math.min(99, env.qoldi(id, variant)) ? raw('disabled') : ''}>${icon('plus')}</button></span>`;
  const ask = (b) => (b.telegram ? tgUrl(b.telegram) : shop.telegram ? tgUrl(shop.telegram) : '');
  const branchCards = () => html`<div class="branches">${S.settings.branches.map((b) => html`<article class="branch"><h3>${b.name}</h3><p class="muted">${b.address || (ask(b) ? 'Aniq manzilni Telegram orqali so‘rang' : 'Aniq manzilni telefonda aytamiz')}</p>${b.hours ? html`<p class="muted small">${b.hours}</p>` : ''}<div class="branch-a">${b.phone ? html`<a class="btn sm btn-red" href="tel:${b.phone}">${icon('phone')}<span class="num">${phoneView(b.phone)}</span></a>` : ''}${b.telegram ? html`<a class="btn sm ${b.phone ? 'btn-line' : 'btn-red'}" href="${tgUrl(b.telegram)}" target="_blank" rel="noopener">${icon('tg')}Telegram</a>` : ''}${b.address ? html`<a class="btn sm btn-line" href="${mapUrl(b)}" target="_blank" rel="noopener">${icon('pin')}Xarita</a>` : ''}</div></article>`)}</div>`;

  /* ================= Bosh sahifa: uy kesimi ================= */
  const roomPics = (c, n) => { const ps = S.products.filter((p) => p.category === c.id && p.images.length); return [...ps.filter((p) => p.featured), ...ps.filter((p) => !p.featured)].slice(0, n); };
  const petals = env.known ? raw(`<svg class="petals" viewBox="0 0 310 436" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${PETALS}"/></svg>`) : '';
  function home() {
    const feat = S.products.filter((p) => p.featured), off = S.products.filter((p) => p.oldPrice && p.inStock), d = S.settings.delivery, rooms = S.categories.slice(0, 6);
    return { tab: 'home', title: shop.name, body: html`
    <section class="hero">
      <div class="hero-top"><a href="#/" aria-label="${shop.name}">${logo()}</a><a class="ib glass" href="#/saralangan" aria-label="Saralanganlar">${icon('heart')}</a></div>
      <div class="house wrap">
        <h1>${say('k1', env.sarlavha)}</h1>
        <div class="roof" aria-hidden="true"><svg viewBox="0 0 1000 260" preserveAspectRatio="none"><path class="attic" d="M164 34 780 260H34V110z"/><path class="beam" d="M0 108C60 66 110 34 160 0L1000 260H775L164 38C116 60 60 84 0 108z"/></svg>${petals}</div>
        <div class="rooms n${rooms.length}">${rooms.map((c, i) => { const ps = roomPics(c, 2); return html`<a class="room r${i}" href="#/katalog/${c.id}" style="--wall:${c.wall};--floor:${c.floor};--i:${i}"><span class="room-n">${c.name}</span><span class="room-p">${ps.map((p, k) => html`<span class="prop ${k ? 'second' : ''} ${p.images[0].cover ? 'photo' : ''}">${pic(p.images[0], '', { eager: i < 4, sizes: '(min-width: 900px) 260px, 45vw' })}</span>`)}</span></a>`; })}</div>
      </div>
    </section>
    ${feat.length ? html`<section class="wrap sec"><div class="sec-h"><h2>Tavsiya etamiz</h2><a class="link" href="#/katalog">Hammasi</a></div>${grid(feat.slice(0, 8))}</section>` : ''}
    ${off.length ? html`<section class="sec sale"><div class="wrap sec-h"><h2>Narxi tushgan</h2><a class="link" href="#/katalog?chegirma=1">Hammasi</a></div><div class="rail">${off.map((p) => card(p))}</div></section>` : ''}
    <section class="wrap sec"><h2>Buyurtma qanday beriladi</h2><ol class="how"><li><b>Tanlaysiz</b><p class="muted">Kerakli buyumlarni savatga solib, telefon raqamingizni qoldirasiz. Ro‘yxatdan o‘tish shart emas.</p></li><li><b>Biz qo‘ng‘iroq qilamiz</b><p class="muted">Mahsulot borligini, ${d.fee === null && d.enabled ? 'yetkazish narxini' : 'manzilni'} va qulay vaqtni kelishib olamiz.</p></li><li><b>Qabul qilasiz</b><p class="muted">${d.enabled ? `${d.area ? `${d.area} bo‘ylab yetkazamiz` : 'Uyingizgacha yetkazamiz'}${d.pickup ? ' yoki o‘zingiz do‘kondan olib ketasiz' : ''}.` : 'Buyurtmani do‘kondan olib ketasiz.'} ${env.tolovMatn}</p></li></ol></section>
    ${S.settings.branches.length ? html`<section class="wrap sec"><div class="sec-h"><h2>${S.settings.branches.length > 1 ? 'Do‘konlarimiz' : 'Do‘konimiz'}</h2>${shop.hours ? html`<span class="hours">${icon('clock')}${shop.hours}</span>` : ''}</div>${branchCards()}</section>` : ''}
    ${shop.telegram ? html`<section class="wrap sec"><a class="join" href="${tgUrl(shop.telegram)}" target="_blank" rel="noopener"><div><h2>Savolingiz bormi? Telegramda yozing</h2><p>t.me/${shop.telegram}</p></div><span class="btn btn-white">${icon('tg')}${env.known ? 'Qo‘shilish' : 'Yozish'}</span></a></section>` : ''}` };
  }

  /* ================= Katalog ================= */
  function catalog([id], q) {
    const c = id && cat(id); if (id && !c) return missing();
    const sort = q.get('tartib') ?? '', off = q.has('chegirma'), have = q.has('mavjud'); let ps = S.products.filter((p) => (!c || p.category === c.id) && (!off || p.oldPrice) && (!have || p.inStock));
    if (sort === 'arzon') ps.sort((a, b) => (a.price || Infinity) - (b.price || Infinity)); if (sort === 'qimmat') ps.sort((a, b) => b.price - a.price); ps.sort((a, b) => b.inStock - a.inStock);
    const chip = (href, label, on, dot) => html`<a class="chip" href="${href}" ${on ? raw('aria-current="true"') : ''}>${dot ? html`<i style="background:${dot}"></i>` : ''}${label}</a>`;
    const flag = (k, label, on) => html`<button class="chip" type="button" data-act="flag" data-key="${k}" data-k="flag${k}" aria-pressed="${on ? 'true' : 'false'}">${on ? icon('check') : ''}${label}</button>`;
    const sales = S.products.some((p) => p.oldPrice), prices = S.products.some((p) => p.price);
    return { tab: 'cat', key: `/katalog/${id ?? ''}`, title: `${c?.name ?? 'Katalog'} | ${shop.name}`, body: html`${top(c?.name ?? 'Katalog', { root: !c })}<div class="wrap page">${head(c?.name ?? 'Katalog', plural(ps.length, 'mahsulot'))}
      <nav class="chips" aria-label="Bo‘limlar">${chip('#/katalog', 'Hammasi', !c)}${S.categories.map((x) => chip(`#/katalog/${x.id}`, x.name, x.id === id, x.wall))}</nav>
      <div class="tools">${prices ? html`<label class="sortby">${icon('sort')}<span class="vh">Tartiblash</span><select data-act="sort"><option value="">Tavsiya tartibida</option><option value="arzon" ${sort === 'arzon' ? raw('selected') : ''}>Avval arzoni</option><option value="qimmat" ${sort === 'qimmat' ? raw('selected') : ''}>Avval qimmati</option></select></label>` : ''}${sales || off ? flag('chegirma', 'Chegirmada', off) : ''}${flag('mavjud', 'Mavjud', have)}</div>
      ${ps.length ? grid(ps, { eager: true }) : empty('box', 'Bu yerda hozircha bo‘sh', off || have ? 'Tanlangan filtrga mos mahsulot yo‘q. Filtrni olib tashlab ko‘ring.' : 'Tez orada yangi mahsulotlar qo‘shiladi.', '#/katalog', 'Hamma mahsulotlar')}</div>`, mount: () => { const a = $('.chip[aria-current]'), box = $('.chips'); if (a && box) box.scrollLeft = a.offsetLeft - box.clientWidth / 2 + a.offsetWidth / 2; } };
  }

  /* ================= Qidiruv ================= */
  const hint = env.qidiruv;
  const results = (q) => { const r = find(q); return q.trim() ? (r.length ? html`<p class="muted res-n" role="status">${plural(r.length, 'mahsulot topildi')}</p>${grid(r)}` : shop.telegram ? empty('search', 'Topilmadi', `“${q}” bo‘yicha mahsulot yo‘q. Boshqacha yozib ko‘ring yoki Telegramda so‘rang.`, tgUrl(shop.telegram), 'Telegramda so‘rash', true) : empty('search', 'Topilmadi', `“${q}” bo‘yicha mahsulot yo‘q. Boshqacha yozib ko‘ring.`)) : html`<h2 class="sub">Bo‘limlar</h2><div class="cats">${S.categories.map((c) => html`<a class="cat" href="#/katalog/${c.id}" style="--wall:${c.wall};--floor:${c.floor}"><span>${c.name}</span>${roomPics(c, 1).map((p) => pic(p.images[0], '', { sizes: '180px' }))}</a>`)}</div>`; };
  const search = (_, q) => ({ tab: 'find', title: `Qidiruv | ${shop.name}`, body: html`<div class="wrap page"><form class="find" role="search" data-form="find"><h1 class="vh">Qidiruv</h1>${icon('search')}<input class="in" type="search" name="q" value="${q.get('q') ?? ''}" placeholder="${hint}" aria-label="Mahsulot qidirish" autocomplete="off" enterkeyhint="search"></form><div class="results">${results(q.get('q') ?? '')}</div></div>`,
    mount: () => { const i = $('.find input'); if (live && (!i.value || document.activeElement === document.body)) i.focus({ preventScroll: true }); i.oninput = () => { $('.results').innerHTML = results(i.value); swap(i.value.trim() ? `#/qidiruv?q=${encodeURIComponent(i.value.trim())}` : '#/qidiruv'); }; } });

  /* ================= Mahsulot ================= */
  const pick = {}; // mahsulot id → { variant, qty }
  function product([slug]) {
    const p = S.products.find((x) => x.id === slug); if (!p) return missing('Bu mahsulot sotuvdan olingan yoki havola noto‘g‘ri.');
    const st = (pick[p.id] ??= { variant: p.variants[0]?.id ?? '', qty: 1 }), v = p.variants.find((x) => x.id === st.variant), c = cat(p.category), d = S.settings.delivery;
    const imgs = v?.image ? [v.image, ...p.extra] : p.images, more = [...S.products.filter((x) => x.category === p.category && x.id !== p.id), ...S.products.filter((x) => x.category !== p.category && x.featured)].slice(0, 4), n = inCart(p.id, st.variant);
    const askHref = shop.telegram ? tgUrl(shop.telegram) : D.tel ? `tel:${D.tel}` : '';
    const buy = p.inStock ? (n ? html`${stepper(p.id, st.variant, n)}<a class="btn btn-red grow" href="#/savat">Savatga o‘tish</a>` : html`<button class="btn btn-red grow" type="button" data-act="buy" data-id="${p.id}" data-k="buy">${icon('cart')}Savatga solish</button>`) : askHref ? html`<a class="btn btn-red grow" href="${askHref}" ${shop.telegram ? raw('target="_blank" rel="noopener"') : ''}>${icon(shop.telegram ? 'tg' : 'phone')}Qachon kelishini so‘rash</a>` : html`<button class="btn btn-red grow" type="button" disabled>Hozir tugagan</button>`;
    const perks = [d.enabled ? html`<li>${icon('truck')}<div><b>${d.area ? `${d.area} bo‘ylab yetkazamiz` : 'Yetkazib beramiz'}</b><p class="muted">${d.fee === null ? 'Narxi va vaqtini operator aytadi' : d.fee === 0 ? 'Bepul' : som(d.fee)}${d.freeFrom ? `, ${som(d.freeFrom)}dan yuqori buyurtmaga bepul` : ''}</p></div></li>` : '', d.pickup && S.settings.branches.length ? html`<li>${icon('pin')}<div><b>Do‘kondan olib ketish mumkin</b><p class="muted">${S.settings.branches.map((b) => b.name).join(', ')}</p></div></li>` : ''];
    return { tab: 'cat', title: `${p.name} | ${shop.name}`, bar: html`<div class="buybar glass">${p.inStock ? html`<div class="bb-p">${priceTag(p)}</div>` : ''}${buy}</div>`, body: html`
      ${top(p.name, { right: html`<span class="mtop-r"><button class="ib glass" type="button" data-act="share" data-id="${p.id}" aria-label="Ulashish">${icon('share')}</button>${favBtn(p, 'glass')}</span>` })}
      <div class="pdp wrap"><div class="gal" style="${wallOf(p.category)}"><div class="gal-s" tabindex="0" aria-label="Rasmlar">${imgs.length ? imgs.map((im, i) => html`<figure class="stage">${pic(im, i ? `${p.name}, boshqa tomondan` : p.name, { big: true, eager: !i })}</figure>`) : html`<figure class="stage">${pic(null)}</figure>`}</div>${imgs.length > 1 ? html`<div class="gal-d">${imgs.map((im, i) => html`<button type="button" data-act="slide" data-i="${i}" aria-label="${i + 1}-rasm" ${i ? '' : raw('aria-current="true"')}></button>`)}</div>` : ''}${sale(p) ? html`<span class="off num">−${sale(p)}%</span>` : ''}</div>
      <div class="info"><nav class="crumb desk" aria-label="Yo‘l"><a href="#/katalog">Katalog</a>${icon('next')}<a href="#/katalog/${c.id}">${c.name}</a></nav><h1>${p.name}</h1>${priceTag(p, 'big')}
        ${p.variants.length ? html`<fieldset class="vars"><legend class="lab">${v.kind === 'size' ? 'O‘lchami' : 'Rangi'}: <span class="muted">${v.name}</span></legend><div>${p.variants.map((x) => html`<label title="${x.name}"><input type="radio" name="variant" value="${x.id}" data-act="variant" data-id="${p.id}" data-k="var${x.id}" aria-label="${x.name}" ${x.id === st.variant ? raw('checked') : ''}>${x.hex ? html`<i style="background:${x.hex}"></i>` : html`<i class="txt">${x.name}</i>`}</label>`)}</div></fieldset>` : ''}
        <div class="buy desk">${buy}${favBtn(p, 'soft')}<button class="ib soft" type="button" data-act="share" data-id="${p.id}" aria-label="Ulashish">${icon('share')}</button></div>
        ${p.descr ? html`<p class="descr">${p.descr}</p>` : ''}
        ${p.specs.length ? html`<dl class="specs">${p.specs.map(([a, b]) => html`<div><dt>${a}</dt><dd>${b}</dd></div>`)}</dl>` : ''}
        ${perks.some(Boolean) ? html`<ul class="perks">${perks}</ul>` : ''}</div></div>
      ${more.length ? html`<section class="wrap sec"><h2>Yana qarab ko‘ring</h2>${grid(more)}</section>` : ''}`,
      mount: () => { const s = $('.gal-s'), b = $$('.gal-d button'); s.onscroll = () => { const i = Math.round(s.scrollLeft / s.clientWidth); b.forEach((x, k) => (k === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'))); }; lens($('.buybar'), { bezel: 20, scale: 44 }); } };
  }

  /* ================= Savat va rasmiylashtirish ================= */
  const sums = (method, zone) => { const s = subtotal(), f = deliveryFee(method, s, zone), u = unpriced(); return { s, f, u, t: s + (f ?? 0) }; };
  const total = ({ s, t, u }) => (u && !s ? 'Operator aytadi' : `${som(t)}${u ? ' +' : ''}`);
  const askNote = (u) => (u ? html`<p class="muted small">${u === 1 ? 'Bitta buyumning' : `${u} ta buyumning`} narxini qo‘ng‘iroq qilganda aytamiz.</p>` : '');
  const line = (l, edit) => html`<li class="line ${l.p.inStock ? '' : 'gone'}"><a class="stage mini" href="#/mahsulot/${l.p.slug}" style="${wallOf(l.p.category)}" tabindex="-1" aria-hidden="true">${pic(imageOf(l.p, l.variant), '', { sizes: '96px' })}</a><div class="line-b"><a href="#/mahsulot/${l.p.slug}">${l.p.name}</a>${l.v ? html`<span class="muted small">${l.v.name}</span>` : ''}${l.p.inStock ? '' : html`<span class="err">Tugagan, buyurtmaga kirmaydi</span>`}<div class="line-f"><b class="num">${l.p.price ? som(l.p.price * l.qty) : 'Narxini so‘rang'}</b>${edit ? (l.p.inStock ? stepper(l.id, l.variant, l.qty) : html`<button class="link" type="button" data-act="drop" data-id="${l.id}" data-v="${l.variant}">Olib tashlash</button>`) : html`<span class="muted num">${l.qty} dona</span>`}</div></div></li>`;
  function cart() {
    const ls = lines(); if (!ls.length) return { tab: 'cart', title: `Savat | ${shop.name}`, body: html`<div class="wrap page">${head('Savat')}${empty('cart', 'Savat hozircha bo‘sh', 'Yoqqan buyumdagi tugmani bossangiz, shu yerda paydo bo‘ladi.', '#/katalog', 'Katalogni ochish')}</div>` };
    const x = sums('olib-ketish'), can = buyable().length > 0, min = S.settings.delivery.min && !S.settings.delivery.pickup && x.s < S.settings.delivery.min ? S.settings.delivery.min : 0;
    return { tab: 'cart', title: `Savat | ${shop.name}`, body: html`<div class="wrap page two">${head('Savat', plural(count(), 'buyum'))}<ul class="lines">${ls.map((l) => line(l, true))}</ul><aside class="sum"><div class="sum-r big"><span>Jami</span><b class="num">${total(x)}</b></div>${askNote(x.u)}${S.settings.delivery.enabled ? html`<p class="muted small">Yetkazish narxi keyingi qadamda.</p>` : ''}${min ? html`<p class="err">Yetkazib berish ${som(min)}dan boshlab.</p>` : ''}${can && !min ? html`<a class="btn btn-red wide" href="#/buyurtma">Buyurtma berish</a>` : html`<button class="btn btn-red wide" disabled>Buyurtma berish</button>`}</aside></div>` };
  }
  let draft = null;
  function checkout() {
    const ls = buyable(); if (!ls.length) return cart();
    const d = S.settings.delivery, me = S.me, br = S.settings.branches, pays = S.settings.pays, zones = d.zones;
    draft ??= { method: d.enabled ? (me.method === 'olib-ketish' && d.pickup ? 'olib-ketish' : 'yetkazish') : 'olib-ketish', branch: br.find((b) => b.id === me.branch)?.id ?? br[0]?.id, zone: zones.includes(me.zone) ? me.zone : '', payment: pays.some(([k]) => k === me.payment) ? me.payment : pays[0]?.[0] ?? 'naqd' };
    const home = draft.method === 'yetkazish', x = sums(draft.method, draft.zone), seg = (name, val, label, ic) => html`<label><input type="radio" name="${name}" value="${val}" data-act="draft" data-k="${name}${val}" ${draft[name] === val ? raw('checked') : ''}><span>${ic ? icon(ic) : ''}${label}</span></label>`;
    const short = home && d.min && x.s < d.min;
    return { tab: 'cart', title: `Buyurtma | ${shop.name}`, body: html`${top('Buyurtma')}<form class="wrap page two" data-form="order" novalidate>${head('Buyurtma')}<div class="form">
      <section><h2>Siz bilan bog‘lanish</h2><label class="field"><span>Ismingiz</span><input class="in" name="name" value="${draft.name ?? me.name ?? ''}" autocomplete="name" autocapitalize="words" maxlength="60" required></label><label class="field"><span>Telefon raqamingiz</span><input class="in num" name="phone" type="tel" inputmode="tel" value="${draft.phone ?? (me.phone ? phoneMask(me.phone) : '+998 ')}" autocomplete="tel" required></label></section>
      <section><h2>Qanday olasiz</h2>${d.enabled && d.pickup ? html`<div class="seg">${seg('method', 'yetkazish', 'Yetkazib berish', 'truck')}${seg('method', 'olib-ketish', 'Olib ketaman', 'pin')}</div>` : ''}${home ? html`${zones.length ? html`<fieldset class="pick"><legend class="lab">Hudud</legend>${zones.map((z) => html`<label><input type="radio" name="zone" value="${z}" data-act="draft" data-k="zone${z}" ${draft.zone === z ? raw('checked') : ''}><span><b>${z}</b></span></label>`)}</fieldset>` : ''}<label class="field"><span>Manzil</span><textarea class="in" name="address" rows="2" autocomplete="street-address" maxlength="240" placeholder="Tuman, ko‘cha, uy, xonadon">${draft.address ?? me.address ?? ''}</textarea>${d.area ? html`<span class="hint">Hozircha ${d.area} bo‘ylab yetkazamiz.</span>` : ''}</label>` : br.length > 1 ? html`<fieldset class="pick"><legend class="lab">Qaysi do‘kondan</legend>${br.map((b) => html`<label><input type="radio" name="branch" value="${b.id}" data-act="draft" data-k="branch${b.id}" ${draft.branch === b.id ? raw('checked') : ''}><span><b>${b.name}</b>${b.address ? html`<small class="muted">${b.address}</small>` : ''}</span></label>`)}</fieldset>` : br[0] ? html`<p class="note"><b>${br[0].name}</b>${br[0].address ? html`<br><span class="muted">${br[0].address}</span>` : ''}</p>` : ''}</section>
      ${pays.length ? html`<section><h2>To‘lov</h2>${pays.length > 1 ? html`<div class="seg">${pays.map(([k, label]) => seg('payment', k, label))}</div>` : html`<p class="note">${pays[0][1]}</p>`}<p class="hint">Hozir hech narsa to‘lamaysiz. Pul buyurtmani qabul qilganda beriladi.</p></section>` : ''}
      <section><label class="field"><span>Izoh <span class="muted">(ixtiyoriy)</span></span><textarea class="in" name="comment" rows="2" maxlength="400" placeholder="Masalan: kechqurun 6 dan keyin qulay">${draft.comment ?? ''}</textarea></label></section></div>
      <aside class="sum"><details ${isDesk() ? raw('open') : ''}><summary><span>${plural(ls.reduce((n, l) => n + l.qty, 0), 'buyum')}</span><b class="num">${x.s ? som(x.s) : ''}</b></summary><ul class="lines small-l">${ls.map((l) => line(l))}</ul></details><div class="sum-r"><span>${home ? 'Yetkazish' : 'Olib ketish'}</span><span class="num">${x.f === null ? 'Operator aytadi' : x.f === 0 ? 'Bepul' : som(x.f)}</span></div><div class="sum-r big"><span>Jami</span><b class="num">${total(x)}</b></div>${askNote(x.u)}${short ? html`<p class="err">Yetkazib berish ${som(d.min)}dan boshlab.</p>` : ''}<p class="err form-err" role="alert"></p><button class="btn btn-red wide" type="submit" ${short ? raw('disabled') : ''}>Buyurtmani yuborish</button><p class="muted small">Do‘kon xodimi tasdiqlash uchun qo‘ng‘iroq qiladi.</p></aside></form>` };
  }
  const FLOW = ['yangi', 'tasdiqlandi', 'yolda', 'yakunlandi'];
  const FLOW_T = { yangi: ['Qabul qilindi', 'Tez orada qo‘ng‘iroq qilamiz'], tasdiqlandi: ['Tasdiqlandi', 'Buyumlar yig‘ilyapti'], yolda: ['Yo‘lda', 'Kuryer manzilga ketyapti'], tayyor: ['Tayyor', 'Do‘konda sizni kutyapti'], yakunlandi: ['Topshirildi', 'Xaridingiz uchun rahmat'] };
  let fresh = '';
  function order([n]) {
    const o = S.orders.find((x) => String(x.n) === n); if (!o) return { tab: 'me', title: `Buyurtma | ${shop.name}`, body: html`${top('Buyurtma')}<div class="wrap page">${empty('box', 'Buyurtma topilmadi', 'Bu buyurtma boshqa qurilmadan berilgan bo‘lishi mumkin. Savolingiz bo‘lsa, do‘konga qo‘ng‘iroq qiling.', '#/dokonlar', 'Aloqa')}</div>` };
    const now = fresh === String(o.n), br = S.settings.branches.find((b) => b.name === o.branch) ?? S.settings.branches.find((b) => b.phone);
    const sub = now ? html`Raqami <b class="num">${o.n}</b>. ${o.note}` : when(o.at);
    return { tab: 'me', title: `${o.n}-buyurtma | ${shop.name}`, body: html`${top(`${o.n}-buyurtma`)}<div class="wrap page two">${head(now ? 'Rahmat, buyurtma qabul qilindi' : `${o.n}-buyurtma`, sub)}
      <div class="form"><ol class="flow">${FLOW.map((s, i) => { const [a, b] = FLOW_T[s === 'yolda' && o.method === 'olib-ketish' ? 'tayyor' : s]; return html`<li class="${i === 0 ? 'now' : ''}" ${i === 0 ? raw('aria-current="step"') : ''}><i>${i === 0 ? icon('check') : ''}</i><div><b>${a}</b><p class="muted small">${i === 0 ? b : ''}</p></div></li>`; })}</ol>
        <dl class="specs"><div><dt>${o.method === 'yetkazish' ? 'Manzil' : 'Do‘kon'}</dt><dd>${o.address || o.branch || '—'}</dd></div>${o.payment ? html`<div><dt>To‘lov</dt><dd>${o.payment}, qabul qilganda</dd></div>` : ''}${o.comment ? html`<div><dt>Izoh</dt><dd>${o.comment}</dd></div>` : ''}</dl>
        ${br ? html`<div class="branch-a">${br.phone ? html`<a class="btn sm btn-line" href="tel:${br.phone}">${icon('phone')}<span class="num">${phoneView(br.phone)}</span></a>` : ''}${br.telegram ? html`<a class="btn sm btn-line" href="${tgUrl(br.telegram)}" target="_blank" rel="noopener">${icon('tg')}Telegramda yozish</a>` : ''}</div>` : ''}</div>
      <aside class="sum"><ul class="lines small-l">${o.items.map((i) => html`<li class="line"><span class="stage mini" style="${wallOf(i.category)}">${i.image ? html`<img class="${i.cover ? 'cover' : 'cut'}" src="${i.image}" alt="">` : ''}</span><div class="line-b"><span>${i.name}</span>${i.variant ? html`<span class="muted small">${i.variant}</span>` : ''}<div class="line-f"><b class="num">${i.price ? som(i.price * i.qty) : 'Narxini so‘rang'}</b><span class="muted num">${i.qty} dona</span></div></div></li>`)}</ul><div class="sum-r"><span>${o.method === 'yetkazish' ? 'Yetkazish' : 'Olib ketish'}</span><span class="num">${o.fee === null ? 'Operator aytadi' : o.fee ? som(o.fee) : 'Bepul'}</span></div><div class="sum-r big"><span>Jami</span><b class="num">${o.total}</b></div></aside></div>` };
  }

  /* ================= Profil, saralangan, do‘konlar ================= */
  const favorites = () => { const ps = S.favs.map(byId).filter(Boolean); return { tab: 'me', title: `Saralangan | ${shop.name}`, body: html`${top('Saralangan')}<div class="wrap page">${head('Saralangan', ps.length ? plural(ps.length, 'mahsulot') : '')}${ps.length ? grid(ps) : empty('heart', 'Hali hech narsa tanlanmagan', 'Mahsulotdagi yurakchani bossangiz, uni shu yerdan tez topasiz.', '#/katalog', 'Katalogni ochish')}</div>` }; };
  const row = (href, ic, label, sub, o = {}) => html`<a class="row" href="${href}" ${o.ext ? raw('target="_blank" rel="noopener"') : ''}><span class="row-i">${icon(ic)}</span><span class="row-b"><b>${label}</b>${sub ? html`<small class="muted">${sub}</small>` : ''}</span>${icon('next', 'chev')}</a>`;
  const contactRows = (tgLabel) => html`${shop.telegram ? row(tgUrl(shop.telegram), 'tg', tgLabel, `@${shop.telegram}`, { ext: true }) : ''}${shop.instagram ? row(`https://www.instagram.com/${shop.instagram}`, 'insta', 'Instagram', `@${shop.instagram}`, { ext: true }) : ''}${!env.known && D.tel ? row(`tel:${D.tel}`, 'phone', 'Qo‘ng‘iroq qilish', phoneView(D.tel)) : ''}`;
  function profile() {
    const g = glassLevel.get(), firstRoom = S.categories[0];
    return { tab: 'me', title: `Profil | ${shop.name}`, body: html`<div class="wrap page narrow">${head(S.me.name ? `Salom, ${S.me.name}` : 'Profil')}
      <section><h2 class="sub">Buyurtmalarim</h2>${S.orders.length ? html`<div class="rows">${S.orders.slice(0, 10).map((o) => row(`#/buyurtma/${o.n}`, 'box', `${o.n}-buyurtma`, `${when(o.at)}, ${o.total}`))}</div>` : html`<p class="muted note">Shu qurilmadan berilgan buyurtmalar shu yerda turadi.</p>`}</section>
      <div class="rows">${row('#/saralangan', 'heart', 'Saralangan', S.favs.length ? plural(S.favs.length, 'mahsulot') : 'Hali bo‘sh')}${S.settings.branches.length ? row('#/dokonlar', 'pin', 'Do‘konlar va aloqa', S.settings.branches.map((b) => b.name).join(', ')) : ''}${contactRows('Telegram')}</div>
      <section><h2 class="sub">Shisha ko‘rinishi</h2><div class="gdemo"><div class="gdemo-bg" aria-hidden="true" style="${firstRoom ? wallOf(firstRoom.id) : ''}">${firstRoom ? roomPics(firstRoom, 3).map((p) => pic(p.images[0], '', { sizes: '120px' })) : ''}</div><div class="gdemo-pill glass" aria-hidden="true">${icon('drop')}Menyu paneli</div></div><label class="grange"><span>Shaffof</span><input type="range" min="0" max="1" step="0.05" value="${g}" data-act="glass" aria-label="Shisha zichligi"><span>Zich</span></label></section>
      ${standalone ? '' : html`<button class="btn btn-soft wide" type="button" data-act="install">${icon('app')}Telefonga ilova qilib o‘rnatish</button>`}</div>`, mount: () => lens($('.gdemo-pill'), { bezel: 18, scale: 42 }) };
  }
  const stores = () => ({ tab: 'me', title: `Do‘konlar va aloqa | ${shop.name}`, body: html`${top('Do‘konlar')}<div class="wrap page">${head('Do‘konlar va aloqa', shop.hours)}${branchCards()}<div class="rows narrow mt">${contactRows(env.known ? 'Telegram guruhimiz' : 'Telegram')}</div></div>` });
  const missing = (t = 'Havola eskirgan yoki noto‘g‘ri yozilgan.') => ({ tab: '', title: `Topilmadi | ${shop.name}`, body: html`${top('')}<div class="wrap page">${empty('home', 'Bu xona topilmadi', t, '#/katalog', 'Katalogga o‘tish')}</div>` });

  /* ================= Yo‘naltirish ================= */
  const ROUTES = [[/^\/$/, home], [/^\/katalog(?:\/([^/]+))?$/, catalog], [/^\/qidiruv$/, search], [/^\/mahsulot\/([^/]+)$/, product], [/^\/savat$/, cart], [/^\/buyurtma$/, checkout], [/^\/buyurtma\/([\w-]+)$/, order], [/^\/saralangan$/, favorites], [/^\/profil$/, profile], [/^\/dokonlar$/, stores]];
  const TABS = [{ id: 'home', href: '#/', icon: 'home', label: 'Asosiy' }, { id: 'cat', href: '#/katalog', icon: 'grid', label: 'Katalog' }, { id: 'find', href: '#/qidiruv', icon: 'search', label: 'Qidiruv' }, { id: 'cart', href: '#/savat', icon: 'cart', label: 'Savat' }, { id: 'me', href: '#/profil', icon: 'user', label: 'Profil' }];
  $('.navh').innerHTML = html`<div class="topnav glass"><a class="tn-l" href="#/" aria-label="${shop.name}">${logo()}</a><a href="#/katalog" data-nav="cat">Katalog</a>${S.settings.branches.length ? html`<a href="#/dokonlar" data-nav="stores">${S.settings.branches.length > 1 ? 'Do‘konlar' : 'Do‘kon'}</a>` : ''}<form class="tn-s" role="search" data-form="find">${icon('search')}<input type="search" name="q" placeholder="${hint}" aria-label="Mahsulot qidirish" autocomplete="off"></form><a class="ib" href="#/saralangan" aria-label="Saralangan">${icon('heart')}</a><a class="ib" href="#/savat" aria-label="Savat">${icon('cart')}</a><a class="ib" href="#/profil" aria-label="Profil">${icon('user')}</a></div>`;
  const footer = () => { $('.foot-h').innerHTML = html`<div class="wrap foot"><div class="foot-l">${logo()}${slogan()}</div><nav aria-label="Bo‘limlar">${S.categories.slice(0, 8).map((c) => html`<a href="#/katalog/${c.id}">${c.name}</a>`)}</nav><nav aria-label="Aloqa">${S.settings.branches.length ? html`<a href="#/dokonlar">Do‘konlar</a>` : ''}${shop.telegram ? html`<a href="${tgUrl(shop.telegram)}" target="_blank" rel="noopener">Telegram</a>` : ''}${shop.instagram ? html`<a href="https://www.instagram.com/${shop.instagram}" target="_blank" rel="noopener">Instagram</a>` : ''}</nav><div class="foot-c">${S.settings.branches.filter((b) => b.phone).map((b) => html`<a href="tel:${b.phone}"><span>${b.name}</span><b class="num">${phoneView(b.phone)}</b></a>`)}<p>${shop.hours}</p></div></div>`; };
  footer();
  const tabs = tabBar($('.tabhost'), TABS, (href) => go(href)); lens($('.topnav'), { bezel: 22, scale: 40 });
  let view = null, viewKey = ''; const scrolls = new Map();
  const resolve = () => { const { path, q } = where(); for (const [re, f] of ROUTES) { const m = path.match(re); if (m) return f(m.slice(1).map((x) => x && decodeURIComponent(x)), q); } return missing(); };
  function badges() { const n = count(); tabs.badge('cart', n > 99 ? '99+' : n); const a = $('.topnav a[href="#/savat"]'); $('.badge', a)?.remove(); if (n) a.insertAdjacentHTML('beforeend', html`<b class="badge">${n}</b>`); }
  const editable = () => { if (!env.edit) return; $$('[data-say]').forEach((one) => { const was = one.textContent ?? ''; one.contentEditable = 'true'; one.spellcheck = false; one.classList.add('edit'); one.onblur = () => { const text = one.textContent?.replace(/\s+/g, ' ').trim() ?? ''; if (text !== was.trim()) env.yozildi(one.dataset.say, text); }; }); };
  function paint(v) {
    view = v; if (live) document.title = v.title; app.innerHTML = v.body; $('.buyhost').innerHTML = v.bar ?? ''; B.classList.toggle('has-buy', !!v.bar); B.dataset.tab = v.tab; tabs.set(v.tab);
    $$('.topnav [data-nav]').forEach((a) => ((a.dataset.nav === 'cat' && v.tab === 'cat') || (a.dataset.nav === 'stores' && where().path === '/dokonlar') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))); v.mount?.(); badges(); onScroll(); editable();
  }
  function refresh() { const k = document.activeElement?.dataset?.k, y = scrollY0(), gx = $('.gal-s')?.scrollLeft, cx = $('.chips')?.scrollLeft; paint(resolve()); if (live) scrollTo(0, y); if ($('.gal-s') && gx) $('.gal-s').scrollLeft = gx; if ($('.chips') && cx) $('.chips').scrollLeft = cx; if (k) ($$(`[data-k="${CSS.escape(k)}"]`).find((e) => e.offsetParent) ?? $('.step button:last-child'))?.focus({ preventScroll: true }); }
  function show(dir, from) {
    const v = resolve(), same = v.key && v.key === viewKey; viewKey = v.key ?? ''; paint(v); const y = dir < 0 ? scrolls.get(stateKey()) ?? 0 : 0; if (!same || dir < 0) scrollTop(y);
    if (same || reduced() || !dir) return; const img = from && $('.gal .stage img');
    if (img) { const b = img.getBoundingClientRect(), s = from.width / b.width; img.animate([{ transform: `translate(${from.left + from.width / 2 - b.left - b.width / 2}px, ${from.top + from.height / 2 - b.top - b.height / 2}px) scale(${s})` }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.2,.9,.25,1)' }); $('.info')?.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
    else [...app.children].filter((e) => !e.matches('.mtop')).forEach((e) => e.animate([{ opacity: 0, transform: `translateX(${dir * (isDesk() ? 0 : 26)}px)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }));
  }
  // Yo‘lni almashtirish, sahifani chizmasdan (qidiruv maydoni yozilayotganda)
  function swap(href) { if (live) history.replaceState(history.state, '', href); else stack[stack.length - 1].h = href; }
  function go(href, o = {}) {
    if (env.edit) return;
    if (href === hashNow() && !o.replace) return scrollTop(0, true);
    scrolls.set(stateKey(), scrollY0()); const k = `k${Date.now()}${Math.random()}`;
    if (live) { if (!o.replace) depth++; history[o.replace ? 'replaceState' : 'pushState']({ ...(history.state ?? {}), hbd: depth, hbk: k }, '', href); }
    else if (o.replace) stack[stack.length - 1] = { h: href, k }; else { stack.push({ h: href, k }); depth++; }
    show(1, o.from); if (!o.keepFocus && live) app.focus({ preventScroll: true });
  }
  function back() { if (live) return history.back(); stack.pop(); depth--; show(-1); }
  if (live) on(window, 'popstate', () => { const d = history.state?.hbd ?? 0, dir = d < depth ? -1 : 1; depth = d; show(dir); });
  if (live) on(window, 'scroll', () => { scrolls.set(stateKey(), scrollY); onScroll(); }, { passive: true });
  else { const io = new IntersectionObserver(([e]) => B.classList.toggle('scrolled', !e.isIntersecting)); const probe = document.createElement('i'); probe.className = 'hb-probe'; B.prepend(probe); io.observe(probe); env.off(() => io.disconnect()); }
  function onScroll() { if (live) B.classList.toggle('scrolled', scrollY > 60); }

  /* ================= Harakatlar ================= */
  const buzz = () => navigator.vibrate?.(8);
  function add(p, variant, qty = 1) { const had = inCart(p.id, variant), q = setQty(p.id, variant, had + qty); buzz(); if (q === had) toast(q ? `Omborda faqat ${q} ta qolgan` : 'Hozir tugagan'); return q > had; }
  function chooseVariant(p) { let v = p.variants[0].id; sheet({ title: p.variants[0].kind === 'size' ? 'O‘lchamini tanlang' : 'Rangini tanlang', body: html`<div class="vs">${p.variants.map((x, i) => html`<label><input type="radio" name="vs" value="${x.id}" ${i ? '' : raw('checked')}><span class="stage" style="${wallOf(p.category)}">${pic(x.image ?? p.images[0], '', { sizes: '150px' })}</span><b>${x.name}</b></label>`)}</div>`, foot: html`<button class="btn btn-red wide" type="button" data-ok>Savatga solish${p.price ? `, ${som(p.price)}` : ''}</button>`, onOpen: (d, close) => { d.addEventListener('change', (e) => (v = e.target.value)); $('[data-ok]', d).onclick = () => { const ok = add(p, v); close(); if (ok) toast('Savatga solindi', { href: '#/savat', label: 'Ko‘rish' }); }; } }); }
  async function installSheet() {
    if (await env.install()) return;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    sheet({ title: 'Ilova qilib o‘rnatish', body: html`<div class="inst"><span class="inst-i">${logo()}</span><p>${shop.name} bosh ekranda belgi bo‘lib turadi va brauzersiz, to‘liq ekranda ochiladi.</p></div><ol class="how plain">${(ios ? ['Safari’da “Ulashish” tugmasini bosing.', '“Bosh ekranga qo‘shish” (Add to Home Screen) ni tanlang.', '“Qo‘shish” tugmasini bosing.'] : ['Chrome’da o‘ng yuqoridagi uch nuqtani bosing.', '“Bosh ekranga qo‘shish” yoki “Ilovani o‘rnatish” ni tanlang.', 'Tasdiqlang: belgi bosh ekranda paydo bo‘ladi.']).map((x) => html`<li><p>${x}</p></li>`)}</ol>` });
  }

  on(root, 'click', (e) => {
    const b = e.target.closest('[data-act]');
    if (b && b.matches('button')) {
      const { act } = b.dataset, id = b.dataset.id, p = byId(id), v = b.dataset.v ?? '';
      if (act === 'fav') { const isOn = toggleFav(id); $$('.fav').filter((x) => x.dataset.id === id).forEach((x) => x.setAttribute('aria-pressed', isOn)); buzz(); if (where().path === '/saralangan') refresh(); return; }
      if (act === 'add') { if (p.variants.length > 1) return chooseVariant(p); add(p, p.variants[0]?.id ?? ''); return; }
      if (act === 'buy') { const st = pick[id]; add(p, st.variant, st.qty); return refresh(); }
      if (act === 'inc' || act === 'dec') { const want = inCart(id, v) + (act === 'inc' ? 1 : -1), snap = structuredClone(S.cart), q = setQty(id, v, want); buzz(); refresh(); if (!q) toast('Savatdan olindi', { label: 'Qaytarish', run: () => { restore(snap); refresh(); } }); else if (q < want) toast(`Omborda faqat ${q} ta qolgan`); return; }
      if (act === 'drop') { setQty(id, v, 0); return refresh(); }
      if (act === 'back') { if (depth > 0 && !/^\/buyurtma\//.test(where().path)) return back(); return go(B.dataset.tab === 'me' ? '#/profil' : B.dataset.tab === 'cart' ? '#/savat' : '#/katalog', { replace: true }); }
      if (act === 'slide') { const s = $('.gal-s'); return s.scrollTo({ left: b.dataset.i * s.clientWidth, behavior: 'smooth' }); }
      if (act === 'share') { const url = live ? `${location.origin}${location.pathname}#/mahsulot/${p.slug}` : ''; if (!url) return toast('Sayt chiqqandan keyin havolani ulashasiz'); if (navigator.share) return navigator.share({ title: p.name, url }).catch(() => {}); return navigator.clipboard?.writeText(url).then(() => toast('Havola nusxalandi')) ?? toast(url); }
      if (act === 'install') return installSheet();
      if (act === 'flag') { const { path, q } = where(); q.has(b.dataset.key) ? q.delete(b.dataset.key) : q.set(b.dataset.key, 1); const s = q.toString(); swap(`#${path}${s ? `?${s}` : ''}`); return refresh(); }
      return;
    }
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const to = a.getAttribute('href'); if (!to.startsWith('#/')) return;
    e.preventDefault(); const im = a.matches('.card-a') ? $('img.cut', a) : null, d = a.closest('dialog'); if (d) { d.close(); d.remove(); } a.closest('.toast')?.remove(); go(to, { from: im?.getBoundingClientRect() });
  });
  on(root, 'change', (e) => {
    const t = e.target, { act } = t.dataset; if (!act) return;
    if (act === 'sort') { const { path, q } = where(); t.value ? q.set('tartib', t.value) : q.delete('tartib'); const s = q.toString(); swap(`#${path}${s ? `?${s}` : ''}`); refresh(); }
    if (act === 'variant') { pick[t.dataset.id].variant = t.value; refresh(); $('.gal-s').scrollTo({ left: 0 }); }
    if (act === 'draft') { draft[t.name] = t.value; refresh(); }
  });
  on(root, 'input', (e) => {
    const t = e.target; if (t.dataset.act === 'glass') return glassLevel.set(+t.value); if (!t.form || t.form.dataset.form !== 'order') return;
    if (t.name === 'phone') { const end = t.selectionStart === t.value.length; const v = phoneMask(t.value); if (end || v.length < t.value.length) t.value = v.length < 5 ? '+998 ' : v; } if (['name', 'phone', 'address', 'comment'].includes(t.name)) draft[t.name] = t.value; t.removeAttribute('aria-invalid');
  });
  let sending = false;
  on(root, 'submit', async (e) => {
    const f = e.target, kind = f.dataset.form; if (!kind) return; e.preventDefault();
    if (kind === 'find') { const q = f.q.value.trim(); if (f.closest('.topnav')) { f.q.value = ''; go(`#/qidiruv?q=${encodeURIComponent(q)}`); } else f.q.blur(); return; }
    if (sending) return;
    const err = $('.form-err'), btn = $('button[type=submit]', f), fail = (m, field) => { err.textContent = m; const el = field && f.elements[field]; if (el?.focus) { el.setAttribute('aria-invalid', 'true'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.focus({ preventScroll: true }); } };
    err.textContent = ''; const d = S.settings.delivery, home = draft.method === 'yetkazish';
    if (f.elements.name.value.trim().length < 2) return fail('Ismingizni yozing.', 'name'); if (digits(f.elements.phone.value).length !== 12) return fail('Telefon raqamini to‘liq yozing: +998 va 9 ta raqam.', 'phone');
    if (home && d.zones.length && !draft.zone) return fail('Hududni tanlang.'); if (home && f.elements.address.value.trim().length < 5) return fail('Manzilni yozing: tuman, ko‘cha, uy.', 'address');
    const ls = buyable(), x = sums(draft.method, draft.zone), branch = !home ? S.settings.branches.find((b) => b.id === draft.branch) : null, payLabel = S.settings.pays.find(([k]) => k === draft.payment)?.[1] ?? '';
    const note = [branch && S.settings.branches.length > 1 ? `Olib ketadi: ${branch.name} do‘koni.` : '', f.elements.comment.value.trim()].filter(Boolean).join(' ').slice(0, 500);
    sending = true; btn.disabled = true; btn.textContent = 'Yuborilmoqda...';
    const r = await env.yubor({ customer: f.elements.name.value.trim(), phone: f.elements.phone.value, address: home ? f.elements.address.value.trim() : '', note, pickup: !home, zone: home ? draft.zone : '', payment: draft.payment }, ls.map((l) => ({ id: l.id, qty: l.qty, ...(l.v && l.p.variants.length > 1 ? { color: l.v.name } : {}) })));
    sending = false; if (env.gone()) return; btn.disabled = false; btn.textContent = 'Buyurtmani yuborish'; if (!r.ok) return fail(r.text);
    const n = String(r.number ?? Date.now().toString().slice(-5)), o = { n, at: new Date().toISOString(), method: draft.method, address: home ? f.elements.address.value.trim() : '', branch: branch?.name ?? '', payment: payLabel, comment: f.elements.comment.value.trim(), total: total(x), fee: x.f, note: env.xulosa(r, f.elements.phone.value), items: ls.map((l) => { const im = imageOf(l.p, l.variant); return { name: l.p.name, variant: l.v?.name ?? '', qty: l.qty, price: l.p.price, category: l.p.category, image: im ? im.thumb : '', cover: Boolean(im?.cover) }; }) };
    addOrder(o); fresh = n; setMe({ name: f.elements.name.value.trim(), phone: f.elements.phone.value, method: draft.method, branch: draft.branch, zone: draft.zone, payment: draft.payment, address: f.elements.address?.value.trim() || S.me.address });
    draft = null; clearCart(); const after = () => go(`#/buyurtma/${n}`, { replace: true }); r.pay ? env.karta(r, after) : after();
  });
  onChange((k) => { if (k !== 'cart') return; badges(); $$('.card[data-pid]').forEach((c) => { const p = byId(c.dataset.pid), b = $('.add', c); if (p && b) b.outerHTML = quick(p); }); });

  show(0);
  return { again() { load(); footer(); refresh(); } };
}
