/**
 * The drawn designs came with a sample shop's promises: an official guarantee, free engraving, delivery by tomorrow,
 * a free check-up. The owner never gave them, so they do not go out under the owner's name. Whole blocks that only
 * hold such a promise (or a tool that does not work, like a scent test) go, single lines go with their little box,
 * and a few headlines get a plain wording. A text the owner typed in the editor is never touched.
 */

/** A block of the page with one of these is left out. The hero and the last list of goods always stay. */
const BLOCKS = new RegExp([
  // perfume
  "Qaysi hid(lar)? ", "Avval sinab ko'ring", "Bayram va tug'ilgan kun", "Asl nusxa", "Atir oilalari", "Uch qavatli hikoya", "Uyning chiziqlari", "Butik xizmati", "Butik tajribasi", "Shaxsiy maslahat", "3 ?qadam", "Kayfiyat bo'yicha", "Sovg'a qutisini", "Sinov to'plami", "razliv",
  // home and general goods
  "Topshirish punkt", "Filtrlar bilan tez", "Kategoriyalar", "Xona bo'yicha", "Sovg'a ro'yxati", "Tayyor ro'yxatlar", "Obuna: har oy", "Sovg'a topish", "Yosh bo'yicha", "Flash sale", "Kun taklifi", "Xarid qilishSmart", "Kuryer",
  // food
  "3 yo'l", "Arzonroq", "Boshqa bo'limlar", "Qanday tayyorlaymiz", "muzlatilgan mahsulot", "Qayerdan keladi", "Stol band", "Faqat bugun", "kombongizni", "Kombo yig'ing", "Happy hour", "Katta buyurtma", "Menyuni telefonda oching", "Qanday\\s*05",
  // clothes and shoes
  "Obrazni to'liq", "Atelye", "Mavsum chegirmasi", "O'lchamni topamiz", "O'lchamingizni toping", "Qanday yaratiladi", "uch usta qo'li", "Shaxsiy primerka", "g/m²", "ertasi kuni", "Maktab formasi to'plami", "qanday topaman", "teriga yoqimli", "Pasport va karta", "Rasmiylashtirish",
  "Nima uchun kerak", "Razmerni aniq", "Razmer jadvali", "Quti va yorliq", "Drop qoidalari", "Drop qanday", "Holat shkalasi", "Konsignatsiya", "savolda tanlaymiz", "01 / 03", "Taqqoslash", "Razmer(ingiz)?\\s*36", "Oyoq o'sdimi",
  // watches
  "Qanday soat kerak", "Qadoq va gravyura", "Nima qila oladi", "TRADE-IN", "zaxira quvvati", "Konfigurator", "GPS-soati", "Kafolat va", "Sovg'aga tayyor",
  // salon and clinic
  "Sovg'a sertifikati", "Sertifikat", "Nega biz", "Marosim, to'rt", "Mijozlar roziligi", "rangingizni tanlang", "Shaffoflik", "Birinchi manikyur", "tomografiya", "rentgen, 3D", "4 qadam", "Hamkor sug'urta", "malakali shifokor", "3D\\s*rentgen", "Raqamli rentgen", "Savollar\\s*Implant", "Konsyerj", "Texnologiyalar", "Raqamli tabassum dizayni\\s*Mikroskop", "Og'riqsiz usullar", "tishchalar klubi", "Ota-onalar so'raydi", "Asosiy xizmatlar", "kanal davolash", "Barcha xizmatlar bir joyda",
].join("|"), "i");

/** Rows of the sample shop's departments that are drawn as a strip, without a heading. */
const STRIPS = /^(ElektronikaMaishiy|choynakquloqchin|YugurishKundalik|KlassikSport|KostyumlarPalto|FutbolkaXudi|HammasiSmartSport)/;

