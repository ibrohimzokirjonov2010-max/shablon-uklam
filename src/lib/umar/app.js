/* eslint-disable */
// @ts-nocheck
/**
 * How the "Sartarosh Umar" page works: the barber's own code. What it asked its own server for (free times, bookings)
 * now comes through `env` from Sayt Studio: the owner's calendar, the panel and the visitor's own bookings.
 */
import { lenses } from "./glass.js";
import { icon as sign } from "./page.js";
import { pole } from "./pole.js";

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const DAYS = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];
const SHORT = ["Yak", "Du", "Se", "Chor", "Pay", "Ju", "Sha"];

export function mountUmar(env) {
  const root = env.root, cfg = env.shop, off = env.off;
  const $ = (s) => root.querySelector(s.replace(/#([\w-]+)/g, `#um${cfg.no}-$1`)), $$ = (s) => [...root.querySelectorAll(s)];
  const listen = (to, type, fn, options) => { to.addEventListener(type, fn, options); off(() => to.removeEventListener(type, fn, options)); };
  /** The phone layout goes by the window on the site itself and by the box in a preview. */
  const wide = window.matchMedia("(min-width: 900px)");
  const phoneView = { get matches() { return env.live ? !wide.matches : root.clientWidth < 840; } };
  const editing = env.editing;

  /* ---------- yordamchilar ---------- */
  // Salon vaqti: UTC+5. Mijoz boshqa mamlakatda boʻlsa ham toʻgʻri chiqadi.
  const salonNow = () => new Date(Date.now() + 5 * 3600e3);
  const today = (plus = 0) => new Date(salonNow().getTime() + plus * 864e5).toISOString().slice(0, 10);
  const weekday = (d) => new Date(d + "T00:00:00Z").getUTCDay();
  const dayMonth = (d) => `${+d.slice(8)}-${MONTHS[+d.slice(5, 7) - 1]}`;
  const dayName = (d) => (d === today() ? "Bugun" : d === today(1) ? "Ertaga" : `${dayMonth(d)}, ${DAYS[weekday(d)]}`);
  const service = (id) => cfg.services.find((x) => x.id === id);
  const costs = (x) => [x.davomi, x.narx].filter(Boolean).join(", ");
  function el(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) if (v != null && v !== false) k.startsWith("on") ? n.addEventListener(k.slice(2), v) : k === "class" ? (n.className = v) : n.setAttribute(k, v === true ? "" : v);
    n.append(...kids.filter((k) => k != null));
    return n;
  }
  const icon = (name) => { const box = document.createElement("template"); box.innerHTML = sign(name); return box.content.firstElementChild; };
  /** Without a server behind it the calendar file is made on the page and saved. */
  const saves = (b) => env.ics(b).startsWith("data:");
  const call = (cls, text) => (cfg.tel ? el("a", { class: cls, href: `tel:${cfg.tel}` }, text) : null);

  /* ---------- boʻsh vaqtlar ---------- */
  const cache = new Map();
  function loadDays(id, fresh) {
    const c = cache.get(id);
    if (!fresh && c && Date.now() - c.at < 30e3) return c.days;
    const days = env.days(id, Boolean(fresh));
    cache.set(id, { at: Date.now(), days });
    days.catch(() => cache.delete(id));
    return days;
  }
  async function renderNext() {
    const box = $("#next-slots"), label = $("#next-day"), first = cfg.services[0]?.id;
    if (!box || !first) return;
    try {
      const day = (await loadDays(first)).find((d) => d.slots.some((s) => s.free));
      if (!day) { label.textContent = "Yaqin kunlar toʻlgan"; box.replaceChildren(...[call("btn red", "Qoʻngʻiroq qilish")].filter(Boolean)); return; }
      label.textContent = dayName(day.date);
      box.replaceChildren(...day.slots.filter((s) => s.free).slice(0, 3).map((s) =>
        el("button", { type: "button", class: "slot", "aria-label": `${dayName(day.date)} ${s.t} ga yozilish`, onclick: () => openSheet({ service: S.service || first, date: day.date, time: s.t }) }, s.t)));
    } catch {
      label.textContent = "Vaqtlar yuklanmadi";
      box.replaceChildren(...[call("btn red", "Telefon orqali yozilish")].filter(Boolean));
    }
  }
  function renderOpen() {
    const line = $("#open-now"), week = cfg.week;
    if (!line || !week) return;
    const t = salonNow().toISOString().slice(11, 16), [from, to] = week[(salonNow().getUTCDay() + 6) % 7];
    const open = Boolean(from) && t >= from && t < to;
    line.classList.toggle("yes", open);
    line.querySelector("span").textContent = open ? `Hozir ochiq, ${to} gacha` : cfg.span ? `Hozir yopiq. Ish vaqti ${cfg.span}` : `Hozir yopiq. ${cfg.hours}`;
  }

  /* ---------- telefon ekranlari ---------- */
  const tabs = $(".tabs"), tabButtons = $$("[data-tab]"), scrolls = {}, last = tabButtons.length - 1;
  const scrollY = () => (env.live ? window.scrollY : 0);
  const scrollTo = (top, behavior) => { if (env.live) window.scrollTo({ top, behavior }); else if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: "start", behavior }); };
  let view = "asosiy";
  function show(name, keep) {
    if (!tabButtons.some((b) => b.dataset.tab === name)) name = "asosiy";
    const changed = name !== view;
    if (changed) scrolls[view] = scrollY();
    else if (!keep && phoneView.matches) scrollTo(0, "smooth");
    view = name; env.keep.view = name;
    $$(".view").forEach((v) => { const on = v.dataset.view === name; v.classList.toggle("on", on); v.classList.toggle("enter", on && changed); });
    tabButtons.forEach((b, i) => { if (b.dataset.tab === name) { b.setAttribute("aria-current", "page"); tabs.style.setProperty("--at", i); } else b.removeAttribute("aria-current"); });
    if (phoneView.matches && changed) {
      if (env.live) window.history.replaceState(window.history.state, "", name === "asosiy" ? window.location.pathname + window.location.search : `#${name}`);
      scrollTo(scrolls[name] || 0, "instant");
    }
    if (name === "navbatim" && changed) renderMine();
  }
  // Tanlovni barmoq bilan surish, iOS panelidagidek
  {
    let from = null, moved = false;
    const cell = () => (tabs.clientWidth - 8) / (last + 1);
    tabs.addEventListener("pointerdown", (e) => { from = e.clientX; moved = false; });
    listen(window, "pointermove", (e) => {
      if (from == null || (!moved && Math.abs(e.clientX - from) < 8)) return;
      moved = true; tabs.classList.add("drag");
      tabs.style.setProperty("--at", Math.min(last, Math.max(0, (e.clientX - tabs.getBoundingClientRect().left - 4) / cell() - .5)));
    });
    const end = (e) => {
      if (from == null) return;
      from = null; tabs.classList.remove("drag");
      if (moved) show(tabButtons[e.type === "pointerup" ? Math.round(+tabs.style.getPropertyValue("--at")) : tabButtons.findIndex((b) => b.dataset.tab === view)].dataset.tab, true);
    };
    listen(window, "pointerup", end); listen(window, "pointercancel", end);
    tabButtons.forEach((b) => b.addEventListener("click", () => { if (!moved) show(b.dataset.tab); moved = false; }));
  }
  $$("[data-go]").forEach((one) => one.addEventListener("click", (e) => {
    e.preventDefault();
    if (editing) return;
    const to = one.dataset.go;
    if (phoneView.matches) { show(to); return; }
    if (env.live) window.history.replaceState(window.history.state, "", `#${to}`);
    if (to === "navbatim") renderMine();
    $(`[data-part="${to}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  /* ---------- yozilish oynasi ---------- */
  const sheet = $("#sheet"), S = { step: 1, service: null, date: null, time: null, days: null, busy: false };
  const LAST = 3, prev = (step) => (step === 3 && !cfg.booking ? 1 : step - 1), after = cfg.booking ? 2 : 3;
  const me = env.box.get("mijoz", {});
  $("#f-name").value = me.name || ""; $("#f-phone").value = me.phone || "";
  let byCard = false, state = null;
  $$("[data-pay]").forEach((b) => b.addEventListener("click", () => { byCard = Boolean(b.dataset.pay); $$("[data-pay]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); renderFooter(); }));

  const TITLES = { 1: "Xizmatni tanlang", 2: "Vaqtni tanlang", 3: "Maʼlumotlaringiz", 4: cfg.booking ? "Navbat olindi" : "Arizangiz ketdi" };
  function fail(msg) { $("#error").textContent = msg || ""; $("#error").hidden = !msg; }

  function openSheet(pre = {}) {
    if (editing || !cfg.services.length) return;
    if (S.step === 4) Object.assign(S, { service: null, date: null, time: null });
    Object.assign(S, pre);
    if (!sheet.open) {
      sheet.showModal();
      if (env.live) { window.history.pushState({ sheet: true }, ""); state = true; }
      document.documentElement.style.overflow = "hidden";
    }
    go(pre.service ? after : 1);
  }
  function shut() { if (sheet.open) sheet.close(); }
  sheet.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    sheet.style.transform = "";
    if (state) { state = null; window.history.back(); }
  });
  off(() => { state = null; if (sheet.open) { document.documentElement.style.overflow = ""; } });
  if (env.live) listen(window, "popstate", () => { if (sheet.open && state) { state = null; sheet.close(); } });

  function go(step) {
    S.step = step; fail();
    $$(".step").forEach((s) => { s.hidden = +s.dataset.step !== step; if (!s.hidden) s.scrollTop = 0; });
    $("#sheet-title").textContent = TITLES[step];
    $("#back").style.visibility = step === 2 || step === 3 ? "" : "hidden";
    $("#progress").hidden = step === 4;
    [...$("#progress").children].forEach((i, n) => i.classList.toggle("on", n < (cfg.booking || step === 1 ? step : 2)));
    if (step === 1) renderPick();
    if (step === 2) renderTimes();
    if (step === 3) renderRecap();
    renderFooter();
    $("#sheet-title").focus({ preventScroll: true });
  }
  function renderFooter() {
    const x = service(S.service), sum = $("#summary"), btn = $("#next");
    sum.replaceChildren();
    if (x && S.step === 2) sum.append(el("b", {}, x.nom), S.time ? `${dayName(S.date)}, ${S.time}` : x.davomi);
    btn.textContent = S.busy ? "Yuborilmoqda…" : S.step === 3 ? (byCard && x?.fixed ? "Toʻlovga oʻtish" : cfg.booking ? "Navbatni tasdiqlash" : "Yuborish") : S.step === 4 ? "Tayyor" : "Davom etish";
    btn.disabled = S.busy || (S.step === 1 && !S.service) || (S.step === 2 && !S.time);
  }
  function renderPick() {
    $("#pick").replaceChildren(...cfg.services.map((x) => el("button", {
      type: "button", class: "opt", "aria-pressed": String(x.id === S.service),
      onclick: () => { if (S.service !== x.id) S.service = x.id; go(after); },
    }, el("b", {}, x.nom), el("span", {}, costs(x)), icon("check"))));
  }
  async function renderTimes(fresh) {
    const box = $("#times"), strip = $("#days"), id = S.service;
    if (fresh || !cache.has(id)) { strip.replaceChildren(); box.replaceChildren(el("p", { class: "note" }, "Boʻsh vaqtlar yuklanmoqda…")); }
    let days;
    try { days = await loadDays(id, fresh); }
    catch {
      if (S.service !== id) return;
      strip.replaceChildren();
      box.replaceChildren(el("div", { class: "note" }, el("p", {}, "Internet bilan aloqa yoʻq. Ulanishni tekshirib, qayta urinib koʻring."), el("button", { type: "button", class: "btn soft", onclick: () => renderTimes(true) }, "Qayta yuklash")));
      return;
    }
    if (S.service !== id || S.step !== 2) return;
    S.days = days;
    const has = (d) => d.slots.some((s) => s.free);
    if (!days.some((d) => d.date === S.date && has(d))) S.date = days.find(has)?.date ?? null;
    if (S.time && !days.find((d) => d.date === S.date)?.slots.some((s) => s.t === S.time && s.free)) S.time = null;
    strip.replaceChildren(...days.map((d) => el("button", {
      type: "button", class: "day", "data-day": d.date, "aria-pressed": String(d.date === S.date), disabled: !has(d),
      "aria-label": `${dayMonth(d.date)}, ${DAYS[weekday(d.date)]}${has(d) ? "" : ", boʻsh vaqt yoʻq"}`,
      onclick: () => { if (S.date !== d.date) { S.date = d.date; S.time = null; } drawSlots(); renderFooter(); },
    }, d.date === today() ? "Bugun" : SHORT[weekday(d.date)], el("b", {}, String(+d.date.slice(8))), MONTHS[+d.date.slice(5, 7) - 1].slice(0, 3))));
    drawSlots(); renderFooter();
    const on = strip.querySelector("[aria-pressed=true]");
    if (on) strip.scrollLeft = on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2;
  }
  function drawSlots() {
    [...$("#days").children].forEach((b, i) => b.setAttribute("aria-pressed", String(S.days[i].date === S.date)));
    const day = S.days.find((d) => d.date === S.date), box = $("#times");
    if (!day) { box.replaceChildren(el("div", { class: "note" }, el("p", {}, "Yaqin kunlarda boʻsh vaqt qolmagan."), call("btn soft", "Qoʻngʻiroq qilish"))); return; }
    const parts = [["Ertalab", "00:00", "12:00"], ["Kunduzi", "12:00", "17:00"], ["Kechqurun", "17:00", "24:00"]];
    box.replaceChildren(...parts.map(([name, a, b]) => {
      const list = day.slots.filter((s) => s.t >= a && s.t < b);
      return list.length ? el("div", { class: "part" }, el("h3", {}, name), el("div", { class: "slots", role: "group", "aria-label": name }, ...list.map((s) => el("button", {
        type: "button", class: "slot", "data-time": s.t, "aria-pressed": String(s.free && s.t === S.time), disabled: !s.free, "aria-label": s.free ? s.t : `${s.t}, band`,
        onclick: (e) => { S.time = s.t; box.querySelectorAll(".slot").forEach((x) => x.setAttribute("aria-pressed", String(x === e.currentTarget))); fail(); renderFooter(); },
      }, s.t)))) : null;
    }).filter(Boolean));
  }
  function renderRecap() {
    const x = service(S.service), pays = $("#pays");
    $("#recap").replaceChildren(...(cfg.booking ? [el("b", {}, `${dayName(S.date)}, ${S.time}`), el("span", {}, [x.nom, costs(x)].filter(Boolean).join(", "))] : [el("b", {}, x.nom), el("span", {}, costs(x))]));
    if (pays) { pays.hidden = !x.fixed; if (!x.fixed) byCard = false; }
  }
  const phoneInput = $("#f-phone");
  phoneInput.addEventListener("input", () => {
    let d = phoneInput.value.replace(/\D/g, "");
    if (d.length > 9 && d.startsWith("998")) d = d.slice(3);
    d = d.slice(0, 9);
    phoneInput.value = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7)].filter(Boolean).join(" ");
    phoneInput.closest("label").classList.remove("bad"); fail();
  });
  $("#f-name").addEventListener("input", (e) => { e.target.closest("label").classList.remove("bad"); fail(); });

  async function confirm() {
    const name = $("#f-name"), wrong = (input, msg) => { input.closest("label").classList.add("bad"); input.focus(); fail(msg); };
    fail();
    if (name.value.trim().length < 2) return wrong(name, "Ismingizni yozing.");
    if (phoneInput.value.replace(/\D/g, "").length !== 9) return wrong(phoneInput, "Telefon raqamini toʻliq yozing.");
    S.busy = true; renderFooter();
    const x = service(S.service), sent = await env.book({ service: S.service, date: S.date, time: S.time, name: name.value.trim(), phone: `+998 ${phoneInput.value}`, note: $("#f-note").value.trim(), card: byCard && Boolean(x.fixed) });
    S.busy = false;
    if (env.gone()) return;
    if (!sent.ok) {
      if (cfg.booking && /vaqt|kun/i.test(sent.text)) { S.time = null; go(2); renderTimes(true); }
      renderFooter(); fail(sent.text);
      return;
    }
    env.box.set("mijoz", { name: name.value.trim(), phone: phoneInput.value });
    cache.clear(); $("#f-note").value = "";
    const b = sent.visit;
    if (b) env.box.set("navbatlar", [b, ...env.box.get("navbatlar", [])].slice(0, 20));
    $("#done-when").textContent = b ? `${dayName(b.date)}, ${b.time}` : x.nom;
    $("#done-what").textContent = b ? `${b.serviceName}.${cfg.address ? ` ${cfg.address}.` : ""}` : "";
    $("#done-cal").hidden = !b;
    if (b) { const link = $("#done-cal"); link.href = env.ics(b); if (saves(b)) link.download = "navbat.ics"; else link.removeAttribute("download"); }
    $("#done-hint").textContent = sent.hint;
    renderNext(); renderMine();
    if (sent.pay) { shut(); S.step = 4; env.pay(sent); return; }
    go(4);
  }
  $("#book-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (S.busy) return;
    if (S.step === 1 && S.service) go(after);
    else if (S.step === 2 && S.time) go(3);
    else if (S.step === LAST) confirm();
    else if (S.step === 4) shut();
  });
  $("#back").addEventListener("click", () => go(prev(S.step)));
  $("#close").addEventListener("click", shut);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) shut(); });
  $$("[data-book]").forEach((b) => b.addEventListener("click", () => openSheet()));
  $$("[data-service]").forEach((b) => b.addEventListener("click", () => openSheet({ service: b.dataset.service })));
  $$("[data-ware]").forEach((b) => b.addEventListener("click", () => { if (!editing) env.ware(b.dataset.ware); }));
  {
    const grab = $("#grab"); let y0 = null;
    grab.addEventListener("pointerdown", (e) => { y0 = e.clientY; grab.setPointerCapture(e.pointerId); });
    grab.addEventListener("pointermove", (e) => { if (y0 != null) sheet.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
    const end = (e) => { if (y0 == null) return; const far = e.clientY - y0 > 110; y0 = null; if (far && e.type === "pointerup") shut(); else sheet.style.transform = ""; };
    grab.addEventListener("pointerup", end); grab.addEventListener("pointercancel", end);
  }

  /* ---------- navbatim ---------- */
  function ask(title, text, yes, no) {
    const d = $("#alert");
    $("#alert-title").textContent = title; $("#alert-text").replaceChildren(...[].concat(text));
    $("#alert-yes").textContent = yes; $("#alert-no").textContent = no || ""; $("#alert-no").hidden = !no;
    d.returnValue = ""; d.showModal();
    return new Promise((r) => d.addEventListener("close", () => r(d.returnValue === "yes"), { once: true }));
  }
  function drawMine(list, offline) {
    if (!cfg.booking) return;
    const live = list.filter((b) => b.status === "active" && !b.past), old = list.filter((b) => !live.includes(b)).slice(0, 5);
    live.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    $("#badge").hidden = !live.length; $("#badge").textContent = live.length;
    $("#nav-mine").hidden = !list.length; $(".mine").classList.toggle("has", list.length > 0);
    const out = [];
    if (offline) out.push(el("p", { class: "hint" }, "Internet yoʻq. Oxirgi saqlangan holat koʻrsatilmoqda."));
    if (!live.length) out.push(el("div", { class: "empty" }, el("h3", {}, "Faol navbat yoʻq"), el("p", {}, "Yozilganingizdan keyin vaqt va manzil shu yerda turadi."), el("button", { type: "button", class: "btn red big", onclick: () => openSheet() }, "Navbatga yozilish")));
    for (const b of live) out.push(el("article", { class: "ticket" }, el("div", {}, el("h3", {}, `${dayName(b.date)}, ${b.time}`), el("p", {}, `${b.serviceName}. ${b.endTime} da tugaydi.`),
      el("div", { class: "actions" }, el("a", { class: "btn white", href: env.ics(b), download: saves(b) ? "navbat.ics" : null }, "Taqvimga"), el("button", { type: "button", class: "btn clear", onclick: () => cancel(b) }, "Bekor qilish")))));
    for (const b of old) out.push(el("article", { class: "ticket old" }, el("div", {}, el("h3", {}, `${dayMonth(b.date)}, ${b.time}`), el("p", {}, `${b.serviceName}. ${b.status === "cancelled" ? "Bekor qilingan" : "Oʻtgan"}`))));
    $("#mine-list").replaceChildren(...out);
  }
  async function renderMine() {
    const list = env.box.get("navbatlar", []).map(env.aged);
    drawMine(list);
    if (!list.length || !cfg.booking) return;
    let offline = false;
    const now = (await Promise.all(list.map((b) => env.visit(b).catch((e) => { if (e.code === "missing") return null; offline ||= e.code === "offline"; return b; })))).filter(Boolean);
    if (env.gone()) return;
    // Kutish vaqtida yangi navbat qoʻshilgan boʻlsa, uni yoʻqotmaymiz
    const added = env.box.get("navbatlar", []).filter((b) => !list.some((x) => x.number === b.number));
    env.box.set("navbatlar", [...added, ...now]); drawMine([...added, ...now], offline);
  }
  async function cancel(b) {
    if (!await ask("Navbatni bekor qilasizmi?", `${dayName(b.date)}, ${b.time}. ${b.serviceName}. Bu vaqt boshqa mijozlarga ochiladi.`, "Bekor qilish", "Qolsin")) return;
    try { const now = await env.cancel(b); env.box.set("navbatlar", env.box.get("navbatlar", []).map((one) => (one.number === b.number ? now : one))); cache.clear(); renderNext(); }
    catch (e) { await ask("Bekor qilinmadi", e.message, "Tushunarli"); }
    renderMine();
  }

  /* ---------- ilova qilib oʻrnatish ---------- */
  {
    const btn = $("#install");
    const look = () => { btn.hidden = !env.installs(); };
    look();
    if (env.live) { listen(window, "ss-install", look); listen(window, "beforeinstallprompt", () => setTimeout(look)); listen(window, "appinstalled", () => { btn.hidden = true; }); }
    btn.addEventListener("click", async () => {
      if (env.canAsk()) { await env.install(); look(); return; }
      ask("Bosh ekranga qoʻshish", "Safari’da “Ulashish” tugmasini bosing, roʻyxatdan “Bosh ekranga qoʻshish”ni tanlang va “Qoʻshish”ni bosing.", "Tushunarli");
    });
  }

  /* ---------- ishga tushirish ---------- */
  if (env.live) listen(window, "hashchange", () => { if (phoneView.matches) show(window.location.hash.slice(1), true); });
  show(phoneView.matches ? (env.live ? window.location.hash.slice(1) : env.keep.view) || "asosiy" : "asosiy", true);
  if (env.live && !phoneView.matches && window.location.hash.length > 1) $(`[data-part="${CSS.escape(window.location.hash.slice(1))}"]`)?.scrollIntoView({ behavior: "instant", block: "start" });
  renderOpen(); renderNext(); renderMine();
  if (env.active) {
    const beat = setInterval(() => { if (!document.hidden) { renderOpen(); renderNext(); } }, 60e3);
    off(() => clearInterval(beat));
    listen(document, "visibilitychange", () => { if (!document.hidden) { renderOpen(); renderNext(); if (view === "navbatim") renderMine(); } });
  }
  const page = $(".page"), over = new IntersectionObserver(([e]) => page.classList.toggle("on-photo", e.isIntersecting));
  over.observe($(".hero-photo")); off(() => over.disconnect());
  // The cloth in the owner's colours.
  if (env.cloth) env.cloth().then((cloth) => { if (!env.gone()) for (const [name, src] of Object.entries(cloth)) root.style.setProperty(`--${name}`, `url(${src})`); }).catch(() => {});
  if (env.active) off(pole($(".pole"), env.cloth ? env.cloth().then((cloth) => cloth.ustun) : "/umar/ustun.webp"));
  else $(".pole canvas").remove();
  if (env.active) off(lenses(root.querySelector(".um-in")));
  if (env.live && new URLSearchParams(window.location.search).has("yozilish")) { const at = new URL(window.location.href); at.searchParams.delete("yozilish"); window.history.replaceState(window.history.state, "", at); openSheet(); }
}
