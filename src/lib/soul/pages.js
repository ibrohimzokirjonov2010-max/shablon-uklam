/* eslint-disable */
// @ts-nocheck
import { HANDS, MARK, WORD } from './art.js';

// Soul Watch saytining sahifalari, asl ko'rinishida. `e` do'kon haqidagi hamma narsani beradi (components/soul-site.tsx); bu fayl faqat HTML yozadi, shuning uchun serverda ham ishlaydi.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const enc = encodeURIComponent;

const P = {
  home: '<path d="M4 10.6 12 4l8 6.6V19a1.4 1.4 0 0 1-1.4 1.4H15v-5.2a3 3 0 0 0-6 0v5.2H5.4A1.4 1.4 0 0 1 4 19z"/>',
  watch: '<circle cx="12" cy="12" r="5.8"/><path d="M12 9.2V12l1.9 1.3M8.9 6.9 9.5 3h5l.6 3.9M8.9 17.1l.6 3.9h5l.6-3.9"/>',
  heart: '<path d="M12 20S4 15.3 4 9.6A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 8 2.2C20 15.3 12 20 12 20z"/>',
  bag: '<path d="M5.6 8.5h12.8l1 10.2a1.7 1.7 0 0 1-1.7 1.8H6.3a1.7 1.7 0 0 1-1.7-1.8zM8.8 11V7.2a3.2 3.2 0 0 1 6.4 0V11"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/>',
  back: '<path d="m14.5 5-7 7 7 7"/>',
  next: '<path d="m9.5 5 7 7-7 7"/>',
  share: '<path d="M12 14.5V3.8M8.2 7.2 12 3.5l3.8 3.7M7 10.5H5.8V20h12.4v-9.5H17"/>',
  filter: '<path d="M4 7.5h9M17.5 7.5H20M4 16.5h2.5M11 16.5h9"/><circle cx="15.2" cy="7.5" r="2.2"/><circle cx="8.8" cy="16.5" r="2.2"/>',
  close: '<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>',
  check: '<path d="m5 12.6 4.6 4.6L19 7.5"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  minus: '<path d="M5.5 12h13"/>',
  phone: '<path d="M6.2 4h3l1.6 4.2-2 1.4a11 11 0 0 0 5.6 5.6l1.4-2L20 14.8v3A2.2 2.2 0 0 1 17.8 20 13.8 13.8 0 0 1 4 6.2 2.2 2.2 0 0 1 6.2 4z"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.6"/><path d="M15.5 8.5V6.8A2.3 2.3 0 0 0 13.2 4.5H6.8A2.3 2.3 0 0 0 4.5 6.800v6.400a2.300 2.300 0 0 0 2.300 2.300h1.700"/>',
  bolt: '<path d="M13 3.5 5.5 13.5H11l-.7 7L18.5 10H12.8z"/>',
  pin: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.7"/><path d="M16.5 7.5v.01"/>',
  telegram: '<path d="M20.5 4.5 3.5 11.2l5.3 1.9L17 7.5l-6.2 7 .2 4.7 2.9-3.3 3.800 2.700z"/>',
};
export const icon = (name, size = 24) => `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>`;
const soulLogo = (word = true) => `<svg class="logo" viewBox="${word ? '0 0 274 237' : `0 0 ${MARK.w} ${MARK.h}`}" fill="currentColor" fill-rule="evenodd" role="img" aria-label="Soul Watch"><path d="${MARK.d}"></path>${word ? `<path transform="translate(100.5 92.5)" d="${WORD.d}"></path>` : ''}</svg>`;
/** The shop's own emblem, the owner's logo or his name in the letters of the page. */
const logo = (e) => (e.known ? soulLogo() : e.logo ? `<img class="logo logo-img" src="${esc(e.logo)}" alt="${esc(e.name)}">` : `<b class="logo-t">${esc(e.name)}</b>`);
const out = 'rel="noopener" target="_blank"';
const note = (e) => (e.known ? '<p class="demo-note">Namuna katalog: modellar va narxlar hali haqiqiy emas.</p>' : '');
const cost = (e, p) => (p.price ? `${e.money(p.price)}${p.old ? `<s>${e.money(p.old)}</s>` : ''}` : 'Narxini so‘rang');
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

export const sheet = (id, title, body, cls = '') => `<dialog class="sheet ${cls}" id="${id}" aria-labelledby="${id}-t"><div class="sheet-head" data-drag><h2 id="${id}-t">${title}</h2><button class="round" type="button" data-close aria-label="Yopish">${icon('close', 20)}</button></div><div class="sheet-body">${body}</div></dialog>`;