/** A single line with one of these goes, together with the little box it stands in. */
const LINES = new RegExp([
  "razliv", "har bir atirdan", "kafolat", "gravyura", "bepul", "ertaga (yetkaz|qabul)", "bo'ylab", "Tez yetkaz", "almashtir", "Kiyib ko'rib", "cheklangan", "\\bdrop", "asl nusxa", "^original$", "legit", "sertifikat", "chegirma", "aksiya", "punkt", "obuna", "birinchi bo'lib biling",
  "Click|Payme", "steril", "diler$", "Rasmiy yetkazib", "trade-in", "pre-owned", "^o'z servis", "litsenziya", "implantga", "malakali", "sug'urta", "tomografiya", "WhatsApp", "TikTok", "^\\(0\\)$", "Hozir ochiq", "Smash burger bar", "· 42 razmer", "Mening razmerim", "▾$", "›$", "Telegram botda", "^Kirish$", "Navbat", "Bitta odamga", "Hid (testi|tanlash)", "Testni boshlash", "Kayfiyat tanlash", "Sovg'a qutisi", "Qaysi biri", "Atelyega", "Primerkaga", "O'lchamni? topish", "Moslikni", "Butikda", "Kombo", "Juftimni", "Tanlab berish", "^(Runner Pro|RETRO 90|COURT HIGH|LIMITED|Klassik Avtomat 40|SKELET AVTOMAT)$", "^(choynak|quloqchin|ryukzak|chiroq)$", "Og'riqsiz gel", "O'yin burchagi", "Ota-ona yonida", "Yozma reja", "Rasmiy chek", "Joyni band qilish", "Showroom", "Tug'ilgan kun", "^Xona bo'yicha$", "^Yig'ish$", "^(Quvnoq|Romantik|Jasur|Sokin)$", "^(Bolaga|O'smirga|Onaga|Otaga)$", "Oldingi drop", "to'liq menyu$", "Sovg'a (tanlash|topish)$", "Razmer(ni|ingizni) (topish|tanlang)", "Eslatma", "Do'konga yozilish", "alohida olgandan", "5 ml", "^Sinov to'plami", "O'lcham(ni)? topish", "^Maktab formasi", "^Lookbook$", "Sovg'a ro'yxati", "qadog'i", "SpO₂", "EKG", "Milkshake", "^har (davolash|to'lov|bir bemor)", "^yozma smeta", "^klinika ichida$", "quvvat bir", "sog'liq o'lchovlari", "^Manikyur · Qosh", "shifokorlar qo'lida", "Telegram navbat", "Obuna", "^Qayta qo'ng'iroq so'rash —",
].join("|"), "i");

