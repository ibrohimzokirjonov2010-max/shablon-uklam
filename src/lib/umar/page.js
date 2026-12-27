/* eslint-disable */
// @ts-nocheck
/**
 * The page of the "Sartarosh Umar" design: the barber's own markup with the owner's facts put in.
 * Ids carry the number of the drawing, so several previews can stand on one page.
 */
const esc = (text) => String(text ?? "").replace(/[&<>"']/g, (sign) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[sign]);
export const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#um-${name}"/></svg>`;
const SPRITE = `<svg width="0" height="0" class="sprite" aria-hidden="true">
  <symbol id="um-home" viewBox="0 0 24 24"><path d="M4 10.6 12 4l8 6.6V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.2a3 3 0 0 0-6 0v5.2H5.500A1.500 1.500 0 0 1 4 19z"/></symbol>
  <symbol id="um-cut" viewBox="0 0 24 24"><circle cx="6" cy="6.200" r="2.700"/><circle cx="6" cy="17.800" r="2.700"/><path d="M8.300 7.700 20 16.500M8.300 16.300 20 7.500"/></symbol>
  <symbol id="um-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.300l3.400 2"/></symbol>
  <symbol id="um-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.100 7-11.200a7 7 0 0 0-14 0C5 14.900 12 21 12 21z"/><circle cx="12" cy="9.900" r="2.500"/></symbol>
  <symbol id="um-cal" viewBox="0 0 24 24"><path d="M20 11V7.500A2.500 2.500 0 0 0 17.500 5h-11A2.500 2.500 0 0 0 4 7.500v10A2.500 2.500 0 0 0 6.500 20H11M4 9.700h16M8.300 3v3.600M15.700 3v3.600M17.500 14v7M14 17.500h7"/></symbol>
  <symbol id="um-phone" viewBox="0 0 24 24"><path d="M8.800 4.200 7 3.700c-1-.2-3 .9-3.200 2.700C3.300 13.200 10.800 20.700 17.600 20.200c1.800-.2 2.900-2.200 2.700-3.200l-.5-1.800-3.800-1.700-1.900 1.800c-2.200-1-4.100-2.900-5.100-5.100l1.700-1.900z"/></symbol>
  <symbol id="um-send" viewBox="0 0 24 24"><path d="M20.500 4 3.500 10.700l5.800 2.200M20.500 4l-3 15.500-8.200-6.600M20.500 4 9.300 12.900v6.300l2.900-4"/></symbol>
  <symbol id="um-insta" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.800"/><circle cx="12" cy="12" r="3.700"/><path d="M16.500 7.500h.01"/></symbol>
  <symbol id="um-route" viewBox="0 0 24 24"><path d="M20.300 3.700 3.700 10.900l7 2.400 2.400 7z"/></symbol>
  <symbol id="um-plus" viewBox="0 0 24 24"><path d="M12 5.500v13M5.500 12h13"/></symbol>
  <symbol id="um-x" viewBox="0 0 24 24"><path d="m6.500 6.500 11 11M17.500 6.500l-11 11"/></symbol>
  <symbol id="um-back" viewBox="0 0 24 24"><path d="m14.500 5.500-6.500 6.500 6.500 6.500"/></symbol>
  <symbol id="um-check" viewBox="0 0 24 24"><path d="m5 12.800 4.700 4.700L19.200 7"/></symbol>
  <symbol id="um-add" viewBox="0 0 24 24"><path d="M12 15V3.500M8 7l4-3.800L16 7M7.500 10.500H7A2.500 2.500 0 0 0 4.500 13v5A2.500 2.500 0 0 0 7 20.500h10a2.500 2.500 0 0 0 2.500-2.500v-5a2.500 2.500 0 0 0-2.500-2.500h-.5"/></symbol>
</svg>`;

const service = (one) => `
        <li><button type="button" class="service${one.photo ? " pic" : ""}" data-service="${esc(one.id)}" data-good="${esc(one.id)}">
          ${one.photo ? `<img class="service-pic" src="${esc(one.photo)}" alt="" loading="lazy">` : ""}<span class="service-name">${esc(one.nom)}</span>
          <span class="service-note">${esc(one.izoh)}</span>
          <span class="service-meta">${one.narx ? `<b>${esc(one.narx)}</b> ` : ""}${one.eski ? `<s>${esc(one.eski)}</s> ` : ""}${one.davomi ? `<span>${esc(one.davomi)}</span>` : ""}</span>
          ${icon("plus")}
        </button></li>`;

export function shell(s) {
  const no = s.no, id = (name) => `id="um${no}-${name}"`, ref = (name) => `um${no}-${name}`;
  /** A text the owner may rewrite in the studio: ` data-say="…">text`, so it closes the opening tag. */
  const say = (key, drawn) => ` data-say="${key}">${esc(s.texts[key] ?? drawn)}`;
  // A long name is written smaller, so it never runs under the column.
  const fit = Math.min(1, 10 / Math.max(...s.name.split(/[\s-]+/).map((word) => word.length)), Math.sqrt(26 / Math.max(1, s.name.length)));
  const book = s.texts.u1 ?? (s.booking ? "Navbatga yozilish" : "Ariza qoldirish");
  const tabs = [["asosiy", "home", "Asosiy"], ["xizmatlar", "cut", "Xizmatlar"], ...(s.booking ? [["navbatim", "clock", "Navbatim"]] : []), ["manzil", "pin", "Manzil"]];
  const social = (label, link, name) => (link ? `<div><dt>${label}</dt><dd><a href="${esc(link)}" target="_blank" rel="noopener">@${esc(name)}</a></dd></div>` : "");
  const insta = s.insta ? `<a class="btn soft big" href="${esc(s.insta)}" target="_blank" rel="noopener">${icon("insta")}<span${say("u7", "Ishlarini Instagramda koʻrish")}</span></a>` : `<button type="button" class="btn soft big" data-go="xizmatlar">${icon("cut")}Xizmatlarni koʻrish</button>`;
  return `${SPRITE}<div class="page js" style="--n:${tabs.length}">
<header class="nav glass" data-lens>
  <a class="brand" href="#asosiy" data-go="asosiy">${s.logo ? `<img src="${esc(s.logo)}" alt="">` : ""}${esc(s.name)}</a>
  <nav aria-label="Boʻlimlar">
    <a href="#xizmatlar" data-go="xizmatlar">Xizmatlar</a>
    <a href="#usta" data-go="usta">Usta</a>
    ${s.booking ? `<a href="#navbatim" data-go="navbatim" ${id("nav-mine")} hidden>Navbatim</a>` : ""}
    <a href="#manzil" data-go="manzil">Manzil</a>
  </nav>
  <button type="button" class="btn red" data-book>${esc(book)}</button>
</header>

<main>
  <section class="hero view on" data-part="asosiy" data-view="asosiy">
    <div class="hero-photo"${s.photo ? " data-own" : ""}><img src="${esc(s.photo || "/umar/usta.webp")}" width="960" height="1200" alt="${s.photo ? esc(s.name) : "Sartarosh taroq va qaychi bilan mijozning sochini olmoqda"}" fetchpriority="high"></div>
    ${s.logo ? `<img class="mark" src="${esc(s.logo)}" alt="">` : ""}
    <div class="pole" aria-hidden="true"><canvas></canvas></div>
    <div class="hero-text">
      <h1${fit < 1 ? ` style="--fit:${fit.toFixed(2)}"` : ""}>${esc(s.name)}</h1>
      <p class="lead">${esc(s.lead)}</p>
      <div class="actions">
        <button type="button" class="btn red big" data-book${say("u1", book)}</button>
        ${s.tel ? `<a class="btn clear big" href="tel:${esc(s.tel)}">${icon("phone")}Qoʻngʻiroq</a>` : ""}
      </div>
      ${s.hours ? `<p class="open" ${id("open-now")}><i></i><span>${esc(s.hours)}</span></p>` : ""}
    </div>
    ${s.booking ? `<div class="widget glass" data-lens aria-live="polite">
      <h2>Eng yaqin boʻsh vaqt</h2>
      <p class="widget-day" ${id("next-day")}>Tekshirilmoqda…</p>
      <div class="next" ${id("next-slots")}><span class="ghost"></span><span class="ghost"></span><span class="ghost"></span></div>
    </div>` : ""}
  </section>

  <section class="services view" data-part="xizmatlar" data-view="xizmatlar">
    <div class="services-head">
      <h2 class="title"${say("u2", "Xizmatlar")}</h2>
      <p class="under"${say("u3", s.booking ? "Xizmatni bosing va boʻsh vaqtni tanlang." : "Xizmatni bosing va raqamingizni qoldiring.")}</p>
      <img src="/umar/asboblar.webp" width="960" height="640" alt="Ustara, choʻtka va mashinka tishlari mato ustida terilgan" loading="lazy">
    </div>
    <div class="services-list">
      <ul class="group">${s.services.map(service).join("")}
      </ul>
      ${s.tel && s.services.some((one) => !one.narx) ? `<p class="hint">Narxni telefon orqali soʻrang: <a href="tel:${esc(s.tel)}">${esc(s.phone)}</a></p>` : ""}
      ${s.goods.length ? `<h3 class="shelf">Mahsulotlar</h3><ul class="group">${s.goods.map((one) => service(one).replace("data-service=", "data-ware=")).join("")}</ul>` : ""}
    </div>
  </section>

  <section class="quote view on" data-view="asosiy">
    <figure class="glass" data-lens="4">
      <blockquote${say("u4", s.known ? s.known.quote : s.booking ? "Boʻsh vaqtni oʻzingiz tanlang: kelganingizda navbat kutmaysiz." : "Raqamingizni qoldiring, vaqtni qoʻngʻiroq qilib kelishamiz.")}</blockquote>
      <figcaption>${esc(s.name)}</figcaption>
    </figure>
  </section>

  <section class="about view on" data-part="usta" data-view="asosiy">
    <img src="${esc(s.shop || "/umar/qaychilar.webp")}" width="960" height="640" alt="${s.shop ? esc(s.name) : "Yogʻoch devorga osilgan sartarosh qaychilari"}" loading="lazy">
    <div>
      <h2 class="title"${say("u5", s.known ? s.known.years : "Ustaxonamiz haqida")}</h2>
      <p${s.about ? `>${esc(s.about)}` : say("u6", s.known ? s.known.about : `${s.name}: erkaklar uchun soch va soqol xizmati.${s.hours ? ` Ish vaqti: ${s.hours.charAt(0).toLowerCase()}${s.hours.slice(1)}.` : ""}`)}</p>
      ${insta}
    </div>
  </section>

  ${s.booking ? `<section class="mine view" data-part="navbatim" data-view="navbatim">
    <h2 class="title">Navbatim</h2>
    <div class="mine-list" ${id("mine-list")}></div>
  </section>` : ""}

  <section class="place view" data-part="manzil" data-view="manzil">
    <div class="place-in">
      <h2 class="title">${s.address ? "Manzil" : "Aloqa"}</h2>
      ${s.address ? `<p class="address">${esc(s.address)}</p>` : `<p class="address"${say("u8", "Kelishdan oldin yozing yoki qoʻngʻiroq qiling.")}</p>`}
      <div class="place-actions">
        ${s.address ? `<a class="btn white big" href="${esc(s.map)}" target="_blank" rel="noopener">${icon("route")}Xaritada ochish</a>` : ""}
        ${s.tel ? `<a class="btn clear big" href="tel:${esc(s.tel)}">${icon("phone")}${esc(s.phone)}</a>` : ""}
      </div>
      <dl>
        ${s.span || s.hours ? `<div><dt>Ish vaqti</dt><dd>${esc(s.span || s.hours)}</dd></div>` : ""}
        ${social("Telegram", s.tg, s.tgName)}
        ${social("Instagram", s.insta, s.instaName)}
      </dl>
      <button type="button" class="install${s.icon ? "" : " bare"}" ${id("install")} hidden>
        ${s.icon ? `<img src="${esc(s.icon)}" width="52" height="52" alt="">` : ""}
        <span><b>Telefonga ilova qilib oʻrnating</b><span>Bosh ekrandan bir bosishda ochiladi</span></span>
        ${icon("add")}
      </button>
      ${s.known ? `<p class="credit">Suratlar: StockSnap, CC0</p>` : ""}
    </div>
    <div class="cloth" aria-hidden="true"></div>
  </section>
</main>

<div class="tabbar">
  <nav class="tabs glass" data-lens aria-label="Ilova boʻlimlari">
    <span class="pill" aria-hidden="true"></span>
    ${tabs.map(([key, sign, label], index) => `<button type="button" data-tab="${key}"${index ? "" : ' aria-current="page"'}>${icon(sign)}${label}${key === "navbatim" ? `<b class="badge" ${id("badge")} hidden></b>` : ""}</button>`).join("\n    ")}
  </nav>
  <button type="button" class="fab" data-book>${icon("cal")}Yozilish</button>
</div>

<dialog class="sheet" ${id("sheet")} aria-labelledby="${ref("sheet-title")}">
  <form method="dialog" class="sheet-in" ${id("book-form")} novalidate>
    <div class="grab" ${id("grab")}><i></i></div>
    <header>
      <button type="button" class="round" ${id("back")} aria-label="Orqaga">${icon("back")}</button>
      <h2 ${id("sheet-title")} tabindex="-1">Xizmatni tanlang</h2>
      <button type="button" class="round" ${id("close")} aria-label="Yopish">${icon("x")}</button>
    </header>
    <div class="progress" ${id("progress")} aria-hidden="true"><i></i>${s.booking ? "<i></i>" : ""}<i></i></div>

    <div class="step" data-step="1"><div class="pick" ${id("pick")} role="group" aria-labelledby="${ref("sheet-title")}"></div></div>

    <div class="step" data-step="2" hidden>
      <div class="days" ${id("days")} role="group" aria-label="Kun"></div>
      <div ${id("times")}></div>
    </div>

    <div class="step" data-step="3" hidden>
      <div class="recap" ${id("recap")}></div>
      <div class="fields">
        <label for="${ref("f-name")}">Ismingiz<input ${id("f-name")} name="name" autocomplete="name" maxlength="60" placeholder="Masalan, Aziz" enterkeyhint="next"></label>
        <label for="${ref("f-phone")}">Telefon<span class="phone"><span>+998</span><input ${id("f-phone")} name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" enterkeyhint="next"></span></label>
        <label for="${ref("f-note")}">${s.booking ? "Izoh (ixtiyoriy)" : "Qulay kun va vaqt"}<textarea ${id("f-note")} name="note" rows="2" maxlength="300" placeholder="${s.booking ? "Masalan, yonlari kalta boʻlsin" : "Masalan, ertaga soat 18:00"}"></textarea></label>
        ${s.card ? `<div class="pays" ${id("pays")} role="group" aria-label="Toʻlov turi" hidden><button type="button" aria-pressed="true" data-pay="">Joyida toʻlayman</button><button type="button" aria-pressed="false" data-pay="1">Karta orqali hozir</button></div>` : ""}
      </div>
      <p class="hint">Raqamingiz faqat shu navbat boʻyicha bogʻlanish uchun kerak.</p>
    </div>

    <div class="step done" data-step="4" hidden>
      <div class="tick">${icon("check")}</div>
      <p class="done-when" ${id("done-when")}></p>
      <p ${id("done-what")}></p>
      <a class="btn soft big" ${id("done-cal")}>${icon("cal")}Taqvimga qoʻshish</a>
      <p class="hint" ${id("done-hint")}></p>
    </div>

    <p class="error" ${id("error")} role="alert" hidden></p>
    <footer>
      <p ${id("summary")}></p>
      <button type="submit" class="btn red big" ${id("next")}>Davom etish</button>
    </footer>
  </form>
</dialog>

<dialog class="alert" ${id("alert")} aria-labelledby="${ref("alert-title")}">
  <form method="dialog" class="glass">
    <h2 ${id("alert-title")}></h2>
    <p ${id("alert-text")}></p>
    <div><button class="btn soft big" value="no" ${id("alert-no")}>Yoʻq</button><button class="btn red big" value="yes" ${id("alert-yes")}>Ha</button></div>
  </form>
</dialog>
</div>`;
}