export function card(e, p, eager = false) {
  const v = p.variants.find((x) => x.stock) ?? p.variants[0];
  return `<article class="card" data-slug="${esc(p.id)}" data-kim="${esc(p.kind)}" data-tasma="${esc(p.strap)}" data-rang="${p.variants.map((x) => x.group).join(' ')}" data-mm="${p.mm || ''}" data-narx="${p.price}" data-yangi="${p.fresh ? 1 : 0}">
  <a class="card-link" href="#/soat/${enc(p.id)}">
    <span class="card-media" style="--tone:${v.tone}">
      <img class="${v.cut ? '' : 'photo'}" src="${esc(v.thumb)}" alt="${esc([p.name, v.name].filter(Boolean).join(', '))}" width="480" height="608" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
      ${!p.here ? '<span class="tag">Tugagan</span>' : p.old ? `<span class="tag tag-sale">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : p.fresh ? '<span class="tag">Yangi</span>' : ''}
    </span>
    <span class="card-body">
      <span class="card-top"><strong class="card-name">${esc(p.name)}</strong>${p.variants[0].name ? `<span class="dots" aria-label="${p.variants.length} xil rang">${p.variants.slice(0, 6).map((x) => `<i style="background:${x.swatch}"></i>`).join('')}</span>` : ''}</span>
      <span class="card-meta">${esc([p.size, p.strap && low(p.strap)].filter(Boolean).join(', ') || p.kind)}</span>
      <span class="card-price">${cost(e, p)}</span>
    </span>
  </a>
  <button class="fav" type="button" data-fav="${esc(p.id)}" aria-pressed="false" aria-label="${esc(p.name)}: sevimlilarga qo‘shish">${icon('heart', 20)}</button>
</article>`;
}

/** Bilakda haqiqiy nisbatda ko'rsatish. */
function wrist(e, items, title = 'Qo‘lingizda qanday turadi?') {
  const first = items[0], n = e.no;
  return `<section class="wrist" data-wrist data-items="${esc(JSON.stringify(items))}" aria-labelledby="wrist-title">
  <div class="wrist-stage">
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Soatning bilakdagi taxminiy ko‘rinishi">
      <defs>
        <clipPath id="arm-clip${n}"><path data-arm></path><circle data-case cx="300" cy="220" r="80"></circle></clipPath>
        <linearGradient id="arm-fill${n}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b98672"></stop><stop offset=".16" stop-color="#dcae98"></stop><stop offset=".42" stop-color="#ecc7b3"></stop><stop offset=".74" stop-color="#d9a790"></stop><stop offset="1" stop-color="#a87260"></stop></linearGradient>
        <linearGradient id="arm-shade${n}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a1826" stop-opacity=".62"></stop><stop offset=".2" stop-color="#2a1826" stop-opacity="0"></stop><stop offset=".8" stop-color="#2a1826" stop-opacity="0"></stop><stop offset="1" stop-color="#2a1826" stop-opacity=".66"></stop></linearGradient>
      </defs>
      <path data-arm fill="url(#arm-fill${n})"></path>
      <g clip-path="url(#arm-clip${n})"><image data-watch href="${esc(first.src)}" preserveAspectRatio="none"></image></g>
      <path data-strap-shade fill="url(#arm-shade${n})"></path>
    </svg>
    <output class="wrist-verdict glass" data-verdict></output>
  </div>
  <div class="wrist-panel">
    <h2 id="wrist-title">${esc(title)}</h2>
    <p class="muted">Bilagingiz aylanasini santimetrda tanlang. Soat haqiqiy nisbatda chiziladi.</p>
    <label class="wrist-label" for="wrist-cm"><span>Bilak aylanasi</span><b data-cm>16 sm</b></label>
    <input id="wrist-cm" class="range" type="range" min="13" max="21" step="0.5" value="16">
    ${items.length > 1 ? `<div class="wrist-pick" role="group" aria-label="Soatni tanlang">${items.map((it, i) => `<button type="button" data-pick="${i}" aria-pressed="${i === 0}"><img src="${esc(it.thumb)}" alt="" width="60" height="76" loading="lazy"><span>${esc(it.name)}<small>${String(it.mm).replace('.', ',')} mm</small></span></button>`).join('')}</div><a class="btn btn-soft" data-open href="#/soat/${enc(first.id)}">Bu soatni ochish</a>` : ''}
    <details class="how"><summary>Bilakni qanday o‘lchash mumkin?</summary><p>Bilak suyagi ustidan ip yoki qog‘oz tasma aylantiring, uchrashgan joyini belgilang va chizg‘ichda o‘lchang. Hisob taxminiy, qo‘l shakliga qarab farq qilishi mumkin.</p></details>
  </div>