/** Menu and footer links that lead to pages the site does not have. */
const NAV = /^(brendlar|razliv|gravyura|butik|chegirma|aksiyalar|kayfiyat|mini atirlar|sovg'a qutisi|sovg'a topish|sovg'a|sinov to'plami|flash sale|tayyor ro'yxatlar|obuna|punktlar|showroom|lookbook|primerka|meros|kapsula|kolleksiyalar|o'lchamlar|kalendar|drop|kamyob|sotish|legit check|razmer|tanlash|trade-in|servis|pre-owned|cheklangan seriya|yig'ish|kafolat( va servis)?|kafolat shartlari|gps-soat|sovg'a sertifikati|a'zolik|\d* ?ustalar|\d* ?ishlar|ranglar|shifokorlar|natijalar|savollar|fikrlar|bolalar klubi|filiallar|manzillar|kombo|kun taklifi|qaytarish|yetkazish va to'lov|sotuvchi bo'lish|barcha xizmatlar|batafsil →|xaridorlarga|bemorlarga|do'kon haqida|klinika|biz haqimizda|razmer (jadvali|almashtirish)|o'lcham (jadvali|almashtirish)|parvarish|kiyib ko'rib to'lash|yangi kelgan)$/i;

/** Headlines that promise something, said plainly. */
const PLAIN: [RegExp, string][] = [
  [/^Sizga mos hid\s*3 savolda|^O'z hidingizni 3 savolda/i, "O'zingizga mos hidni toping"],
  [/^Atir\.\s*Avval\s*sinab ko'ring/i, "Atir. Har kun uchun."],
  [/^Avval sinab ko'ring\. Keyin sevib/i, "Sizga yarashgan atirlar"],
  [/^Asl atirlar · Razliv$/i, "Atirlar"],
  [/^Kolleksiya No\. 7$|^Adras kapsulasi$|^KUZ[–-]QISH 2026$/i, "Yangi kolleksiya"],
  [/^Sizga moslab tikilgan/i, "Sizga yarashgan kiyim"],
  [/^Drop 07:/i, "Qish ko'chada"],
  [/^Ipak yo'li, bugungi/i, "Klassika, bugungi bichimda"],
  [/^LIMITED\s*DROP/i, "Yangi juftlar"],
  [/^Kolleksiyangiz uchun kamyob/i, "Kolleksiyangiz uchun yangi juftlar"],
  [/^Kamyob (va kolleksion )?juftlar$/i, "Krossovkalar"],
  [/^Har bir\s*soniya\s*qo'lda/i, "Har bir soniya qadrli"],
  [/^Bitta korpus\.\s*Besh tasma/i, "Oddiy soat. Har kun uchun."],
  [/^Tandirda pishgan non/i, "Bugun nima yeymiz?"],
  [/^Uch avlod bemorlari/i, "Oilangiz tabassumi uchun klinika"],
  [/^Go'zallik saloni · Toshkent$/i, "Go'zallik saloni"],
  [/^Dental Atelier · Toshkent$|^Stomatologiya klinikasi · Toshkent$/i, "Stomatologiya klinikasi"],
  [/^Drop 02$/i, "Katalog"],
  [/^Cheklangan son$/i, "Tanlangan"],
  [/^Rasmiy diler$|^Mexanik soatlar butigi$/i, "Qo'l soatlari"],
  [/^Telegram bot( →)?$/i, "Telegram"],
  [/^Uchta burger/i, "Bizning menyu"],
  [/^Bitta joy, bitta stol$|^Filiallar( va ish vaqti)?$/i, "Manzil va ish vaqti"],
  [/^Bosh filial$/i, "Manzil"],
  [/^Bugun yoziling, ertaga/i, "Qabulga yoziling"],
  [/^Vaqtni tanlang, (SMS|tasdiq)/i, "Qulay vaqtni tanlab yoziling."],
  [/^3 · SMS yoki/i, "3 · Yoziling, salon tasdiqlaydi"],
  [/^2 · Usta va vaqt/i, "2 · Vaqtni tanlang"],
  [/^3-QADAM · VAQT/i, "2-QADAM · VAQT"],
  [/^Ustangizni tanlang, vaqtni|^Ustani tanlang, vaqtni/i, "Xizmatni tanlang, vaqtni bir bosishda band qiling"],
  [/^“Quvnoq” uchun$/i, "Atirlar"],
  [/^Bugun qanday kayfiyatdasiz/i, "Bugun qanday hid tanlaymiz?"],
  [/^Keyingisi: shifokor/i, "Yozilish"],
  [/^1\/3 · XIZMATNI/i, "XIZMATNI TANLANG"],
  [/^Savat(cha)?\s*[·(]\s*\d+\)?$/i, "Savatcha"],
];

/** A tool drawn inside the first screen that does nothing, or a sample person or parcel: its whole card goes. */
const CARDS = /^(Qanday kayfiyatni yoqtirasiz|Qaysi kayfiyat sizga|Buyurtmani jonli kuzating|Elektronika›|Smartfonlar$|Oversize xudi|2-QADAM)/i;

/** Labels of sample goods under drawn pictures: the picture stays, the label goes. */
const LABELS = /^(0\d (Amber|Atirgul|Bergamot|Kedr|Vanil)|(Charm|Neylon|Milan|Kauchuk), .+|Oq|Qora|Kulrang|Bej|Moviy|Yashil|Bordo|Sut rang|3[5-9]|4[0-6])$/;

const hasAct = (el: Element) => Boolean(el.querySelector("a,button,input,svg")) || /^(HEADER|SECTION)$/.test(el.tagName);
const DAYS = ["Yak", "Dush", "Sesh", "Chor", "Pay", "Juma", "Shan"];

const words = (el: Element) => (el.textContent ?? "").replace(/\s+/g, " ").trim();
const goods = "[data-list],[data-item],[data-pid]";

/** From a line up to the box that repeats next to its likes (icon + title + small text), at most four steps. */
function boxOf(line: Element, stop: Element) {
  let el: Element = line;
  for (let up = 0; up < 4; up += 1) {
    const parent = el.parentElement;
    // a big drawing next to the line is the picture of the page, not an icon
    if (parent && Array.from(parent.querySelectorAll("svg")).some((svg) => Number(svg.getAttribute("height") ?? 0) > 60)) break;
    if (!parent || parent === stop || parent.matches("section,header,footer") || parent.querySelector(`${goods},[data-hero],[data-f],input`)) break;
    const twins = Array.from(parent.children).filter((one) => one !== el && one.tagName === el.tagName && one.children.length === el.children.length);
    if (twins.length && el.querySelector("svg,b,strong,span,div")) return el;
    // a box with no other words in it is this line's own box
    if (words(parent) !== words(el) && parent.children.length > 3) break;
    if (words(parent) !== words(el) && !parent.querySelector(":scope > svg, :scope > * > svg")) {
      const next = parent.parentElement;
      const like = next ? Array.from(next.children).some((one) => one !== parent && one.tagName === parent.tagName && one.children.length === parent.children.length) : false;
      if (!like) break;
    }
    el = parent;
  }
  return el;
}

export function honest(root: Element, texts: Record<string, string>, drop: (el: Element | null) => void) {
  const own = (el: Element) => Boolean(el.closest("[data-t]") && el.closest("[data-t]")!.getAttribute("data-t")! in texts) || Array.from(el.querySelectorAll("[data-t]")).some((one) => (texts[one.getAttribute("data-t")!] ?? "").trim());

  let page: Element = root;
  while (page.children.length === 1) page = page.children[0];
  const blocks = Array.from(page.children).flatMap((one) => (one.tagName === "MAIN" ? Array.from(one.children) : [one]));

  for (const block of blocks) {
    if (/^(HEADER|FOOTER|ASIDE|STYLE)$/.test(block.tagName) || block.matches("[data-hero]") || block.querySelector("[data-hero]") || own(block)) continue;
    const text = words(block);
    if (!BLOCKS.test(text) && !STRIPS.test(text.replace(/\s/g, ""))) continue;
    // goods stay on the page at least once
    if (block.querySelector("[data-list]") && root.querySelectorAll("[data-list]").length === block.querySelectorAll("[data-list]").length) continue;
    block.remove();
  }

  root.querySelectorAll("*").forEach((el) => {
    if (!el.isConnected || el.closest(`svg,${goods}`) || !CARDS.test(words(el)) || el.querySelector(`${goods},[data-hero],h1`) || own(el)) return;
    let card = el;
    while (card.parentElement && card.parentElement !== page && !blocks.includes(card.parentElement) && !card.parentElement.querySelector(`${goods},[data-hero],h1`)) {
      // cards of one row: only this one goes
      if (Array.from(card.parentElement.children).some((one) => one !== card && one.tagName === card.tagName && /QADAM/.test(words(one)) && /QADAM/.test(words(card)))) break;
      card = card.parentElement;
    }
    card.remove();
  });
  root.querySelectorAll("*").forEach((el) => { if (!el.children.length && !el.closest(`svg,option,${goods},[data-cats],[data-f]`) && !own(el) && LABELS.test(words(el))) el.remove(); });
  // the sign-up for news goes nowhere
  root.querySelectorAll("footer input").forEach((input) => input.remove());
  // the site has one language, no wish list and no visitor accounts: their buttons would do nothing
  root.querySelectorAll("*").forEach((el) => {
    if (!el.isConnected || !/^UZ ?[/·]? ?RU$/.test(words(el)) || el.querySelector("[data-f]")) return;
    let box = el;
    while (box.parentElement && box.parentElement !== root && words(box.parentElement) === words(box) && !hasAct(box.parentElement)) box = box.parentElement;
    box.remove();
  });
  root.querySelectorAll("[data-r='fav'],[aria-label^='Sevimli'],[aria-label='Kabinet']").forEach((el) => el.remove());
  // drawn days become the real next days
  const days = Array.from(root.querySelectorAll("*")).filter((el) => el.children.length === 2 && /^(Bugun|Dush|Sesh|Chor|Pay|Juma|Shan?|Yak) ?\d{1,2}$/.test(words(el)));
  days.forEach((el, index) => {
    const day = new Date();
    day.setDate(day.getDate() + index);
    const label = index ? DAYS[day.getDay()] : "Bugun";
    const written = Array.from(el.childNodes).find((node) => node.nodeType === 3 && (node.textContent ?? "").trim());
    if (written) written.textContent = label;
    else el.children[0].textContent = label;
    el.children[1].textContent = String(day.getDate());
  });

  // a drawn basket already full of goods; the real one opens by itself
  root.querySelectorAll("aside").forEach((aside) => { const inside = aside.querySelectorAll("[data-list]").length + (aside.matches("[data-list]") ? 1 : 0); if (inside && root.querySelectorAll("[data-list]").length > inside) aside.remove(); });
  // "Ayollar | Erkaklar | Bolalar" switch of the sample salon
  root.querySelectorAll("header button, header span, header div > a").forEach((el) => { if (el.isConnected && !el.closest("nav") && !el.children.length && /^(Ayollar|Erkaklar|Bolalar)$/.test(words(el))) drop(el); });

  // Headlines and labels
  root.querySelectorAll("h1,h2,h3,h4,p,span,b,strong,div,a,button").forEach((el) => {
    if (!el.isConnected || own(el) || el.closest("[data-item],[data-pid]") || (el.children.length && (!/^H\d$/.test(el.tagName) || el.querySelector("div,p,h1,h2,h3")))) return;
    const plain = PLAIN.find(([test]) => test.test(words(el)));
    if (plain) el.textContent = plain[1];
    else if (!el.children.length && /Telegram bot\b/.test(words(el))) el.textContent = words(el).replace(/Telegram bot\b/g, "Telegram");
  });

  root.querySelectorAll("header a, header nav *, footer a, footer nav *, footer b, footer h3, footer h4, nav a").forEach((el) => {
    if (el.isConnected && !el.children.length && !own(el) && NAV.test(words(el))) drop(el);
  });

  // "Katalog · Punktlar · Aloqa" at the foot of the phone page: only what the site has stays
  root.querySelectorAll("footer *").forEach((el) => {
    const parts = words(el).split(" · ");
    if (el.children.length || parts.length < 2 || own(el)) return;
    const kept = parts.filter((part) => !NAV.test(part) && !LINES.test(part) && !/^(maktab|yetkazish|tasmalar|soatlar)$/i.test(part));
    if (kept.length < parts.length) { if (kept.length) el.textContent = kept.join(" · "); else drop(el); }
  });

  root.querySelectorAll("*").forEach((el) => {
    if (!el.isConnected || el.closest("svg,[data-item],[data-pid],[data-cats]") || el.matches("[data-hero='text'],option,select") || own(el)) return;
    const said = Array.from(el.childNodes).filter((node) => node.nodeType === 3).map((node) => node.textContent ?? "").join(" ").replace(/\s+/g, " ").trim();
    if (!said || !LINES.test(said) || el.querySelector(goods)) return;
    // "Katalog · Punktlar · Aloqa": only the parts that are true stay
    const parts = said.split(" · ");
    if (!el.children.length && parts.length > 1) {
      const kept = parts.filter((part) => !LINES.test(part) && !NAV.test(part.trim()));
      if (kept.length) { el.textContent = kept.join(" · "); return; }
    }
    const grid = boxOf(el, page);
    const row = grid.parentElement as HTMLElement | null;
    drop(grid);
    // the row closes up instead of keeping an empty column
    const drawn = row?.isConnected ? /repeat\((\d+)/.exec(row.style?.gridTemplateColumns ?? "") : null;
    if (row && drawn && row.children.length && row.children.length < Number(drawn[1])) row.style.gridTemplateColumns = `repeat(${row.children.length},minmax(0,1fr))`;
  });

  // Blocks whose words are all gone leave no empty band behind.
  blocks.forEach((block) => {
    if (block.isConnected && !words(block) && !block.matches("[data-list]") && !block.querySelector("img,input,[data-list],[data-hero],[data-slot],[data-f],svg")) block.remove();
  });
}
