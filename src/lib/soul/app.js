/* eslint-disable */
// @ts-nocheck
import { PAGES, card, esc, icon, pageOf, where } from './pages.js';

// Soul Watch saytining o'z mantig'i: sahifa o'tishlari, shisha, filtr, bilak vositasi, savat, buyurtma. Farqi: hammasi o'z qutisida yashaydi, mahsulot va shartlar egasining panelidan keladi (env).
export function mountSoul(env) {
  let e = env.shop();
  const root = env.root, body = root.querySelector('.sw-body'), view = root.querySelector('[data-view]'), nav = env.nav;
  const $ = (s, r = root) => r.querySelector(s), $$ = (s, r = root) => [...r.querySelectorAll(s)], tap = (ms = 8) => navigator.vibrate?.(ms);
  const on = (n, name, fn, o) => { n.addEventListener(name, fn, o); env.off(() => n.removeEventListener(name, fn, o)); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), plain = (s) => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, '');
  const find = (id, i) => { const p = e.items.find((one) => one.id === id), v = p?.variants.find((one) => one.name === i); return v ? { p, v } : null; };

  /* ---------------- qurilmada saqlanadi: savat, sevimlilar, buyurtmalar ---------------- */
  const read = (k, d) => { try { return JSON.parse(env.box.getItem(env.key + k)) ?? d; } catch { return d; } }, list = (k) => { const v = read(k, []); return Array.isArray(v) ? v : []; };
  const write = (k, v) => { try { env.box.setItem(env.key + k, JSON.stringify(v)); } catch { /* xotira yopiq */ } sync(); state?.(); };
  const MAX = 10, same = (a, b) => a.id === b.id && a.color === b.color && (a.size ?? '') === (b.size ?? '');
  const cart = {
    all: () => list('savat').filter((i) => i?.id && i.qty > 0 && find(i.id, i.color)), count: () => cart.all().reduce((s, i) => s + i.qty, 0),
    room: (i) => Math.min(MAX, env.left(i)),
    add(i) { const all = cart.all(), hit = all.find((x) => same(x, i)), room = cart.room(i); if ((hit?.qty ?? 0) >= room) { toast(room ? `Omborda ${room} ta bor` : 'Hozir tugagan', { name: 'close' }); return false; } hit ? hit.qty++ : all.push({ ...i, qty: 1 }); write('savat', all); return true; },
    set(i, qty) { write('savat', cart.all().map((x) => (same(x, i) ? { ...x, qty: Math.min(cart.room(i), qty) } : x)).filter((x) => x.qty > 0)); },
  };
  const favs = { all: () => list('sevimli'), has: (s) => favs.all().includes(s), toggle(s) { const add = !favs.has(s); write('sevimli', add ? [s, ...favs.all()] : favs.all().filter((x) => x !== s)); return add; } };
  let state = null; // joriy sahifaning savat o'zgarganda qayta chiziladigan qismi
  function sync() {
    const n = { cart: cart.count(), fav: favs.all().filter((id) => e.items.some((p) => p.id === id)).length };
    for (const el of $$('[data-count]')) { el.textContent = n[el.dataset.count]; el.hidden = !n[el.dataset.count]; }
    for (const b of $$('[data-fav]')) b.setAttribute('aria-pressed', favs.has(b.dataset.fav));
  }
  on(window, 'storage', () => { sync(); state?.(); });

  /* ---------------- xabarcha ---------------- */
  let timer; env.off(() => clearTimeout(timer));
  function toast(text, { img, tone, action, href, name = 'check' } = {}) {
    const el = $('#toast'), open = $('dialog[open]:modal');
    if (open && el.parentElement !== open) open.append(el); else if (!open && el.parentElement !== body) body.append(el);
    el.innerHTML = `${img ? `<img src="${esc(img)}" alt="" style="background:${tone}">` : `<span class="toast-i">${icon(name, 20)}</span>`}<span>${esc(text)}</span>${href ? `<a href="${href}">${esc(action)}</a>` : ''}`;
    el.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('on'), href ? 4200 : 2400);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; ($('dialog[open]') ?? body).append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok;
    }
  }

  /* ---------------- shisha sinishi (Chromium) ---------------- */
  const chromium = !!navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium'), NS = 'http://www.w3.org/2000/svg';
  let host = null, serial = 0, ro = null;
  function displacement(w, h, bezel) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d'), img = ctx.createImageData(w, h), r = Math.min(w, h) / 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2, qx = Math.max(Math.abs(px) - (w / 2 - r), 0) * Math.sign(px), qy = Math.max(Math.abs(py) - (h / 2 - r), 0) * Math.sign(py), len = Math.hypot(qx, qy) || 1, inside = r - len;
      const t = inside < 0 ? 1 : Math.max(0, 1 - inside / bezel), k = t * t * t, o = (y * w + x) * 4;
      img.data[o] = 127.5 - (qx / len) * k * 127; img.data[o + 1] = 127.5 - (qy / len) * k * 127; img.data[o + 2] = 128; img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0); return c.toDataURL();
  }
  function grind(el) {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight); if (!w || !h || el._l === `${w}x${h}`) return; el._l = `${w}x${h}`; el._f?.remove();
    const f = document.createElementNS(NS, 'filter'); f.id = `sw-lens${env.no}-${++serial}`; el._f = f;
    for (const [k, v] of Object.entries({ filterUnits: 'userSpaceOnUse', x: 0, y: 0, width: w, height: h, 'color-interpolation-filters': 'sRGB' })) f.setAttribute(k, v);
    f.innerHTML = `<feImage href="${displacement(w, h, Math.min(h * 0.42, 26))}" x="0" y="0" width="${w}" height="${h}" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/><feDisplacementMap in="b" in2="m" scale="${Math.min(h, 64)}" xChannelSelector="R" yChannelSelector="G"/>`;
    host.append(f); el.style.setProperty('backdrop-filter', `url(#${f.id}) saturate(1.7) brightness(1.04)`);
  }
  if (chromium && !matchMedia('(prefers-reduced-transparency: reduce)').matches) {
    host = document.createElementNS(NS, 'svg'); host.setAttribute('style', 'position:absolute;width:0;height:0'); host.setAttribute('aria-hidden', 'true'); root.append(host);
    ro = new ResizeObserver((es) => es.forEach((x) => grind(x.target))); env.off(() => { ro.disconnect(); host.remove(); });
  }
  const seen = new Set(), lens = () => { if (!ro) return; for (const el of seen) if (!el.isConnected) { ro.unobserve(el); el._f?.remove(); seen.delete(el); } for (const el of $$('[data-lens]')) if (!seen.has(el)) { seen.add(el); ro.observe(el); } };

  /* ---------------- pastdan chiqadigan oyna ---------------- */
  function openSheet(id) { const d = $(`#${id}`); if (!d || (d.open && d.matches(':modal'))) return; d.style.translate = ''; d.showModal(); if (id === 'qidiruv') q.focus(); }
  const sheets = (where) => { for (const d of $$('dialog.sheet', where)) {
    const head = $('[data-drag]', d); let y0 = null, t0 = 0;
    head.addEventListener('pointerdown', (ev) => { if (ev.target.closest('button') || innerWidth >= 900) return; y0 = ev.clientY; t0 = ev.timeStamp; head.setPointerCapture(ev.pointerId); d.style.transition = 'none'; });
    head.addEventListener('pointermove', (ev) => { if (y0 === null) return; const dy = ev.clientY - y0; d.style.translate = `0 ${dy > 0 ? dy : dy / 6}px`; });
    const end = (ev) => { if (y0 === null) return; const dy = ev.clientY - y0, v = dy / Math.max(1, ev.timeStamp - t0); y0 = null; d.style.transition = ''; d.style.translate = ''; if (ev.type === 'pointerup' && (dy > d.offsetHeight * 0.3 || (v > 0.6 && dy > 30))) d.close(); };
    head.addEventListener('pointerup', end); head.addEventListener('pointercancel', end);
  } };

  on(root, 'click', async (ev) => {
    const t = ev.target, near = (s) => t.closest?.(s); if (env.editing) return;
    const fav = near('[data-fav]'); if (fav) { const add = favs.toggle(fav.dataset.fav); tap(); toast(add ? 'Sevimlilarga qo‘shildi' : 'Sevimlilardan olindi', { name: 'heart' }); return; }
    const back = near('[data-back]'); if (back && !ev.metaKey && !ev.ctrlKey && nav.deep()) { ev.preventDefault(); nav.back(); return; }
    const jump = near('[data-jump]'); if (jump) { $(`#${jump.dataset.jump}`)?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' }); return; }
    const opener = near('[data-sheet]'); if (opener) { if (!env.flat) openSheet(opener.dataset.sheet); return; }
    if (near('[data-install-go]')) { const did = await env.install(); if (did) $$('[data-install]').forEach((el) => { el.hidden = true; }); else if (!env.canAsk()) openSheet('ornatish'); return; }
    if (near('[data-close]')) return near('dialog')?.close();
    if (t.matches?.('dialog.sheet') && t.matches(':modal')) { const r = t.getBoundingClientRect(); if (ev.clientY < r.top || ev.clientY > r.bottom || ev.clientX < r.left || ev.clientX > r.right) t.close(); }
  });

  /* ---------------- qidiruv ---------------- */
  const q = $('#q'), results = $('#q-results');
  q.addEventListener('input', () => {
    const words = plain(q.value).split(/\s+/).filter(Boolean); $('#q-hints').hidden = words.length > 0; if (!words.length) return void (results.innerHTML = '');
    const hits = e.items.map((p) => ({ p, text: plain([p.name, p.kind, p.brand, p.strap, p.short, p.size, ...p.variants.map((v) => v.name)].join(' ')) })).filter(({ text }) => words.every((w) => text.includes(w))).slice(0, 12);
    results.innerHTML = hits.length ? hits.map(({ p }) => { const v = p.variants.find((x) => x.name && words.some((w) => plain(x.name).includes(w))) ?? p.variants[0]; return `<a class="row" href="${linkOf(p, v)}"><img src="${esc(v.thumb)}" alt="" style="background:${v.tone}" width="56" height="64"><span><strong>${esc(p.name)}</strong><small>${esc(v.name)}</small></span><b>${p.price ? e.money(p.price) : ''}</b></a>`; }).join('') : '<p class="muted">Bunday soat topilmadi. Boshqa so‘z bilan urinib ko‘ring.</p>';
  });
  q.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); $('a', results)?.click(); } });
  const linkOf = (p, v) => `#/soat/${encodeURIComponent(p.id)}${v.name ? `?rang=${encodeURIComponent(v.name)}` : ''}`;

  /* ---------------- bilak vositasi ---------------- */
  const PX = 4.7, C = 220, armPath = (h) => `M-10 ${C - h * 1.2}C140 ${C - h * 1.1} 210 ${C - h} 320 ${C - h}S520 ${C - h * 1.03} 610 ${C - h * 1.22}V${C + h * 1.14}C520 ${C + h * 1.02} 420 ${C + h} 320 ${C + h}S140 ${C + h * 1.12} -10 ${C + h * 1.22}Z`;
  const verdict = (mm, cm) => { const k = mm / (cm * 3.3); return k < 0.5 ? 'Kichik va nafis turadi' : k <= 0.74 ? 'Bilagingizga mos' : k <= 0.84 ? 'Yirikroq ko‘rinadi' : 'Bilagingizga katta'; };
  let worn = null;
  function wrists() {
    worn = null; const box = $('[data-wrist]'); if (!box) return; const items = JSON.parse(box.dataset.items), input = $('.range', box); let it = items[0]; input.value = read('bilak', 16);
    const draw = () => {
      const cm = +input.value, h = (cm * 10 * 0.33 * PX) / 2, u = it.unit * PX; for (const p of $$('[data-arm]', box)) p.setAttribute('d', armPath(h));
      const img = $('[data-watch]', box); img.setAttribute('href', it.src); for (const [k, v] of Object.entries({ x: 300 - 300 * u, y: C - 380 * u, width: 600 * u, height: 760 * u })) img.setAttribute(k, v.toFixed(1));
      $('[data-case]', box).setAttribute('r', (it.r * u * 1.12).toFixed(1)); const top = it.r * u * 0.8, half = (y) => it.sw * u * (1 + ((it.taper - 1) * Math.max(0, y / u - 60)) / 330), side = (s) => `M${300 - half(h)} ${C + s * h}H${300 + half(h)}L${300 + half(top)} ${C + s * top}H${300 - half(top)}Z`;
      $('[data-strap-shade]', box).setAttribute('d', h > top ? side(-1) + side(1) : ''); $('[data-cm]', box).textContent = `${String(cm).replace('.', ',')} sm`; $('[data-verdict]', box).textContent = `${String(it.mm).replace('.', ',')} mm: ${verdict(it.mm, cm)}`; input.style.setProperty('--fill', `${((cm - 13) / 8) * 100}%`);
    };
    input.addEventListener('input', draw); input.addEventListener('change', () => write('bilak', +input.value));
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-pick]'); if (!b || env.editing) return; it = items[b.dataset.pick]; for (const x of $$('[data-pick]', box)) x.setAttribute('aria-pressed', x === b); const open = $('[data-open]', box); if (open) open.setAttribute('href', `#/soat/${encodeURIComponent(it.id)}`); draw(); });
    worn = (src) => { if (src) { it = { ...it, src }; draw(); } }; draw();
  }

  /* ---------------- sahifalar ---------------- */
  let pageOff = []; const leave = () => { while (pageOff.length) pageOff.pop()(); }; env.off(leave);
  const ON = {
    bosh() {
      const watch = $('.hero-watch'), label = $('[data-clock]'); if (!watch) return; const now = () => new Date(Date.now() + 5 * 3600e3);
      const set = () => { const d = now(), sec = d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds() + d.getUTCMilliseconds() / 1000; watch.style.setProperty('--s', `${-(sec % 60)}s`); watch.style.setProperty('--m', `${-(sec % 3600)}s`); watch.style.setProperty('--h', `${-(sec % 43200)}s`); watch.classList.add('live'); }, text = () => (label.textContent = now().toISOString().slice(11, 16));
      set(); text(); const id = setInterval(text, 5000), look = () => document.hidden || (set(), text()); document.addEventListener('visibilitychange', look); pageOff.push(() => { clearInterval(id); document.removeEventListener('visibilitychange', look); }); wrists();
    },
    katalog(to) {
      const form = $('#filtr-form'), grid = $('[data-grid]'), cards = $$('.card', grid), price = form.elements.namedItem('narx'), seg = $('.seg'), size = (mm) => (mm <= 32 ? 'kichik' : mm < 40 ? 'orta' : 'katta'), fields = [...form.elements];
      const kinds = $$('.seg input'); for (const el of [...fields, ...kinds]) { if (el.type === 'checkbox') el.checked = to.q.getAll(el.name).includes(el.value); if (el.type === 'radio' && to.q.get(el.name) === el.value) el.checked = true; } if (price && to.q.has('narx')) price.value = to.q.get('narx');
      const apply = (push = true) => {
        const f = new FormData(form), max = price ? +price.value : Infinity, all = !price || max >= +price.max, kim = f.get('kim'), sort = f.get('saralash'), [tasma, rang, olcham] = ['tasma', 'rang', 'olcham'].map((k) => f.getAll(k)); let n = 0;
        for (const c of cards) { const d = c.dataset, ok = (!kim || d.kim === kim) && (!tasma.length || tasma.includes(d.tasma)) && (!rang.length || d.rang.split(' ').some((r) => rang.includes(r))) && (!olcham.length || (d.mm && olcham.includes(size(+d.mm)))) && (all || (+d.narx > 0 && +d.narx <= max)); c.hidden = !ok; if (ok) n++; }
        const cheap = (c) => +c.dataset.narx || Infinity, by = { yangi: (a, b) => +b.dataset.yangi - +a.dataset.yangi, arzon: (a, b) => (cheap(a) === cheap(b) ? 0 : cheap(a) - cheap(b)), qimmat: (a, b) => +b.dataset.narx - +a.dataset.narx }[sort]; grid.append(...(by ? [...cards].sort(by) : cards));
        const active = tasma.length + rang.length + olcham.length + (all ? 0 : 1) + (sort ? 1 : 0), badge = $('[data-filters]'); badge.textContent = active; badge.hidden = !active; $('[data-found]').textContent = `${n} ta soat`; $('[data-show]').textContent = n ? `${n} ta soatni ko‘rsatish` : 'Yopish'; $('[data-empty]', view).hidden = n > 0;
        if (price) { $('[data-price]').textContent = `${e.money(max)}gacha`; price.style.setProperty('--fill', `${((max - +price.min) / (+price.max - +price.min)) * 100}%`); } if (seg) seg.style.setProperty('--at', kinds.findIndex((i) => i.checked));
        const u = new URLSearchParams(); if (kim) u.set('kim', kim); for (const [k, v] of Object.entries({ tasma, rang, olcham })) v.forEach((x) => u.append(k, x)); if (!all) u.set('narx', max); if (sort) u.set('saralash', sort); if (push) nav.set(`#/katalog${u.size ? `?${u}` : ''}`);
      };
      view.addEventListener('change', changed); function changed(ev) { if (ev.target.form === form) { tap(5); apply(); } } pageOff.push(() => view.removeEventListener('change', changed));
      price?.addEventListener('input', () => apply(false)); form.addEventListener('reset', () => setTimeout(() => { if (kinds[0]) kinds[0].checked = true; apply(); })); form.addEventListener('submit', (ev) => ev.preventDefault());
      apply(false); if (seg?.dataset.many !== undefined) kinds.find((i) => i.checked)?.closest('label').scrollIntoView({ inline: 'center', block: 'nearest' }); requestAnimationFrame(() => seg?.classList.add('ready'));
    },
    soat(to) {
      const p = e.items.find((one) => one.id === to.key); if (!p) return; const pdp = $('.pdp'), shots = $('[data-shots]'), pager = $('[data-pager]'), add = $('[data-add]'); let now = null, dots = [];
      const size = () => $('.sizes input:checked')?.value ?? '', pick = () => ({ id: p.id, color: now.name, size: size() });
      const stock = () => { const ok = env.left(pick()) > 0; add.disabled = !ok; add.textContent = ok ? 'Savatga' : 'Tugagan'; $('.quick-btn').hidden = !ok; };
      function select(v, scroll = true) {
        const changed = now && now !== v; now = v; pdp.style.setProperty('--tone', v.tone); pdp.style.setProperty('--deep', v.deep); for (const s of ['[data-vname]', '[data-vname2]', '[data-vname3]']) $(s).textContent = v.name;
        shots.innerHTML = v.shots.map((src, i) => `<img class="shot${i ? ' shot-d' : ''}${v.cut ? '' : ' photo'}" src="${esc(src)}" alt="${esc([p.name, v.name].filter(Boolean).join(', '))}${i ? ', yaqindan' : ''}" width="${i ? 1000 : 1050}" height="${i ? 1267 : 1330}" fetchpriority="${i ? 'low' : 'high'}">`).join('');
        pager.innerHTML = v.shots.map((_, i) => `<button type="button" aria-label="${i + 1}-rasm"${i ? '' : ' aria-current="true"'}></button>`).join(''); pager.hidden = v.shots.length < 2; dots = $$('button', pager);
        const im = $('[data-qimg]'); im.src = v.thumb; im.style.background = v.tone; stock(); $(`input[name=rang][value="${p.variants.indexOf(v)}"]`).checked = true;
        if (changed) { if (scroll) shots.scrollTo({ left: 0 }); nav.set(linkOf(p, v)); } worn?.(v.cut ? v.shots[0] : '');
      }
      wrists(); select(p.variants.find((v) => v.name && v.name === to.q.get('rang')) ?? p.variants.find((v) => v.stock) ?? p.variants[0], false);
      $('.variants').addEventListener('change', (ev) => { tap(5); select(p.variants[+ev.target.value]); }); $('.sizes')?.addEventListener('change', () => { tap(5); stock(); });
      add.addEventListener('click', () => { if (!cart.add(pick())) return; tap(12); toast(`${p.name} savatga qo‘shildi`, { img: now.thumb, tone: now.tone, href: '#/savat', action: 'Savat' }); });
      $('[data-share]').addEventListener('click', async () => { const url = env.live ? `${location.origin}${location.pathname}${linkOf(p, now)}` : location.href; if (navigator.share) return navigator.share({ title: `${p.name}, ${e.name}`, url }).catch(() => {}); toast((await copy(url)) ? 'Havola nusxalandi' : 'Havolani nusxalab bo‘lmadi'); });
      shots.addEventListener('scroll', () => { const at = Math.round(shots.scrollLeft / shots.clientWidth); dots.forEach((d, i) => (i === at ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'))); }, { passive: true });
      pager.addEventListener('click', (ev) => { const i = dots.indexOf(ev.target.closest('button')); if (i >= 0) shots.scrollTo({ left: i * shots.clientWidth, behavior: 'smooth' }); });
      form($('form[data-order]'), pick);
    },
    savat() {
      const box = $('[data-cart]');
      state = () => {
        const rows = cart.all().map((i) => ({ ...i, ...find(i.id, i.color) }));
        box.innerHTML = rows.map((i, k) => { const { p, v, qty } = i, room = cart.room(i), href = linkOf(p, v), sum = env.price(i) * qty; return `<article class="line" data-k="${k}"><a class="line-img card-media" href="${href}" style="--tone:${v.tone}" aria-label="${esc(p.name)}"><img class="${v.cut ? '' : 'photo'}" src="${esc(v.thumb)}" alt="" width="480" height="608"></a>
          <div class="line-b"><div class="line-t"><h2><a href="${href}">${esc(p.name)}</a></h2><b>${sum ? e.money(sum) : 'Narxini so‘rang'}</b></div><p class="muted">${esc([v.name, i.size].filter(Boolean).join(', '))}</p>${room >= qty ? '' : `<p class="err">${room ? `Omborda ${room} ta bor` : 'Tugagan, buyurtma uchun olib tashlang'}</p>`}
          <div class="line-f"><div class="stepper"><button type="button" data-d="-1" aria-label="Kamaytirish"${qty <= 1 ? ' disabled' : ''}>${icon('minus', 18)}</button><output>${qty}</output><button type="button" data-d="1" aria-label="Ko‘paytirish"${qty >= room ? ' disabled' : ''}>${icon('plus', 18)}</button></div><button class="line-x" type="button" data-d="-99">Olib tashlash</button></div></div></article>`; }).join('');
        const n = rows.reduce((s, r) => s + r.qty, 0); $('[data-empty]', view).hidden = n > 0; $('[data-summary]').hidden = !n; $('[data-n]').textContent = `(${n})`; for (const el of $$('[data-total]')) el.textContent = total(rows);
      }; state();
      box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b) return; const k = b.closest('.line').dataset.k, i = cart.all()[k], qty = Math.max(0, i.qty + +b.dataset.d); cart.set(i, qty); tap(5); if (!qty) toast('Savatdan olindi', { name: 'bag' }); else $(`.line[data-k="${k}"] [data-d="${b.dataset.d}"]`, box)?.focus(); });
    },
    buyurtma() {
      const rows = cart.all().map((i) => ({ ...i, ...find(i.id, i.color) })); if (!rows.length) return nav.swap('#/savat');
      $('[data-lines]').innerHTML = rows.map((i) => `<div class="row row-static"><img src="${esc(i.v.thumb)}" alt="" width="56" height="64" style="background:${i.v.tone}"><span><strong>${esc(i.p.name)}</strong><small>${esc([i.v.name, i.size, i.qty > 1 ? `${i.qty} dona` : ''].filter(Boolean).join(', '))}</small></span><b>${env.price(i) ? e.money(env.price(i) * i.qty) : 'Narxini so‘rang'}</b></div>`).join(''); form($('form[data-order]'));
    },
    sevimlilar() { const grid = $('[data-favs]'), cards = $$('.card', grid); state = () => { const all = favs.all(); for (const c of cards) { const i = all.indexOf(c.dataset.slug); c.hidden = i < 0; c.style.order = i; } $('[data-empty]', view).hidden = cards.some((c) => !c.hidden); }; state(); grid.classList.add('ready'); },
    holat(to) {
      const box = $('[data-list]'), date = (t) => new Date(t + 5 * 36e5).toISOString().replace(/^(\d+)-(\d+)-(\d+)T(\d+:\d+).*/, '$3.$2.$1, $4'), all = list('buyurtmalar'); $('[data-empty]', view).hidden = all.length > 0;
      box.innerHTML = all.map((o) => `<article class="order ok"><div class="order-h"><span class="order-i">${icon('check', 26)}</span><div><h2>Buyurtma qabul qilindi</h2><p class="order-n">№${esc(o.number)}</p><p class="muted">${esc(o.said || `${o.phone} raqamiga bog‘lanamiz.`)}</p></div></div>
        <ul>${o.lines.map((l) => `<li><span>${esc(l.name)}${+l.qty > 1 ? ` × ${+l.qty}` : ''}</span><b>${l.sum ? e.money(l.sum) : 'Kelishiladi'}</b></li>`).join('')}${o.total ? `<li class="t"><span>Jami</span><b>${e.money(o.total)}</b></li>` : ''}</ul><p class="muted small">${date(o.at)}</p></article>`).join('');
      if (to.q.has('yangi')) $('h1', view).focus({ preventScroll: true });
    },
    yordam() {},
  };
  const total = (rows) => { const sum = rows.reduce((s, r) => s + env.price(r) * r.qty, 0); return sum ? e.money(sum) : 'Kelishiladi'; };

  /* ---------------- buyurtma ---------------- */
  const digits = (s) => { let d = s.replace(/\D/g, ''); if (d.length > 9 && d.startsWith('998')) d = d.slice(3); return d.slice(0, 9); }, pretty = (d) => [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ');
  function form(el, one) {
    const quick = Boolean(one), f = el.elements, saved = read('aloqa', {}), self = () => !quick && (f.usul ? f.usul.value === 'olib' : !e.delivery), zone = () => (e.zoned && !self() ? f.region?.value ?? '' : ''); let promo = null, busy = false;
    for (const k of ['name', 'phone', 'region', 'address']) if (f[k] && saved[k]) f[k].value = saved[k];
    const check = () => { const x = {}; if (f.name.value.trim().length < 2) x.name = 'Ismingizni yozing'; if (!/^[1-9]\d{8}$/.test(digits(f.phone.value))) x.phone = 'Raqamni to‘liq yozing: 9 ta raqam'; if (f.region && !self()) { if (!f.region.value) x.region = 'Hududni tanlang'; if (f.address.value.trim().length < 4) x.address = 'Manzilni yozing'; } return x; };
    const show = (errors, focus = true) => { for (const p of $$('[data-err]', el)) { const key = p.dataset.err, input = f[key]; p.textContent = errors[key] ?? ''; if (input?.setAttribute) { errors[key] ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid'); p.id ||= `err-${key}-${el.dataset.order}`; input.setAttribute('aria-describedby', p.id); } } if (focus) $('[aria-invalid=true]', el)?.focus(); };
    const basket = () => (quick ? [{ ...one(), qty: 1 }] : cart.all()), goods = () => basket().reduce((s, i) => s + env.price(i) * i.qty, 0);
    const bill = () => {
      if (quick) return; const b = env.bill(goods(), self(), promo, zone()), extra = $('[data-extra]', el), where = $('[data-where]', el), shop = $('[data-shop]', el); if (where) where.hidden = self(); if (shop) shop.hidden = !self();
      extra.hidden = !b.extra.length; extra.innerHTML = b.extra.map((x) => `<div><dt>${esc(x.name)}</dt><dd>${x.price ? e.money(x.price) : esc(x.meta)}</dd></div>`).join(''); $('[data-total]', el).textContent = goods() ? e.money(b.total) : 'Kelishiladi'; const pn = $('[data-paynote]', el); if (pn) pn.hidden = f.payment.value === 'hozir';
    };
    bill(); el.addEventListener('change', () => { bill(); });
    f.phone.addEventListener('input', (ev) => { if (!ev.inputType?.startsWith('delete')) f.phone.value = pretty(digits(f.phone.value)); });
    el.addEventListener('focusout', (ev) => { const p = $(`[data-err="${ev.target.name}"]`, el); if (p?.textContent && ev.target.name !== 'kod') p.textContent = check()[ev.target.name] ?? ''; if (p && !p.textContent) ev.target.removeAttribute('aria-invalid'); });
    $('[data-kod]', el)?.addEventListener('click', async () => { const x = await env.promo(f.kod.value, digits(f.phone.value), goods()); promo = x.promo ?? null; $('[data-err=kod]', el).textContent = x.problem ?? ''; if (promo) toast('Promokod qo‘llandi'); bill(); });
    el.addEventListener('submit', async (ev) => {
      ev.preventDefault(); if (busy) return; const errors = check(); show(errors); if (Object.keys(errors).length) return tap(30);
      const items = basket(), short = items.find((i) => env.left(i) < i.qty); if (short) return show({ items: `${find(short.id, short.color).p.name}: omborda ${env.left(short)} ta bor.` }, false);
      if (!quick && !self() && goods() && goods() < e.min) return show({ items: `Yetkazib berish ${e.money(e.min)}dan boshlanadi.` }, false);
      const contact = { ...saved, name: f.name.value.trim(), phone: pretty(digits(f.phone.value)), ...(quick || self() ? {} : { region: f.region.value, address: f.address.value.trim() }) }; write('aloqa', contact);
      const btn = $('[type=submit]', el), b = quick ? null : env.bill(goods(), self(), promo, zone()), way = f.payment?.value ?? 'naqd'; busy = true; btn.disabled = true; btn.classList.add('busy');
      const r = await env.send({ quick, customer: contact.name, phone: contact.phone, self: self(), zone: zone(), address: quick || self() ? '' : [e.zoned ? '' : contact.region, contact.address].filter(Boolean).join(', '), note: quick ? '' : f.note.value.trim(), payment: way, promo }, items);
      if (env.gone()) return; busy = false; btn.disabled = false; btn.classList.remove('busy'); if (!r.ok) return show({ items: r.text }, false);
      const lines = [...items.map((i) => { const { p, v } = find(i.id, i.color); return { name: [p.name, v.name, i.size].filter(Boolean).join(', '), qty: i.qty, sum: env.price(i) * i.qty }; }), ...(b?.extra ?? []).map((x) => ({ name: x.name, qty: 1, sum: x.price }))];
      write('buyurtmalar', [{ number: r.number, at: Date.now(), phone: `+998 ${contact.phone}`, said: env.said(r, `+998 ${contact.phone}`), lines, total: b && goods() ? b.total : goods() }, ...list('buyurtmalar')].slice(0, 10)); if (!quick) write('savat', []);
      tap(20); $('dialog[open]:modal')?.close(); const done = () => nav.swap('#/holat?yangi=1'); r.pay ? env.card(r, done) : done();
    });
  }

  /* ---------------- yo'l: ilovadek o'tishlar ---------------- */
  let here = null; const TABS = ['bosh', 'katalog', 'sevimlilar', 'savat'], depth = (to) => (TABS.includes(to.at) ? 0 : 1), spots = new Map();
  const kindOf = (a, b) => { const d = depth(b) - depth(a); return d > 0 ? 'push' : d < 0 ? 'pop' : depth(b) ? 'push' : 'tab'; };
  function draw(to, first) {
    leave(); state = null; const [, tab, cls, foot] = PAGES[to.at]; if (!first) view.innerHTML = pageOf(e, to);
    body.className = `sw-body ${cls}`; $('.dock').hidden = cls.includes('bare'); $('.foot').className = foot === 'all' ? 'foot' : 'foot foot-desktop'; const tabs = $$('[data-tab]'), at = tabs.findIndex((t) => t.dataset.tab === tab);
    tabs.forEach((t, i) => (i === at ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'))); $('.tabs').style.setProperty('--at', Math.max(at, 0)); $('.tab-thumb').hidden = at < 0;
    if (env.live) document.title = to.at === 'bosh' ? e.name : `${$('h1', view)?.textContent ?? ''}, ${e.name}`; ON[to.at](to); sheets(view); $$('[data-install]').forEach((el) => { el.hidden = !env.installs(); }); sync(); lens(); if (env.editing) env.edit(view);
  }
  const shared = (to, from) => { const id = to.at === 'soat' ? to.key : from.at === 'soat' ? from.key : ''; if (!id) return []; const el = $$('.stage,.card:not([hidden])').filter((x) => x.dataset.slug === id).map((x) => (x.matches('.stage') ? x : $('.card-media', x))).find((x) => { const r = x.getBoundingClientRect(); return r.height && r.bottom > 0 && r.top < innerHeight; }); if (!el) return []; const all = [el, $('.pdp-info')]; el.style.viewTransitionName = 'stage'; if (all[1]) all[1].style.viewTransitionName = 'panel'; return all; };
  function road() {
    $('#toast').classList.remove('on'); const to = where(nav.now()), from = here, back = nav.wentBack(); $$('dialog[open]').forEach((d) => { if (d.matches(':modal')) d.close(); }); if (from) spots.set(from.hash, nav.at()); here = { ...to, hash: nav.now() };
    const swap = () => { draw(to, false); nav.to(back ? spots.get(here.hash) ?? 0 : 0); }; if (!from) { if (to.at === 'bosh') draw(to, true); else { draw(to, false); nav.to(0); } return; }
    if (!env.live || !document.startViewTransition || calm.matches) return swap(); const old = shared(to, from); let next = [];
    const run = () => { old.forEach((x) => x && (x.style.viewTransitionName = '')); swap(); next = shared(to, from); }; let vt; try { vt = document.startViewTransition({ update: run, types: [back && kindOf(from, to) === 'push' && from.at !== to.at ? 'pop' : kindOf(from, to)] }); } catch { vt = document.startViewTransition(run); }
    const off = () => next.forEach((x) => x && (x.style.viewTransitionName = '')); vt.finished.then(off, off); vt.ready.catch(() => {});
  }
  nav.on(road); sheets(body); road();
  return { again() { e = env.shop(); const y = nav.at(); draw(where(nav.now()), false); if (env.live) nav.to(y); } };
}