</section>`;
}

const install = (e) => (e.app ? `<div class="install${e.appIcon ? '' : ' no-pic'}" data-install hidden>${e.appIcon ? `<img src="${esc(e.appIcon)}" alt="" width="60" height="60" loading="lazy">` : ''}<span><strong>${esc(e.name)} ilovasi</strong><small>Bosh ekranga qo‘shing, bir bosishda ochiladi</small></span><button class="btn btn-dark btn-s" type="button" data-install-go>Qo‘shish</button></div>` : '')
  + (e.app ? sheet('ornatish', 'Bosh ekranga qo‘shish', `<ol class="install-steps"><li>${icon('share')}<span>Safari pastidagi <b>Ulashish</b> tugmasini bosing</span></li><li>${icon('plus')}<span><b>Bosh ekranga qo‘shish</b> (Add to Home Screen) bandini tanlang</span></li><li>${icon('check')}<span><b>Qo‘shish</b> tugmasini bosing</span></li></ol><p class="muted">Instagram yoki Telegram ichida ochgan bo‘lsangiz, avval sahifani Safari’da oching.</p>`) : '');
const empty = (name, title, text, act = '<a class="btn btn-dark" href="#/katalog">Soatlarni ko‘rish</a>', attr = 'data-empty hidden') => `<div class="empty" ${attr}>${icon(name, 44)}<h2>${title}</h2><p class="muted">${text}</p>${act}</div>`;

/* ---------------------------------------------------------------- sahifalar */

function bosh(e) {
  const worn = e.wrist, hero = e.hero;
  const say = (id, text) => esc(e.texts[id] ?? text);
  return `<section class="hero${hero ? ' own' : ''}">
    ${e.known ? `<div class="hero-leaf" aria-hidden="true">${soulLogo(false)}</div>` : ''}
    <a class="hero-logo" href="#/" aria-label="${esc(e.name)}">${logo(e)}</a>
    ${hero ? `<div class="hero-photo"><img src="${esc(hero)}" alt="" fetchpriority="high"></div>` : `<div class="hero-watch" role="img" aria-label="Pushti oltin rangli qo‘l soati, millari Toshkent vaqtini ko‘rsatadi">
      <img src="/soul/${e.known ? '' : 't/'}hero.webp" alt="" width="1200" height="1520" fetchpriority="high">
      <svg viewBox="0 0 600 760" aria-hidden="true">${HANDS}</svg>
    </div>
    <p class="hero-clock glass" data-lens><span>Toshkent</span><time data-clock>10:09</time></p>`}
    <div class="hero-copy">
      <h1 data-say="k1">${say('k1', e.title)}</h1>
      <p data-say="k2">${say('k2', e.lead)}</p>
      <div class="hero-act"><a class="btn btn-light" href="#/katalog">Soatlarni ko‘rish</a>${worn.length ? '<button type="button" class="btn btn-glass glass" data-jump="olcham">O‘lchab ko‘rish</button>' : e.tel ? `<a class="btn btn-glass glass" href="tel:${e.tel}">Qo‘ng‘iroq qilish</a>` : ''}</div>
    </div>
  </section>
  ${e.groups.length > 1 ? `<section class="wrap block groups" data-n="${e.groups.length}" aria-label="Kim uchun">${e.groups.map((g) => `<a class="group" href="#/katalog?kim=${enc(g.name)}" style="--tone:${g.v.deep}"><img class="${g.v.cut ? '' : 'photo'}" src="${esc(g.v.shots[0])}" alt="" width="1050" height="1330" loading="lazy"><span class="group-t"><strong>${esc(g.name)}</strong><small>${g.count} ta model${g.min ? `, ${e.money(g.min)}dan` : ''}</small></span></a>`).join('')}</section>` : ''}
  <section class="block" aria-labelledby="tanlangan">
    <div class="wrap head"><h2 id="tanlangan">Tanlangan soatlar</h2><a class="more" href="#/katalog">Hammasi ${icon('next', 18)}</a></div>
    <div class="wrap">${note(e)}</div>
    <div class="rail">${e.picked.map((p) => card(e, p)).join('')}</div>
  </section>
  ${worn.length ? `<div class="wrap block" id="olcham">${wrist(e, worn)}</div>` : ''}
  ${e.colors.length > 1 ? `<section class="wrap block" aria-labelledby="ranglar"><h2 id="ranglar">Rangi bo‘yicha</h2><div class="hues">${e.colors.map(([id, label, hex]) => `<a href="#/katalog?rang=${id}"><i style="--c:${hex}"></i>${label}</a>`).join('')}</div></section>` : ''}
  <section class="wrap block" aria-labelledby="qanday"><h2 id="qanday">Buyurtma qanday beriladi</h2>
    <ol class="steps">
      <li><strong>Soatni tanlang</strong><p>Rangini tanlab, savatga qo‘shing. Yoki “Tez buyurtma” orqali faqat ism va raqamingizni qoldiring.</p></li>
      <li><strong>${e.delivery ? 'Manzilni yozing' : 'Ism va raqamingizni yozing'}</strong><p>Bitta sahifa, akkaunt ochilmaydi. To‘lov usulini ham shu yerda belgilaysiz.</p></li>
      <li><strong>Biz bog‘lanamiz</strong><p>${e.known ? 'Yetkazish narxi va vaqtini kelishib, buyurtmani tasdiqlaymiz.' : e.delivery ? 'Yetkazish vaqtini kelishib, buyurtmani tasdiqlaymiz.' : 'Kelish vaqtini kelishib, buyurtmani tasdiqlaymiz.'}</p></li>
    </ol></section>
  ${e.insta || e.tg ? `<section class="wrap block social" aria-label="Ijtimoiy tarmoqlar">
    ${e.insta ? `<a href="${e.insta}" ${out}>${icon('instagram', 30)}<span><strong>${e.known ? `${e.known.instagram} obunachi` : 'Instagram'}</strong>${e.known ? 'Instagramda yangi modellar videosi' : 'Yangi modellar va suratlar'}</span></a>` : ''}
    ${e.tg ? `<a href="${e.tg}" ${out}>${icon('telegram', 30)}<span><strong>${e.known ? `${e.known.telegram} obunachi` : 'Telegram'}</strong>${e.known ? 'Telegram kanalimizga qo‘shiling' : 'Savolingiz bo‘lsa, shu yerda yozing'}</span></a>` : ''}
  </section>` : ''}
  <div class="wrap">${install(e)}</div>`;
}

const chip = (type, name, value, label, on = false, dot = '') => `<label class="chip"><input type="${type}" name="${name}" value="${esc(value)}"${on ? ' checked' : ''}><span>${dot ? `<i style="background:${dot}"></i>` : ''}${esc(label)}</span></label>`;
function katalog(e) {
  const { low: least, top } = e.range, seg = (value, label, on) => `<label><input type="radio" name="kim" value="${esc(value)}" form="filtr-form"${on ? ' checked' : ''}><span>${esc(label)}</span></label>`;
  const sizes = [['kichik', '32 mm gacha'], ['orta', '33–39 mm'], ['katta', '40 mm dan']];
  return `<div class="wrap page"><h1 class="large">Soatlar</h1>${note(e)}
    <div class="seg-bar">
      ${e.kinds.length > 1 ? `<div class="seg glass" role="radiogroup" aria-label="Kim uchun" style="--n:${e.kinds.length + 1}"${e.kinds.length > 3 || e.kinds.join('').length > 30 ? ' data-many' : ''}><span class="seg-thumb" aria-hidden="true"></span>${seg('', 'Hammasi', true)}${e.kinds.map((one) => seg(one, one)).join('')}</div>` : '<span class="seg-none"></span>'}
      <button class="round glass filter-btn" type="button" data-sheet="filtr" aria-label="Filtr">${icon('filter')}<b class="count" data-filters hidden></b></button>
    </div>
    <div class="cat">
      <dialog class="sheet sheet-side" id="filtr" aria-labelledby="filtr-t">
        <div class="sheet-head" data-drag><h2 id="filtr-t">Filtr</h2><button class="round" type="button" data-close aria-label="Yopish">${icon('close', 20)}</button></div>
        <form class="sheet-body filters" id="filtr-form">
          <fieldset><legend>Saralash</legend><div class="chips">${[['', 'Tavsiya'], ['yangi', 'Yangilari'], ['arzon', 'Arzonidan'], ['qimmat', 'Qimmatidan']].map(([v, l], i) => chip('radio', 'saralash', v, l, i === 0)).join('')}</div></fieldset>
          ${e.straps.length > 1 ? `<fieldset><legend>Tasma</legend><div class="chips">${e.straps.map((v) => chip('checkbox', 'tasma', v, v)).join('')}</div></fieldset>` : ''}
          ${e.colors.length > 1 ? `<fieldset><legend>Rang</legend><div class="chips">${e.colors.map(([v, l, c]) => chip('checkbox', 'rang', v, l, false, c)).join('')}</div></fieldset>` : ''}
          ${e.items.some((p) => p.mm) ? `<fieldset><legend>Diametr</legend><div class="chips">${sizes.map(([v, l]) => chip('checkbox', 'olcham', v, l)).join('')}</div></fieldset>` : ''}
          ${top > least ? `<fieldset><legend>Narx: <output data-price>${e.money(top)}gacha</output></legend><input class="range" type="range" name="narx" min="${least}" max="${top}" step="${e.range.step}" value="${top}" aria-label="Eng yuqori narx" style="--fill:100%"></fieldset>` : ''}
          <div class="filters-foot"><button class="btn btn-soft" type="reset">Tozalash</button><button class="btn btn-dark" type="button" data-close data-show>Ko‘rsatish</button></div>
        </form>
      </dialog>
      <div>
        <p class="muted found" aria-live="polite" data-found>${e.items.length} ta soat</p>
        <div class="grid" data-grid>${e.items.map((p, i) => card(e, p, i < 4)).join('')}</div>
        ${empty('watch', 'Bunday soat topilmadi', 'Filtrlarni kamaytirib ko‘ring.', '<button class="btn btn-dark" type="reset" form="filtr-form">Filtrni tozalash</button>')}
      </div>
    </div></div>`;
}

const field = (id, label, input, key) => `<div class="field"><label for="${id}">${label}</label>${input}<p class="err" data-err="${key}"></p></div>`;
const who = (id) => field(`${id}-name`, 'Ismingiz', `<input id="${id}-name" name="name" autocomplete="name" maxlength="80" required>`, 'name')
  + field(`${id}-phone`, 'Telefon raqam', `<div class="tel"><span>+998</span><input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="90 123 45 67" required></div>`, 'phone');

function soat(e, id) {
  const p = e.items.find((one) => one.id === id);
  if (!p) return `<div class="wrap page narrow"><div class="empty">${icon('watch', 44)}<h1>Bu sahifa topilmadi</h1><p class="muted">Havola eskirgan yoki soat katalogdan olingan bo‘lishi mumkin.</p><a class="btn btn-dark" href="#/katalog">Soatlarni ko‘rish</a></div></div>`;
  const first = p.variants.find((v) => v.stock) ?? p.variants[0], worn = e.worn(p, first);
  const more = e.items.filter((x) => x !== p).sort((a, b) => (b.kind === p.kind) - (a.kind === p.kind) || Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 6);
  return `<article class="pdp" style="--tone:${first.tone};--deep:${first.deep}">
    <div class="pdp-top"><a class="round glass" data-lens href="#/katalog" data-back aria-label="Orqaga">${icon('back')}</a><span class="pdp-top-r"><button class="round glass" data-lens type="button" data-share aria-label="Ulashish">${icon('share', 22)}</button><button class="round glass fav-l" data-lens type="button" data-fav="${esc(p.id)}" aria-pressed="false" aria-label="Sevimlilarga qo‘shish">${icon('heart', 22)}</button></span></div>
    <div class="stage" data-slug="${esc(p.id)}"><div class="shots" data-shots tabindex="0" aria-label="${esc(p.name)} rasmlari"></div><div class="pager" data-pager></div></div>
    <div class="pdp-info">
      <div class="pdp-title"><h1 tabindex="-1">${esc(p.name)}</h1><p class="price">${cost(e, p)}</p></div>
      ${p.short ? `<p class="lead">${esc(p.short)}</p>` : ''}
      <fieldset class="variants"${first.name ? '' : ' hidden'}><legend>Rangi: <b data-vname>${esc(first.name)}</b></legend>${p.variants.map((v, i) => `<label class="${v.stock ? '' : 'out'}"><input type="radio" name="rang" value="${i}"${v === first ? ' checked' : ''}><img src="${esc(v.thumb)}" alt="${esc(v.stock ? v.name : `${v.name}, tugagan`)}" style="--tone:${v.tone}" width="68" height="80"></label>`).join('')}</fieldset>
      ${p.sizes.length ? `<fieldset class="sizes"><legend>O‘lchami</legend><div class="chips">${p.sizes.map((one, i) => chip('radio', 'olcham', one, one, i === 0)).join('')}</div></fieldset>` : ''}
      <div class="buy glass"><span class="buy-p"><b>${p.price ? e.money(p.price) : 'Narxini so‘rang'}</b><small data-vname2>${esc(first.name)}</small></span><button class="btn btn-dark" type="button" data-add>Savatga</button><a class="round buy-cart" href="#/savat" aria-label="Savatni ochish">${icon('bag', 22)}<b class="count" data-count="cart" hidden></b></a></div>
      <button class="btn btn-soft btn-w quick-btn" type="button" data-sheet="tez">${icon('bolt', 20)}Tez buyurtma: ism va raqam yetarli</button>
      ${note(e)}
      ${p.specs.length ? `<dl class="facts">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
    </div>
  </article>
  ${worn ? `<div class="wrap block">${wrist(e, [worn], `${p.name} qo‘lingizda qanday turadi?`)}</div>` : ''}
  <section class="wrap block" aria-label="Yetkazish va aloqa"><ul class="links"><li><a href="#/yordam?savol=yetkazish">${icon('pin')}Yetkazish va to‘lov${icon('next', 18)}</a></li>${e.direct ? `<li><a href="${e.direct}" ${out}>${icon('instagram')}Shu soat haqida Direct’da so‘rash${icon('next', 18)}</a></li>` : e.tg ? `<li><a href="${e.tg}" ${out}>${icon('telegram')}Shu soat haqida Telegramda so‘rash${icon('next', 18)}</a></li>` : ''}</ul></section>
  ${more.length ? `<section class="block" aria-labelledby="oxshash"><div class="wrap head"><h2 id="oxshash">Yana ko‘ring</h2></div><div class="rail">${more.map((x) => card(e, x)).join('')}</div></section>` : ''}
  ${sheet('tez', 'Tez buyurtma', `<form class="form" data-order="quick" novalidate><div class="row row-static"><img data-qimg src="${esc(first.thumb)}" alt="" width="56" height="64" style="background:${first.tone}"><span><strong>${esc(p.name)}</strong><small data-vname3>${esc(first.name)}</small></span><b>${p.price ? e.money(p.price) : ''}</b></div>${who('t')}<p class="err" data-err="items"></p><button class="btn btn-dark btn-w" type="submit">Buyurtma berish</button><p class="muted small">${e.delivery ? 'Manzil va to‘lovni siz bilan bog‘langanda kelishamiz.' : 'Kelish vaqtini siz bilan bog‘langanda kelishamiz.'}</p></form>`)}`;
}

