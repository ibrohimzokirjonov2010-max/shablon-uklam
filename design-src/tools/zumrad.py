"""Writes public/designs/atir-c6.json ("Zumrad"), a design made by hand and not by convert.py.

The computer and the phone page share one body, so a text the owner changes (data-t) changes on both; the
looks differ only in design-src/atir/Zumrad.css. The marks are read by src/lib/design-bind.ts. The page
promises nothing by itself: blocks without the owner's facts are left out there.
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[2]
BAG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'
LENS = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'
NAV = '<nav class="z-nav" data-nav-cats><a href="#" data-a="list" data-t="z1">Katalog</a><a href="#" data-a="contact" data-t="z2">Aloqa</a></nav>'


def page(phone):
    return f"""
<header class="z-h"><span class="z-logo" data-f="name"></span>{'' if phone else NAV}<button type="button" class="z-bag" data-a="cart" aria-label="Savat">{BAG}</button></header>
<section class="z-hero" data-scene><div class="z-pin" data-pin><div class="z-disc"></div><div class="z-first" data-first><h1 data-hero="title">O'zingizga yarashgan hidni toping</h1><p class="z-lead" data-hero="text">Atirni nomi yoki brendi bo'yicha qidiring.</p>
<div class="z-find">{LENS}<input type="search" data-search aria-label="Atir yoki brend" placeholder="Atir yoki brend"><button type="button" data-a="find" data-t="z3">Qidirish</button></div></div>
<div class="z-pic" data-hero="img" data-cut></div><div class="z-bottle" data-bottle></div>
<div class="z-show" data-show><span data-r="brand"></span><h2 data-r="name"></h2><p data-r="desc"></p><strong data-r="price"></strong><button type="button" data-r="act">Tanlash</button></div>
<span class="z-down" data-t="z10">Pastga suring</span></div></section>
<section class="z-s" data-tiles-box><h2 data-t="z4">Kim uchun tanlaysiz?</h2><div class="z-tiles" data-tiles><button type="button" class="z-tile" data-tile><b data-tile-name></b><i data-tile-img data-cut></i></button></div></section>
<section class="z-s"><h2 data-t="z5">Atirlarimiz</h2>
<div class="z-chips" data-cats><button type="button" class="z-chip" data-chip="on" style="background:#0b382d;border-color:#0b382d;color:#fff">Hammasi</button><button type="button" class="z-chip" data-chip="" style="">Bo'lim</button></div>
<div class="z-grid" data-list="8" data-list-all><article class="z-card" data-item><div class="z-img" data-r="img" data-cut></div><small data-r="brand"></small><h3 data-r="name"></h3><p data-r="amount"></p><span class="z-price" data-r="price"></span><s data-r="old"></s><div class="z-gap"></div><button type="button" class="z-add" data-r="act">Savatga</button></article></div>
<p class="z-none" data-none hidden>Bunday atir topilmadi. Boshqa nom bilan qidirib ko'ring.</p></section>
<section class="z-s" data-scent-box><h2 data-t="z11">Qaysi hid sizga yaqin?</h2><div class="z-hid"><button type="button" class="z-scent" data-scent-tile></button></div></section>
<section class="z-raz" data-portions><div><h2 data-t="z6">Avval sinab ko'ring, keyin flakon oling</h2><p data-t="z7">Razliv: atirdan kerakli hajmda quyib beramiz.</p><h3 data-por="name"></h3>
<div data-por="rows"><div class="z-row" data-por-row><span data-por="size"></span><span class="z-bar" data-por="bar"></span><span data-por="unit"></span></div></div>
<button type="button" data-a="add" data-t="z8">Hajmni tanlash</button></div><div class="z-img" data-por="img" data-cut></div></section>
<div class="z-s"><p class="z-about" data-about></p></div>
<footer class="z-f"><h2 data-t="z9">Biz bilan bog'laning</h2><div class="z-c">
<a href="#" data-need="phone"><small>Telefon</small><span data-f="phone"></span></a>
<a href="#" data-need="tg"><small>Telegram</small><span data-f="tg"></span></a>
<a href="#" data-need="ig"><small>Instagram</small><span data-f="ig"></span></a>
<div data-need="addr"><small>Manzil</small><span data-f="addr"></span></div>
<div data-need="hours"><small>Ish vaqti</small><span data-f="hours"></span></div></div>
<div class="z-big" data-f="name" aria-hidden="true"></div></footer>"""


def tight(html):
    return re.sub(r">\s*\n\s*<", "><", html.strip())


fonts = ["https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600;700&display=swap"]
css = (ROOT / "design-src/atir/Zumrad.css").read_text()
out = {"id": "atir-c6", "fonts": fonts, "css": css, "bg": "#ffffff", "d": tight(page(False)), "m": tight(page(True))}
(ROOT / "public/designs/atir-c6.json").write_text(json.dumps(out, ensure_ascii=False))
