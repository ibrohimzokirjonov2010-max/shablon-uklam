/* eslint-disable */
// @ts-nocheck
// Almaz Silver saytining o'z mantig'i: suyuq panel, katalog, mahsulot varag'i, o'lchov, 3D ism yozish, savat. Farqi: hamma narsa o'z qutisida yashaydi,
// mahsulot, narx va shartlar egasining panelidan keladi (env), buyurtma panelga yuboriladi.
export function mountAlmaz(env) {
  const nav = env.nav, on = (n, name, fn, o) => { n.addEventListener(name, fn, o); env.off(() => n.removeEventListener(name, fn, o)); }, kuzat = fn => { const k = new ResizeObserver(fn); env.off(() => k.disconnect()); return k; };
  const bol = s => { const i = s.indexOf('-'); return i < 0 ? [s, ''] : [s.slice(0, i), (() => { try { return decodeURIComponent(s.slice(i + 1)); } catch { return s.slice(i + 1); } })()]; };
  const D = env.dokon(), Y = env.yozuv; let TUR = env.turkumlar(), M = env.mahsulotlar();
  const $ = (s, r = env.root) => r.querySelector(s), $$ = (s, r = env.root) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const sokin = matchMedia('(prefers-reduced-motion: reduce)');
  const keng = matchMedia('(min-width: 900px)');
  const xotira = {
    ol(k, d) { try { return JSON.parse(env.box.getItem(env.key + k)) ?? d; } catch { return d; } },
    yoz(k, v) { try { env.box.setItem(env.key + k, JSON.stringify(v)); } catch { /* maxfiy rejim */ } }
  };
  const rasm = f => f || '/almaz/plain.webp';
  const pul = env.pul;
  const narx = m => env.tugadi(m.id) ? 'Tugagan' : m.narx > 0 ? (m.eski ? `<s>${pul(m.eski)}</s> ` : '') + pul(m.narx) + (m.dan ? ' dan' : '') : 'Narxini so‘rang';
  const olchamlar = []; for (let o = Y.olchamlar[0]; o <= Y.olchamlar[1]; o += .5) olchamlar.push(o);
  const oy = o => String(o).replace('.', ',');
  const tel = D.tel;

  /* ---------------- do'kon ma'lumotlarini joylash ---------------- */
  $$('[data-d]').forEach(e => { if (D[e.dataset.d]) e.textContent = D[e.dataset.d]; });
  $$('[data-tel]').forEach(e => { e.href = 'tel:' + tel; });
  if ($('#xarita')) $('#xarita').href = D.xarita; $('#dm').href = 'https://ig.me/m/' + D.instagram; $('#fikr').href = `https://www.instagram.com/${D.instagram}/`;
  if (D.ishVaqti) { $('#ish-vaqti').textContent = D.ishVaqti; $('#ish-vaqti').hidden = false; }
  if (D.telegram) { $('#tg').href = 'https://t.me/' + D.telegram; $('#tg-qator').hidden = false; }

  /* ---------------- xabarcha ---------------- */
  const xabarEl = $('#xabar'); let xT;
  function xabar(m) {
    xabarEl.textContent = m; xabarEl.hidden = false; clearTimeout(xT);
    if (!sokin.matches) xabarEl.animate([{ transform: 'translateY(-90px) scale(.8)' }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.2,1.3,.4,1)' });
    xT = setTimeout(() => { xabarEl.hidden = true; }, 2200);
  }

  /* ---------------- pastki panel: suyuq tomchi ---------------- */
  const panel = $('#panel'), tomchi = $('.tomchi', panel), tablar = $$('a', panel).filter(t => !t.hidden);
  let faolTab = tablar[0], x = 0, v = 0, w = 80, nx = 0, nw = 80, bos = 0, ushlab = false, kadr = 0, oxirgi = 0, tayyor = false;
  function mos(t = faolTab) { nx = t.offsetLeft; nw = t.offsetWidth; if (!tayyor || sokin.matches) { x = nx; w = nw; v = 0; tayyor = nw > 0; } yur(); }
  function yur() { if (!kadr) { oxirgi = performance.now(); kadr = requestAnimationFrame(qadam); } }
  function qadam(t) {
    kadr = 0; let n = Math.max(1, Math.min(6, Math.round((t - oxirgi) / 8.33))); oxirgi = t;
    while (n--) { v += (nx - x) * (ushlab ? .16 : .052); v *= ushlab ? .62 : .80; x += v; w += (nw - w) * .12; bos += ((ushlab ? 1 : 0) - bos) * .14; }
    const chuz = Math.min(Math.abs(v) / 34, .34);
    tomchi.style.width = w + 'px';
    tomchi.style.transform = `translate3d(${x.toFixed(2)}px,0,0) scale(${(1 + chuz + bos * .10).toFixed(4)},${(1 - chuz * .38 + bos * .16).toFixed(4)})`;
    panel.style.setProperty('--nur', (-28 + (x / Math.max(1, panel.offsetWidth)) * 60).toFixed(1) + 'deg');
    if (ushlab || Math.abs(v) > .02 || Math.abs(nx - x) > .1 || Math.abs(nw - w) > .1 || bos > .01) kadr = requestAnimationFrame(qadam);
    else { x = nx; w = nw; tomchi.style.width = w + 'px'; tomchi.style.transform = `translate3d(${x}px,0,0)`; }
  }
  const yaqin = px => tablar.reduce((a, b) => Math.abs(b.offsetLeft + b.offsetWidth / 2 - px) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - px) ? b : a);
  let bx = 0, surildi = false;
  panel.addEventListener('pointerdown', e => { if (e.button) return; bx = e.clientX; surildi = false; ushlab = e.pointerType !== 'mouse'; if (ushlab) { const t = e.target.closest('a'); if (t) { nx = t.offsetLeft; nw = t.offsetWidth; } yur(); } });
  panel.addEventListener('pointermove', e => {
    if (!e.buttons) return; if (!surildi && Math.abs(e.clientX - bx) < 7) return;
    if (!surildi) { surildi = ushlab = true; panel.setPointerCapture(e.pointerId); }
    const q = panel.getBoundingClientRect(), px = (e.clientX - q.left) * (panel.offsetWidth / q.width || 1); nx = Math.max(4, Math.min(panel.offsetWidth - nw - 4, px - nw / 2)); yur();
  });
  const qoyib = e => {
    if (!ushlab && !surildi) return; ushlab = false;
    if (surildi && e.type === 'pointerup') { const t = yaqin((e.clientX - panel.getBoundingClientRect().left) * (panel.offsetWidth / panel.getBoundingClientRect().width || 1)); if (t.hash === nav.now()) mos(t); else nav.go(t.hash); }
    else mos(); yur();
  };
  panel.addEventListener('pointerup', qoyib); panel.addEventListener('pointercancel', qoyib);
  panel.addEventListener('click', e => {
    if (surildi) { e.preventDefault(); surildi = false; return; }
    const t = e.target.closest('a'); if (t && t === faolTab) { e.preventDefault(); if (t.hash === '#katalog' && nav.now() !== '#katalog') nav.go('#katalog'); nav.up(); }
  });
  kuzat(() => mos()).observe(panel); document.fonts?.ready.then(() => mos());

  /* ---------------- oynaning sinishi (Chromium). Safari CSS oynasida qoladi ---------------- */
  const chromium = !!navigator.userAgentData?.brands?.some(b => /Chromium/.test(b.brand));
  if (chromium && !matchMedia('(prefers-reduced-transparency: reduce)').matches) {
    let nomer = 0;
    const linza = el => {
      const W = Math.round(el.offsetWidth), H = Math.round(el.offsetHeight); if (!W || !H || el._l === W + 'x' + H) return; el._l = W + 'x' + H;
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), im = g.createImageData(W, H), r = Math.min(W, H) / 2, qir = Math.min(20, r * .78);
      for (let y = 0, i = 0; y < H; y++) for (let q = 0; q < W; q++, i += 4) {
        const px = q + .5 - W / 2, py = y + .5 - H / 2, ax = Math.max(Math.abs(px) - (W / 2 - r), 0), ay = Math.max(Math.abs(py) - (H / 2 - r), 0), l = Math.hypot(ax, ay), d = r - l;
        let k = d < qir ? (1 - Math.max(0, d) / qir) : 0; k = k * k * (3 - 2 * k) * .5 + k * k * .5;
        im.data[i] = 128 - (l ? Math.sign(px) * ax / l : 0) * k * 127; im.data[i + 1] = 128 - (l ? Math.sign(py) * ay / l : 0) * k * 127; im.data[i + 2] = 128; im.data[i + 3] = 255;
      }
      g.putImageData(im, 0, 0); const id = 'az-linza' + env.no + '-' + (++nomer);
      $('#linzalar').insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${W}" height="${H}" result="x"/><feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b"/><feDisplacementMap in="b" in2="x" scale="46" xChannelSelector="R" yChannelSelector="G"/></filter>`);
      if (el._f) $('#' + el._f)?.remove(); el._f = id;
      el.style.backdropFilter = `url(#${id}) saturate(1.8) brightness(1.08)`;
    };
    const lo = kuzat(es => es.forEach(e => linza(e.target))); $$('[data-linza]').forEach(e => lo.observe(e));
  }

  /* ---------------- oyna ostidagi fonga moslashadi (och / to'q) ---------------- */
  const ochlar = $$('.kumush, .parvarish'), tepa = $('.tepa'); let fonK = 0;
  function fon() {
    fonK = 0; const q = ochlar.map(e => e.getBoundingClientRect()).filter(r => r.height);
    for (const el of [panel, tepa]) { const r = el.getBoundingClientRect(), o = r.top + r.height / 2; el.classList.toggle('oq', q.some(k => k.top < o && k.bottom > o)); }
  }
  const fonSor = () => { fonK ||= requestAnimationFrame(fon); };
  on(document, 'scroll', fonSor, { passive: true, capture: true }); on(window, 'resize', fonSor);

  /* ---------------- sahifalar ---------------- */
  const sahifalar = Object.fromEntries($$('.sahifa').map(s => [s.id.slice(2), s])), joy = {}; let hozir = null, uzuk = null;
  function yol() {
    const [s, f] = bol(nav.now().replace(/^#/, '') || 'bosh'), nom = sahifalar[s] && !(s === 'ism' && !env.yozadi()) ? s : 'bosh';
    if (nom === 'katalog') { filtr = TUR.some(t => t.id === f) ? f : ''; katalog(); }
    if (hozir === nom) { if (nom === 'katalog') nav.to(0); return; }
    const avval = hozir, el = sahifalar[nom]; if (avval) joy[avval] = nav.at();
    Object.values(sahifalar).forEach(k => { k.hidden = k !== el; }); hozir = nom;
    tablar.forEach(t => { const on = t.hash === '#' + nom; on ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'); if (on) faolTab = t; }); mos();
    if (env.live) document.title = nom === 'bosh' ? D.nom : el.dataset.nom + ', ' + D.nom;
    if (avval) nav.to(nom === 'bosh' ? joy[nom] || 0 : 0);
    if (avval && !sokin.matches) el.animate([{ opacity: 0, transform: 'translateY(14px) scale(.992)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    if (avval) $('h1[tabindex]', el)?.focus({ preventScroll: true });
    nom === 'ism' ? ustaxona() : uzuk?.ochir(); if (nom === 'savat') savatChiz(); fonSor();
  }

  /* ---------------- katalog ---------------- */
  let filtr = '';
  const karta = (m, i) => `<button type="button" class="karta" data-m="${esc(m.id)}"><span class="karta-rasm"><img src="${esc(rasm(m.rasm))}" width="800" height="1000" alt="" ${i > 3 ? 'loading="lazy"' : ''} decoding="async"></span><b>${esc(m.nom)}</b><small>${narx(m)}</small></button>`;
  const oddiy = s => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, '').replace(/[ёэ]/g, 'e');
  function katalog() {
    const q = oddiy($('#qidir').value.trim()), tn = Object.fromEntries(TUR.map(t => [t.id, t.nom]));
    const r = M.filter(m => (!filtr || m.turkum === filtr) && (!q || q.split(/\s+/).every(s => oddiy(`${m.nom} ${tn[m.turkum]} ${m.matn}`).includes(s))));
    const kat = !filtr && !q;
    $('#tor').innerHTML = r.map((m, i) => `<div${kat && m.katta ? ' class="katta"' : ''}>${karta(m, i)}</div>`).join('') || '<p class="topilmadi">Bunday mahsulot topilmadi. Boshqa so‘z bilan qidiring yoki bizga yozing.</p>';
    $('#chiplar').innerHTML = [{ id: '', nom: 'Hammasi' }, ...TUR].map(t => `<button type="button" data-f="${esc(t.id)}" aria-pressed="${t.id === filtr}">${esc(t.nom)}</button>`).join('');
  }
  $('#qidir').addEventListener('input', katalog);
  $('#chiplar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset.f, chap = $('#chiplar').scrollLeft; nav.go(f ? '#katalog-' + f : '#katalog'); requestAnimationFrame(() => { $('#chiplar').scrollLeft = chap; $(`#chiplar [data-f="${CSS.escape(f)}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: sokin.matches ? 'auto' : 'smooth' }); $(`#chiplar [data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }); });
  const boshChiz = () => { $('#turkumlar').innerHTML = TUR.map(t => `<a href="#katalog-${esc(t.id)}"><img src="${esc(rasm(t.rasm))}" width="800" height="1000" alt="" decoding="async"><b>${esc(t.nom)}</b></a>`).join('');
  $('#lenta').innerHTML = env.lenta.map(i => M.find(m => m.id === i)).concat(M).filter((m, i, a) => m && a.indexOf(m) === i).slice(0, 7).map(m => karta(m, 9)).join(''); };
  boshChiz();
  on(env.root, 'click', e => { const k = e.target.closest('[data-m]'); if (k) mahsulot(k.dataset.m); });

  /* ---------------- varaq (sheet): ochish, surib yopish ---------------- */
  const PRUJ = CSS.supports('transition-timing-function', 'linear(0, 1)') ? 'linear(0,.028 2.6%,.112 5.4%,.41 12%,.62 17.200%,.78 22.800%,.89 29%,.957 36.500%,.99 46%,1.002 58%,1)' : 'cubic-bezier(.22,1,.36,1)';
  function och(d) {
    d.style.transform = ''; d.style.removeProperty('--parda'); if (!d.open) d.showModal(); d.focus({ preventScroll: true }); $('.varaq-ich', d).scrollTop = 0;
    if (sokin.matches) return; const ot = keng.matches || innerWidth >= 700 ? [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }] : [{ transform: 'translateY(105%)' }, { transform: 'none' }];
    d.animate(ot, { duration: 620, easing: PRUJ }); d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, pseudoElement: '::backdrop' });
  }
  function yop(d) {
    if (!d.open || d._y) return; if (sokin.matches) return d.close(); d._y = true;
    const hoz = getComputedStyle(d).transform, a = d.animate(innerWidth >= 700 ? [{ opacity: 1, transform: hoz }, { opacity: 0, transform: 'scale(.96)' }] : [{ transform: hoz }, { transform: 'translateY(105%)' }], { duration: 260, easing: 'cubic-bezier(.4,0,.7,.4)', fill: 'forwards' });
    d.animate([{ opacity: 0 }], { duration: 260, pseudoElement: '::backdrop', fill: 'forwards' });
    a.finished.finally(() => { d.close(); d.getAnimations({ subtree: true }).forEach(k => k.cancel()); a.cancel(); d.style.transform = ''; d._y = false; });
  }
  $$('.varaq').forEach(d => {
    d.addEventListener('cancel', e => { e.preventDefault(); yop(d); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-yop]')) yop(d); });
    let y0 = null, dy = 0, t0 = 0;
    d.addEventListener('pointerdown', e => { if (innerWidth >= 700 || !e.target.closest('[data-ushla]')) return; y0 = e.clientY; dy = 0; t0 = e.timeStamp; e.target.setPointerCapture(e.pointerId); });
    d.addEventListener('pointermove', e => { if (y0 === null) return; dy = e.clientY - y0; if (dy < 0) dy = -Math.sqrt(-dy) * 2; d.style.transform = `translateY(${dy}px)`; d.style.setProperty('--parda', Math.max(.2, 1 - dy / 500)); });
    const tugat = e => { if (y0 === null) return; y0 = null; d.style.removeProperty('--parda'); if (dy > 130 || dy / Math.max(1, e.timeStamp - t0) > .55 && dy > 24) return yop(d); if (dy) d.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 480, easing: PRUJ }); d.style.transform = ''; };
    d.addEventListener('pointerup', tugat); d.addEventListener('pointercancel', tugat);
  });

  /* ---------------- mahsulot varag'i ---------------- */
  let ochiq = null;
  const nuqta = s => String(s).replace(',', '.');
  const olchamTugma = (m, tanlangan) => m.olchamlar.map(o => `<label><input type="radio" name="m-o" value="${esc(o)}"${m.uzuk && nuqta(o) === tanlangan ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('');
  function mahsulot(id) {
    const m = M.find(k => k.id === id); if (!m) return; ochiq = m;
    $('#m-rasm').src = rasm(m.rasm); $('#m-rasm').alt = m.nom; $('#m-nom').textContent = m.nom; $('#m-narx').innerHTML = narx(m); $('#m-tavsif').textContent = m.matn;
    $('#m-proba').textContent = m.faktlar; $('#m-proba').hidden = !m.faktlar;
    const rs = m.rasmlar.length > 1 ? m.rasmlar : []; $('#m-suratlar').hidden = !rs.length; $('#m-suratlar').innerHTML = rs.map((r, i) => `<button type="button" data-r="${i}" aria-label="${i + 1}-rasm" aria-pressed="${!i}"></button>`).join('');
    $('#m-rang-q').hidden = !m.ranglar.length; $('#m-rang').innerHTML = m.ranglar.map((r, i) => `<label><input type="radio" name="m-r" value="${esc(r)}"${i ? '' : ' checked'}><span>${esc(r)}</span></label>`).join('');
    $('#m-olcham-nom').textContent = m.portsiya ? 'Turi' : 'O‘lcham'; $('#m-bilmay').hidden = !m.uzuk;
    $('#m-olcham-q').hidden = !m.olcham; $('#m-olcham').innerHTML = olchamTugma(m, String(xotira.ol('olcham', ''))); $('#m-olcham').classList.remove('kerak');
    $('#m-yozuv-q').hidden = !m.yozuv; $('#m-yozuv').value = ''; $('#m-yozuv').maxLength = Y.engKopHarf; $('#m-qosh').textContent = env.tugadi(m.id) ? 'Hozir tugagan' : 'Savatga qo‘shish'; $('#m-qosh').disabled = env.tugadi(m.id);
    och($('#d-mahsulot')); $('#m-olcham input:checked')?.parentElement.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  $('#m-suratlar').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; $('#m-rasm').src = rasm(ochiq.rasmlar[+b.dataset.r]); $$('#m-suratlar button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $('#m-forma').addEventListener('submit', e => {
    e.preventDefault(); const o = $('#m-olcham input:checked')?.value;
    if (ochiq.olcham && !o) { $('#m-olcham').classList.add('kerak'); $('#m-qosh').textContent = 'Avval o‘lchamni tanlang'; $('#m-olcham').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
    if (o && ochiq.uzuk) xotira.yoz('olcham', +nuqta(o));
    const r = $('#m-rang input:checked')?.value;
    if (!qosh({ id: ochiq.id, olcham: ochiq.olcham ? o : null, ...(r ? { rang: r } : {}), yozuv: ochiq.yozuv ? $('#m-yozuv').value.trim() : '' })) return; yop($('#d-mahsulot'));
  });
  $('#m-olcham').addEventListener('change', () => { $('#m-olcham').classList.remove('kerak'); $('#m-qosh').textContent = 'Savatga qo‘shish'; });

  /* ---------------- o'lchov ---------------- */
  const mm = $('#o-mm');
  const hisob = () => Math.min(Y.olchamlar[1], Math.max(Y.olchamlar[0], Math.round(mm.value / Math.PI * 2) / 2));
  const olchov = () => { $('#o-mm-k').textContent = oy(+mm.value) + ' mm'; $('#o-natija').textContent = oy(hisob()); $('#o-doira').setAttribute('r', 30 + (mm.value - 47) / 22 * 58); $('#o-doira').style.r = 30 + (mm.value - 47) / 22 * 58 + 'px'; };
  mm.addEventListener('input', olchov); olchov();
  on(env.root, 'click', e => { if (e.target.closest('[data-olchov]')) och($('#d-olchov')); });
  $('#o-tanla').addEventListener('click', () => {
    const o = hisob(); xotira.yoz('olcham', o); $('#ism-olcham').value = o; const r = $(`#m-olcham input[value="${oy(o)}"]`); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
    yop($('#d-olchov')); xabar(`O‘lcham ${oy(o)} saqlandi`); setTimeout(() => r?.parentElement.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }), 320);
  });

  /* ---------------- ism yozish ustaxonasi ---------------- */
  const SHR = [['yozma', 'AlVibes'], ['qol', 'AlMarck'], ['klassik', 'AlTenor']], SHN = { yozma: 'yozma', qol: 'qo‘lyozma', klassik: 'klassik' };
  const ism = { matn: 'Mohira', shrift: 'yozma', eni: Y.kenglik[1] ?? Y.kenglik[0], ...xotira.ol('ism', {}) };
  const im = $('#ism-matn'); im.maxLength = $('#tez-matn').maxLength = Y.engKopHarf; im.value = ism.matn;
  if (!Y.kenglik.includes(ism.eni)) ism.eni = Y.kenglik[0];
  $('#ism-shrift').innerHTML = SHR.map(([k, f]) => `<label><input type="radio" name="shrift" value="${k}" aria-label="${SHN[k]}"${k === ism.shrift ? ' checked' : ''}><span style="font-family:'${f}',AlInter,serif"></span></label>`).join('');
  $('#ism-kenglik').innerHTML = Y.kenglik.map(k => `<label><input type="radio" name="kenglik" value="${k}"${k === ism.eni ? ' checked' : ''}><span>${oy(k)} mm</span></label>`).join('');
  $('#ism-olcham').innerHTML = '<option value="">Tanlang</option>' + env.ismOlcham(olchamlar).map(o => `<option value="${o}">${oy(o)}</option>`).join(''); $('#ism-olcham').value = xotira.ol('olcham', '') || '';
  function ismYangi() {
    ism.matn = im.value; $('#ism-qoldi').textContent = `${im.value.length}/${Y.engKopHarf}`; $$('#ism-shrift span').forEach(s => { s.textContent = im.value.trim().split(/\s+/)[0].slice(0, 9) || 'Ism'; });
    xotira.yoz('ism', ism); uzuk?.yangila({ matn: im.value.trim(), shrift: ism.shrift, eni: ism.eni / 10 });
  }
  im.addEventListener('input', ismYangi);
  $('#ism-forma').addEventListener('change', e => { if (e.target.name === 'shrift') ism.shrift = e.target.value; if (e.target.name === 'kenglik') ism.eni = +e.target.value; ismYangi(); });
  $('.belgilar').addEventListener('click', e => { const b = e.target.dataset.belgi; if (!b || im.value.length >= Y.engKopHarf) return; const p = im.selectionStart ?? im.value.length; im.setRangeText(b, p, im.selectionEnd ?? p, 'end'); ismYangi(); });
  let yuklash = null;
  function ustaxona() {
    ismYangi(); if (uzuk) return uzuk.yoq();
    yuklash ||= import('./ring');
    yuklash.then(({ boshla }) => { if (uzuk || env.gone()) return; uzuk = boshla($('#uzuk3d'), env.rang); env.off(() => { uzuk?.tashla(); uzuk = null; }); ismYangi(); if (hozir !== 'ism') uzuk.ochir(); })
      .catch(() => { $('#uzuk3d').hidden = true; $('#uzuk-zaxira').hidden = false; });
  }
  on(document, 'visibilitychange', () => { if (hozir === 'ism' && uzuk) document.hidden ? uzuk.ochir() : uzuk.yoq(); });
  $('#tez-ism').addEventListener('submit', e => { e.preventDefault(); const t = $('#tez-matn').value.trim(); if (t) im.value = t; $('#tez-matn').blur(); nav.go('#ism'); });
  $('#ism-forma').addEventListener('submit', e => {
    e.preventDefault(); const t = im.value.trim(), o = $('#ism-olcham').value; if (!t) { im.focus(); return xabar('Avval yozuvni kiriting'); } if (!o) { $('#ism-olcham').focus(); return xabar('O‘lchamni tanlang'); }
    xotira.yoz('olcham', +o); const asos = env.ismli(); if (qosh({ id: asos.id, olcham: asos.olcham ? oy(+o) : null, belgi: asos.olcham ? null : oy(+o), yozuv: t, shrift: SHN[ism.shrift], eni: ism.eni })) uzuk?.aylantir();
  });

  /* ---------------- savat ---------------- */
  let savat = xotira.ol('savat', []).filter(s => M.some(m => m.id === s.id));
  const kalit = s => [s.id, s.olcham, s.rang, s.belgi, s.yozuv, s.shrift, s.eni].join('|');
  function saqla() { xotira.yoz('savat', savat); const n = savat.reduce((a, s) => a + s.soni, 0), b = $('#nishon'); b.textContent = n; b.hidden = !n; tablar.find(t => t.hash === '#savat').setAttribute('aria-label', n ? `Savat, ${n} ta mahsulot` : 'Savat'); mos(); }
  function qosh(s) {
    const bir = savat.filter(k => k.id === s.id && k.olcham === s.olcham && k.rang === s.rang).reduce((a, k) => a + k.soni, 0), qoldi = env.qoldi(s); if (bir >= qoldi) { xabar(qoldi ? `Omborda ${qoldi} ta bor` : 'Hozir tugagan'); return false; }
    const bor = savat.find(k => kalit(k) === kalit(s)); bor ? bor.soni++ : savat.push({ ...s, soni: 1 }); saqla(); xabar('Savatga qo‘shildi'); navigator.vibrate?.(12);
    if (!sokin.matches) $('#nishon').animate([{ transform: 'scale(.3)' }, { transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    return true;
  }
  const tafsil = s => [s.olcham && (M.find(m => m.id === s.id)?.portsiya ? s.olcham : `o‘lcham ${s.olcham}`), s.belgi && `o‘lcham ${s.belgi}`, s.rang, s.yozuv && `yozuv: “${s.yozuv}”`, s.shrift && `${s.shrift} shrift`, s.eni && `eni ${oy(s.eni)} mm`].filter(Boolean).join(', ');
  const bir = s => env.narx(s) || 0;
  const jami = () => ({ bor: savat.reduce((a, s) => a + bir(s) * s.soni, 0), toliq: savat.every(s => bir(s) > 0) });
  function savatChiz() {
    $('#savat-bosh').hidden = !!savat.length; $('#savat-tola').hidden = !savat.length;
    $('#savat-royxat').innerHTML = savat.map((s, i) => { const m = M.find(k => k.id === s.id); return `<li><img src="${esc(rasm(m.rasm))}" width="88" height="110" alt=""><div><b>${esc(m.nom)}</b><p>${esc(tafsil(s))}</p><p>${bir(s) ? pul(bir(s)) : 'Narxini so‘rang'}</p><div class="soni"><button type="button" data-i="${i}" data-k="-1" aria-label="Kamaytirish">−</button><output>${s.soni}</output><button type="button" data-i="${i}" data-k="1" aria-label="Ko‘paytirish">+</button><button type="button" class="olib" data-i="${i}" data-k="0">Olib tashlash</button></div></div></li>`; }).join('');
    jamiChiz();
  }
  $('#savat-royxat').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i, k = +b.dataset.k; if (!k || savat[i].soni + k < 1) savat.splice(i, 1); else { if (k > 0 && savat.filter(x => x.id === savat[i].id && x.olcham === savat[i].olcham && x.rang === savat[i].rang).reduce((a, x) => a + x.soni, 0) >= env.qoldi(savat[i])) return xabar(`Omborda ${env.qoldi(savat[i])} ta bor`); savat[i].soni += k; } saqla(); savatChiz(); $(`#savat-royxat [data-i="${i}"][data-k="${k}"]`)?.focus({ preventScroll: true }); });

  /* ---------------- buyurtma ---------------- */
  const Q = env.qoida, YET = env.usullar(), TOL = env.tolovlar(), bu = { ism: '', tel: '', yetkaz: YET[0][0], hudud: '', manzil: '', izoh: '', tolov: '', ...xotira.ol('mijoz', {}) };
  if (!YET.some(k => k[0] === bu.yetkaz)) bu.yetkaz = YET[0][0]; let kod = null, yubormoqda = false;
  const ozi = () => bu.yetkaz === 'ozi', hudud = () => ozi() || !Q.zones.length ? '' : bu.hudud, hisobla = () => env.hisob(jami().bor, ozi(), kod, hudud());
  const jamiChiz = () => {
    const j = jami(), h = hisobla(), qosh = h.extra.map(x => `<span>${esc(x.name)}</span><span>${x.price ? pul(x.price) : esc(x.meta)}</span>`);
    $('#jami').innerHTML = `<span>Jami</span><span>${j.toliq ? pul(h.total) : j.bor ? pul(h.total) + ' + so‘raladigan narx' : 'Narxni yozib tasdiqlaymiz'}</span>`;
    $('#jami').previousElementSibling.dataset.x = ''; $$('.jami-qosh').forEach(e => e.remove()); qosh.forEach(q => $('#jami').insertAdjacentHTML('beforebegin', `<div class="jami jami-qosh">${q}</div>`));
  };
  const radio = (nom, r, v) => r.map(([k, a, b]) => `<label><input type="radio" name="${nom}" value="${esc(k)}"${k === v ? ' checked' : ''}><span>${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}</span></label>`).join('');
  $('#b-yetkaz').innerHTML = radio('yetkaz', YET, bu.yetkaz); $('#b-yetkaz').closest('.qator').hidden = YET.length < 2 && !YET[0][2];
  if (!TOL.some(k => k[0] === bu.tolov)) bu.tolov = TOL[0]?.[0] || 'naqd'; $('#b-tolov').innerHTML = radio('tolov', TOL, bu.tolov); $('#b-tolov-q').hidden = TOL.length < 2; $('#b-kod-q').hidden = !env.promoBor();
  $('#b-hudud').innerHTML = '<option value="">Tanlang</option>' + Q.zones.map(z => `<option>${esc(z)}</option>`).join('');
  for (const k of ['ism', 'tel', 'hudud', 'manzil', 'izoh']) $('#b-' + k).value = bu[k]; bu.hudud = $('#b-hudud').value;
  const manzilQ = () => { $('#b-manzil-q').hidden = ozi(); $('#b-hudud-q').hidden = ozi() || !Q.zones.length; $('#b-manzil').placeholder = bu.yetkaz === 'bts' ? 'Viloyat, tuman, BTS filiali' : 'Tuman, ko‘cha, uy'; }; manzilQ();
  const telFormat = v => { let d = v.replace(/\D/g, ''); if (!d) return ''; if (d.startsWith('998')) d = d.slice(3); else if ('998'.startsWith(d) && v.trim().startsWith('+')) return '+' + d; d = d.slice(0, 9); return ('+998 ' + [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ')).trim(); };
  const bt = $('#b-tel'); bt.addEventListener('input', e => { if (bt.selectionStart === bt.value.length && !/delete/.test(e.inputType || '')) bt.value = telFormat(bt.value); }); bt.addEventListener('blur', () => { bt.value = telFormat(bt.value); });
  const xatoQoy = (k, bor) => { $('#x-' + k).hidden = !bor; $('#b-' + k).setAttribute('aria-invalid', bor); if (bor) $('#b-' + k).setAttribute('aria-describedby', 'x-' + k); };
  const umum = m => { $('#x-umum').textContent = m; $('#x-umum').hidden = !m; };
  $('#buyurtma').addEventListener('input', e => { if (e.target.name === 'yetkaz') { bu.yetkaz = e.target.value; manzilQ(); } if (e.target.name === 'tolov') bu.tolov = e.target.value; for (const k of ['ism', 'tel', 'hudud', 'manzil', 'izoh']) bu[k] = $('#b-' + k).value; xotira.yoz('mijoz', { ...bu, izoh: '' }); const k = e.target.id.slice(2); if (['ism', 'tel', 'hudud', 'manzil', 'kod'].includes(k)) xatoQoy(k, false); umum(''); jamiChiz(); });
  $('#b-qolla').addEventListener('click', async () => { const x = await env.promo($('#b-kod').value, bu.tel, jami().bor); kod = x.promo || null; $('#x-kod').textContent = x.problem || ''; xatoQoy('kod', !!x.problem); if (kod) xabar('Promokod qo‘llandi'); jamiChiz(); });
  $('#buyurtma').addEventListener('submit', async e => {
    e.preventDefault(); if (yubormoqda) return; bt.value = telFormat(bt.value); bu.tel = bt.value;
    const xato = [['ism', !bu.ism.trim()], ['tel', bu.tel.replace(/\D/g, '').length !== 12], ['hudud', !ozi() && !!Q.zones.length && !bu.hudud], ['manzil', !env.known && !ozi() && bu.manzil.trim().length < 4]]; xato.forEach(([k, x]) => xatoQoy(k, x));
    const birinchi = xato.find(([, x]) => x); if (birinchi) return $('#b-' + birinchi[0]).focus();
    const j = jami(), h = hisobla(); if (!ozi() && j.toliq && j.bor < Q.min) return umum(`Yetkazib berish ${pul(Q.min)} dan boshlanadi.`);
    const y = YET.find(k => k[0] === bu.yetkaz), t = TOL.find(k => k[0] === bu.tolov);
    const matn = r => ['Assalomu alaykum! Saytdan buyurtma' + (r ? ` №${r}` : '') + ':', '', ...savat.map((s, i) => { const m = M.find(k => k.id === s.id), t = tafsil(s); return `${i + 1}. ${m.nom}${t ? ` (${t})` : ''}, ${s.soni} dona${bir(s) ? ', ' + pul(bir(s) * s.soni) : ''}`; }), '', j.toliq && `Jami: ${pul(h.total)}`, `Ism: ${bu.ism.trim()}`, `Telefon: ${bu.tel}`, `Yetkazish: ${y[1]}${y[2] ? ` (${y[2]})` : ''}`, !ozi() && (hudud() || bu.manzil.trim()) && `Manzil: ${[hudud(), bu.manzil.trim()].filter(Boolean).join(', ')}`, TOL.length > 1 && t && `To‘lov: ${t[1]}`, bu.izoh.trim() && `Izoh: ${bu.izoh.trim()}`].filter(s => s || s === '').join('\n');
    // Yozuv buyurtma izohida boradi: panelda ham, xabarda ham ko'rinadi.
    const yozuvlar = savat.filter(s => s.yozuv || s.belgi).map(s => `${M.find(m => m.id === s.id).nom}${s.olcham ? ` ${s.olcham}` : ''}: ${[s.belgi && `o‘lcham ${s.belgi}`, s.yozuv && `“${s.yozuv}”`, s.shrift && `${s.shrift} shrift`, s.eni && `eni ${oy(s.eni)} mm`].filter(Boolean).join(', ')}`);
    const izoh = [yozuvlar.length && `Yozuv: ${yozuvlar.join('; ')}.`, env.known && !ozi() && `${y[1]}, ${y[2]}.`, bu.izoh.trim()].filter(Boolean).join(' ').slice(0, 500), tugma = $('#buyurtma > .keng');
    yubormoqda = true; tugma.disabled = true; tugma.textContent = 'Yuborilmoqda…';
    const r = await env.yubor({ customer: bu.ism, phone: bu.tel, address: ozi() ? '' : bu.manzil.trim(), note: izoh, pickup: ozi(), zone: hudud(), payment: bu.tolov === 'hozir' ? 'karta' : bu.tolov, card: bu.tolov === 'hozir', promo: kod }, savat.map(s => ({ id: s.id, qty: s.soni, ...(s.olcham ? { portion: s.olcham } : {}), ...(s.rang ? { color: s.rang } : {}) })));
    yubormoqda = false; tugma.disabled = false; tugma.textContent = 'Buyurtmani yuborish'; if (env.gone()) return; if (!r.ok) return umum(r.text);
    const m = matn(r.number); $('#y-nom').textContent = `Buyurtmangiz №${r.number} qabul qilindi`; $('#y-izoh').textContent = env.xulosa(r, bu.tel);
    $('#y-matn').textContent = m; $('#y-insta').hidden = !D.instagram; $('#y-insta').href = 'https://ig.me/m/' + D.instagram; $('#y-sms').hidden = !tel; $('#y-sms').href = `sms:${tel}?&body=${encodeURIComponent(m)}`;
    $('#y-tg').hidden = !D.telegram; if (D.telegram) $('#y-tg').href = `https://t.me/${D.telegram}?text=${encodeURIComponent(m)}`;
    $('#y-holat').textContent = D.instagram ? 'Xohlasangiz, buyurtmani Instagramda ham yuboring: suhbat ochilgach, matnni xabar maydoniga qo‘ying.' : '';
    kod = null; $('#b-kod').value = ''; $('#b-izoh').value = bu.izoh = ''; savat = []; saqla(); savatChiz(); r.pay ? env.karta(r, () => och($('#d-yuborish'))) : och($('#d-yuborish'));
  });
  function nusxa(t) {
    const eski = () => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; $('#d-yuborish').append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; };
    return navigator.clipboard?.writeText ? navigator.clipboard.writeText(t).then(() => true, eski) : Promise.resolve(eski());
  }
  $('#y-insta').addEventListener('click', () => { nusxa($('#y-matn').textContent).then(ok => { $('#y-holat').textContent = ok ? 'Matn nusxalandi. Instagram suhbatida bosib turib “Joylash”ni tanlang.' : 'Nusxa olib bo‘lmadi. Matnni qo‘lda belgilab nusxalang.'; }); });

  /* ---------------- ilova qilib o'rnatish ---------------- */
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) $('#ornat-qator').hidden = true;
  on(window, 'appinstalled', () => { $('#ornat-qator').hidden = true; });
  $('#ornat').addEventListener('click', async () => {
    if (await env.install()) return;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
    $('#r-qadam').innerHTML = (ios ? ['Saytni Safari brauzerida oching.', '“Ulashish” tugmasini bosing (kvadrat va yuqoriga strelka).', '“Bosh ekranga qo‘shish”ni, keyin “Qo‘shish”ni bosing.'] : ['Saytni telefonda Chrome brauzerida oching.', 'Yuqoridagi uch nuqtali menyuni bosing.', '“Bosh ekranga qo‘shish” yoki “Ilovani o‘rnatish”ni tanlang.']).map(s => `<li>${s}</li>`).join(''); och($('#d-ornat'));
  });

  $('.belgi').addEventListener('click', () => { if (hozir === 'bosh') nav.up(); });
  nav.on(yol);
  saqla(); yol();
  return { again() { TUR = env.turkumlar(); M = env.mahsulotlar(); savat = savat.filter(s => M.some(m => m.id === s.id)); boshChiz(); if (hozir === 'katalog') katalog(); if (hozir === 'savat') savatChiz(); saqla(); } };
}