const savat = (e) => `<div class="wrap page narrow"><h1 class="large">Savat</h1><div data-cart></div>
  ${empty('bag', 'Savat hozircha bo‘sh', 'Yoqqan soatni qo‘shing, shu yerda kutib turadi.')}
  <div data-summary hidden>${note(e)}<dl class="sum"><div><dt>Soatlar <span data-n></span></dt><dd data-total></dd></div>${e.known || e.delivery ? `<div><dt>Yetkazish</dt><dd>${e.known ? 'Kelishiladi' : esc(e.ride)}</dd></div>` : ''}</dl>
  <div class="checkout-bar glass" data-lens><span class="buy-p"><small>Jami</small><b data-total></b></span><a class="btn btn-dark" href="#/buyurtma">Rasmiylashtirish</a></div></div></div>`;

const buyurtma = (e) => `<div class="nav-top"><a class="round glass" data-lens href="#/savat" data-back aria-label="Savatga qaytish">${icon('back')}</a><span>Buyurtma</span></div>
  <div class="wrap page narrow"><h1 class="large">Buyurtma berish</h1><div class="rows" data-lines></div>
  <form class="form" data-order="full" novalidate>
    <fieldset class="group-f"><legend>Kim oladi</legend>${who('c')}</fieldset>
    ${e.ways.length > 1 ? `<fieldset class="group-f"><legend>Qanday olasiz</legend><div class="chips">${e.ways.map(([v, l], i) => chip('radio', 'usul', v, l, i === 0)).join('')}</div></fieldset>` : ''}
    ${e.delivery ? `<fieldset class="group-f" data-where><legend>Qayerga</legend>
      ${field('c-region', 'Hudud', `<select id="c-region" name="region" autocomplete="address-level1" required><option value="">Tanlang</option>${e.regions.map((r) => `<option>${esc(r)}</option>`).join('')}</select>`, 'region')}
      ${field('c-address', 'Tuman, ko‘cha, uy', '<input id="c-address" name="address" autocomplete="street-address" maxlength="140" required>', 'address')}</fieldset>` : ''}
    ${e.pickup ? `<fieldset class="group-f" data-shop${e.delivery ? ' hidden' : ''}><legend>Olib ketish joyi</legend><p>${esc(e.address || 'Manzilni telefonda aytamiz.')}</p></fieldset>` : ''}
    ${e.payments.length ? `<fieldset class="group-f"><legend>Qanday to‘laysiz</legend><div class="chips">${e.payments.map(([v, l], i) => chip('radio', 'payment', v, l, i === 0)).join('')}</div><p class="muted small" data-paynote>Hozir pul yechilmaydi. To‘lov tartibi bog‘langanda kelishiladi.</p></fieldset>` : ''}
    <div class="field"><label for="c-note">Izoh <span class="muted">(ixtiyoriy)</span></label><textarea id="c-note" name="note" rows="2" maxlength="300" placeholder="Masalan: sovg‘a uchun, kechqurun qo‘ng‘iroq qiling"></textarea></div>
    ${e.promos ? field('c-kod', 'Promokod, bo‘lsa', '<div class="kod"><input id="c-kod" name="kod" autocomplete="off" autocapitalize="characters"><button class="btn btn-soft" type="button" data-kod>Qo‘llash</button></div>', 'kod') : ''}
    <p class="err" role="alert" data-err="items"></p>
    ${note(e)}
    <dl class="sum sum-f" data-extra hidden></dl>
    <div class="checkout-bar glass" data-lens><span class="buy-p"><small>Jami</small><b data-total></b></span><button class="btn btn-dark" type="submit">Buyurtma berish</button></div>
  </form></div>`;

const holat = () => `<div class="wrap page narrow" data-orders><h1 class="large" tabindex="-1">Buyurtmalarim</h1><div data-list></div>${empty('bag', 'Hali buyurtma yo‘q', 'Buyurtma bersangiz, raqami shu yerda saqlanadi.')}</div>`;
const sevimlilar = (e) => `<div class="wrap page"><h1 class="large">Sevimlilar</h1><div class="grid" data-grid data-favs>${e.items.map((p) => card(e, p)).join('')}</div>${empty('heart', 'Hali hech narsa saqlanmagan', 'Soat ustidagi yurakchani bossangiz, shu yerda turadi.')}</div>`;

function yordam(e, _, q) {
  const faq = [
    ...(e.delivery ? [['yetkazish', 'Yetkazib berish qancha turadi?', e.rideLong]] : [['yetkazish', 'Soatni qanday olaman?', `Buyurtma berasiz, tayyor bo‘lgach do‘kondan olib ketasiz${e.address ? `: ${e.address}` : ''}.`]]),
    ['tolov', 'Qanday to‘layman?', `Buyurtmada qulay usulni belgilaysiz: ${e.payments.map(([, l]) => l).join(' yoki ').toLowerCase()}.${e.card ? '' : ' Saytning o‘zida pul yechilmaydi.'}`],
    ...(e.items.some((p) => e.worn(p, p.variants[0])) ? [['olcham', 'O‘lchamni qanday tanlayman?', `${e.known ? 'Har bir soat' : 'Soat'} sahifasida bilak vositasi bor. Bilagingiz aylanasini kiritsangiz, soat qo‘lingizda qanday turishini haqiqiy nisbatda ko‘rasiz.`]] : []),
    ['akkaunt', 'Ro‘yxatdan o‘tishim kerakmi?', 'Yo‘q. Savat, sevimlilar va buyurtma raqamlari telefoningizning o‘zida saqlanadi.'],
  ];
  const contacts = [e.tel && ['phone', `tel:${e.tel}`, 'Qo‘ng‘iroq qilish', e.phone], e.direct && ['instagram', e.direct, 'Instagram Direct', `@${e.instaName}`], e.tg && ['telegram', e.tg, e.known ? 'Telegram kanal' : 'Telegram', `@${e.tgName}`], e.address && ['pin', e.map, 'Do‘kon manzili', [e.address, e.hours].filter(Boolean).join(', ')]].filter(Boolean);
  return `<div class="wrap page narrow"><h1 class="large">Yordam va aloqa</h1>
    <ul class="links links-2">${contacts.map(([i, href, t, s]) => `<li><a href="${esc(href)}" ${href.startsWith('http') ? out : ''}>${icon(i)}<span><strong>${t}</strong><small>${esc(s)}</small></span>${icon('next', 18)}</a></li>`).join('')}<li><a href="#/holat">${icon('bag')}<span><strong>Buyurtmalarim</strong><small>Raqami va tarkibi</small></span>${icon('next', 18)}</a></li></ul>
    <h2 class="mt">Ko‘p so‘raladigan savollar</h2>
    <div class="faq">${faq.map(([id, s, a], i) => `<details id="${id}"${i === 0 || q.get('savol') === id ? ' open' : ''}><summary>${s}</summary><p>${esc(a)}</p></details>`).join('')}</div>${install(e)}</div>`;
}

/** Sahifalar: chizuvchi, pastki menyudagi o'rni, body belgisi, oyoq qismi. */
export const PAGES = {
  bosh: [bosh, 'home', 'home', 'all'], katalog: [katalog, 'katalog', '', 'desktop'], soat: [soat, '', 'is-pdp bare', 'desktop'], savat: [savat, 'savat', '', 'desktop'], buyurtma: [buyurtma, '', 'bare', 'desktop'],
  holat: [holat, '', '', 'desktop'], sevimlilar: [sevimlilar, 'sevimli', '', 'desktop'], yordam: [yordam, '', '', 'all'],
};
export function where(hash) {
  const [path, query = ''] = hash.replace(/^#?\/?/, '').split('?'), [at, ...rest] = path.split('/');
  let key = rest.join('/');
  try { key = decodeURIComponent(key); } catch { /* buzilgan manzil */ }
  return { at: PAGES[at] ? at : 'bosh', key, q: new URLSearchParams(query) };
}
export const pageOf = (e, to) => PAGES[to.at][0](e, to.key, to.q);

/** Hamma sahifada turadigan qismlar va birinchi sahifa. */
export function shell(e) {
  const tabs = [['home', '#/', 'home', 'Asosiy'], ['katalog', '#/katalog', 'watch', 'Soatlar'], ['sevimli', '#/sevimlilar', 'heart', 'Sevimli'], ['savat', '#/savat', 'bag', 'Savat']];
  const hints = [...e.kinds.slice(0, e.known ? 2 : 4).map((k) => [`kim=${enc(k)}`, e.known ? `${k} uchun` : k]), ...e.straps.slice(0, 2).map((s) => [`tasma=${enc(s)}`, s === 'Charm' ? 'Charm tasma' : s]), ...(e.middle ? [[`narx=${e.middle}`, `${e.money(e.middle)}gacha`]] : [])];
  return `<div class="sw-body home">
    <a class="skip" href="#sw-main${e.no}">Asosiy qismga o‘tish</a>
    <header class="bar"><a class="bar-logo" href="#/" aria-label="${esc(e.name)}, bosh sahifa">${logo(e)}</a>
      <nav class="glass bar-nav" data-lens aria-label="Bo‘limlar"><a href="#/katalog">Hamma soatlar</a>${e.kinds.length > 1 ? e.kinds.slice(0, 3).map((k) => `<a href="#/katalog?kim=${enc(k)}">${esc(k)}</a>`).join('') : ''}<a href="#/yordam">Yordam</a></nav>
      <div class="glass bar-tools" data-lens><button type="button" data-sheet="qidiruv" aria-label="Qidirish">${icon('search')}</button><a href="#/sevimlilar" aria-label="Sevimlilar">${icon('heart')}<b class="count" data-count="fav" hidden></b></a><a href="#/savat" aria-label="Savat">${icon('bag')}<b class="count" data-count="cart" hidden></b></a></div></header>
    <main id="sw-main${e.no}" data-view>${bosh(e)}</main>
    <div class="dock"><nav class="tabs glass" data-lens aria-label="Asosiy menyu" style="--at:0"><span class="tab-thumb" aria-hidden="true"></span>${tabs.map(([id, href, i, label]) => `<a href="${href}" data-tab="${id}"${id === 'home' ? ' aria-current="page"' : ''}><span class="tab-i">${icon(i)}${id === 'savat' || id === 'sevimli' ? `<b class="count" data-count="${id === 'savat' ? 'cart' : 'fav'}" hidden></b>` : ''}</span><span>${label}</span></a>`).join('')}</nav><button class="dock-search glass" data-lens type="button" data-sheet="qidiruv" aria-label="Qidirish">${icon('search', 26)}</button></div>
    <footer class="foot"><div class="wrap foot-grid">${logo(e)}<nav aria-label="Sayt bo‘limlari"><a href="#/katalog">Hamma soatlar</a><a href="#/yordam">Yordam va aloqa</a><a href="#/holat">Buyurtmalarim</a></nav><nav aria-label="Ijtimoiy tarmoqlar">${e.tg ? `<a href="${e.tg}" ${out}>Telegram</a>` : ''}${e.insta ? `<a href="${e.insta}" ${out}>Instagram</a>` : ''}${e.tel ? `<a href="tel:${e.tel}">${esc(e.phone)}</a>` : ''}</nav></div></footer>
    ${sheet('qidiruv', 'Qidirish', `<label class="field-search">${icon('search', 20)}<input type="search" id="q" placeholder="Nomi, rangi yoki tasmasi" autocomplete="off" enterkeyhint="search" aria-label="Soat qidirish"></label><div id="q-hints" class="chips">${hints.map(([q, l]) => `<a class="chip" href="#/katalog?${q}">${esc(l)}</a>`).join('')}</div><div id="q-results" class="rows" aria-live="polite"></div>`, 'sheet-tall')}
    <div class="toast glass" id="toast" role="status" aria-live="polite"></div></div>`;
}
