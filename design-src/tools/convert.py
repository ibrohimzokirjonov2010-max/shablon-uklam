"""Turns the 80 concept pages (8 directions x 5 designs x desktop/phone) into data-bound design templates.

Output: <out>/<niche>-c<N>.json  {id, fonts, css, bg, d, m}
  d / m: annotated HTML of the desktop and phone page.
Annotations read by src/components/design-site.tsx:
  data-f="name|phone|addr|hours|tg|ig"   text filled from the owner's data; data-need on the block removed when empty
  data-hero="title|text|img"             hero copy and picture
  data-about                             a sample "about us" paragraph: owner's about text, or removed
  data-list / data-item / data-r=...     a list of goods or services filled with the owner's products
  data-cats                              category chips filled with the owner's categories
  data-slot                              a photo slot; filled with the hero photo, or removed
Everything the template invented for its sample business (placeholders, prices, ratings, claims) is removed here.
"""
import json, re, sys, os, copy
from bs4 import BeautifulSoup, NavigableString, Tag, Comment

KINDS = ["Klassik", "Zamonaviy", "Premium", "Minimal", "Yorqin"]
BRANDS = {
    "stomatologiya": ["Oq Marvarid", "DentaLine", "Marmar", "tish.uz", "Kulgichoq"],
    "fastfood": ["Oltin Tandir", "qarsiq.", "Qora Tutun", "non&go'sht", "Ham-ham!"],
    "salon": ["Nafis", "studio lumo", "Maison Aru", "kesim.", "Bonbon"],
    "atir": ["Atir Saroyi", "nota.", "Maison Oud", "hid.", "Puf!"],
    "kiyim": ["Libos Uyi", "drop.", "Adras & Co", "oddiy.", "Bolajon"],
    "soat": ["Vaqt Saroyi", "smartvaqt", "Kalibr", "soat.uz", "tik-tak"],
    "krossovka": ["Qadam.", "Hype/UZ", "Sole Room", "juft.", "Oyoqcha"],
    "boshqa": ["Bozorcha", "tezkor", "Uy & Dekor", "kerak.", "O'yinchoq"],
}
SERVICE = {"stomatologiya", "salon"}

APOS = "'\u2019\u02bc\u2018`"
def compact(text):
    return re.sub(r"[\s" + APOS + r"]+", "", text or "").lower()

def norm(text):
    return re.sub(r"\s+", " ", text or "").strip()

SKIP = ("style", "script", "svg", "helmet")
def texts(el):
    out = []
    if getattr(el, 'attrs', None) is None:
        return out
    for t in el.find_all(string=True):
        if isinstance(t, Comment):
            continue
        if any(p.name in SKIP for p in t.parents if isinstance(p, Tag)):
            continue
        if t.strip():
            out.append(t)
    return out

def tlen(el):
    if isinstance(el, NavigableString):
        return len(norm(str(el)))
    return sum(len(norm(str(t))) for t in texts(el))

def has_media(el):
    return bool(el.find(["svg", "img", "input", "textarea", "select", "iframe", "video", "canvas"])) or el.name in ("svg", "img", "input")

PRICE = re.compile(r"\[narx\]|\[eski narx\]|\[summa\]|\[jami\]|\d[\d\s\u00a0.,]*\s*(so'm|so\u2019m|sum|ming|mln)\b|so'm", re.I)
PH = re.compile(r"\[[^\]\n]{1,40}\]")
SEP = re.compile(r"^[\s·|•,/–\-—:;]*$")
HOURS = re.compile(r"((Har kuni|Du[–-]Sha|Du[–-]Ju|Du[–-]Yak|Dush[–-]Yak|Dush[–-]Shan|Ish kunlari|Dushanba[–-]Shanba|Har kun)[^·|\n]{0,12}?)?\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2}(,?\s*(Yak|Yakshanba)\s*(dam olish|yopiq))?", re.I)
TOKENS = [
    ("phone", re.compile(r"(Tel(efon)?:?\s*|Call-markaz:\s*)?\+998\s*\[raqam\]|(Tel(efon)?:?\s*)\[raqam\]")),
    ("addr", re.compile(r"\[Manzil\](,\s*Toshkent)?(\s*·\s*mo'ljal:\s*\[mo'ljal\])?|\[manzil\]|\[Ko'cha, uy\](,\s*Toshkent)?")),
    ("tg", re.compile(r"(Telegram:\s*)?\[@(bot|do'kon|klinika|salon)\]|\[bot nomi\]")),
    ("ig", re.compile(r"(Instagram:\s*)?\[(instagram|insta)\]|\[@[a-z0-9_.]+\]", re.I)),
    ("hours", HOURS),
]
CLAIM = re.compile(r"\boyga\b|hamkor orqali|\d+\s*daq\b|qabul qilamiz:|bo'lib to'lash|nasiya|muddatli|oyiga .* dan|12 oygacha|cashback|keshbek|kafolat \d|\d+\s*%|\d+\s*(yil|yillik) (tajriba|kafolat)|\d+\s*daqiqada|\d+\s*kunda|bepul yetkaz|sertifikat bilan|100% asl", re.I)
BADGE = re.compile(r"^(original|yangi|xit|top|hit|new|sale|aksiya|chegirma|eksklyuziv|limited|bestseller|-?\d+%|−\d+%|\d+\+?)$", re.I)
ACT = re.compile(r"savat|yozil|buyurtma|qo'sh|tanla|band qil|olish|xarid|sotib|\+", re.I)


class Page:
    def __init__(self, html, niche, kind_index, phone):
        self.soup = BeautifulSoup(html, "html.parser")
        self.niche, self.ki, self.phone = niche, kind_index, phone
        self.brand = BRANDS[niche][kind_index]
        xdc = self.soup.find("x-dc")
        helmet = xdc.find("helmet")
        self.fonts = [l["href"] for l in helmet.find_all("link") if "fonts.googleapis" in l.get("href", "")] if helmet else []
        self.css = "\n".join(s.get_text() for s in helmet.find_all("style")) if helmet else ""
        if helmet:
            helmet.decompose()
        self.root = next(c for c in xdc.children if isinstance(c, Tag))
        st = self.root.get("style", "")
        st = re.sub(r"(^|;)\s*(width|height|min-height|overflow)\s*:[^;]*", r"\1", st)
        self.root["style"] = st.strip(";")
        self.log = []
        self.orig = {}

    # ------------------------------------------------------------ helpers
    def remember(self):
        self.lead = {}
        for el in self.root.find_all(True):
            self.orig[id(el)] = tlen(el)
            first = next((norm(str(t)) for t in texts(el) if len(norm(str(t))) >= 3 and not re.fullmatch(r"[\d\s.]+", norm(str(t)))), None)
            if first:
                self.lead[id(el)] = first

    MARKS = ("data-f", "data-r", "data-hero", "data-item", "data-list", "data-about", "data-slot", "data-need")

    def marked(self, x):
        if not isinstance(x, Tag):
            return False
        if any(x.has_attr(m) for m in self.MARKS):
            return True
        return x.find(lambda e: isinstance(e, Tag) and any(e.has_attr(m) for m in self.MARKS)) is not None

    def block_for(self, node, slack=14, strict=False):
        """The smallest element that is about this text and nothing else."""
        el = node.parent if isinstance(node, NavigableString) else node
        while el.parent is not None and el.parent is not self.root and el.parent.name not in ("section", "header", "footer", "nav", "main", "body", "x-dc"):
            par = el.parent
            if par.has_attr("data-list") or el.has_attr("data-item") or par.has_attr("data-item") and False:
                break
            if el.has_attr("data-item"):
                break
            others = [c for c in par.children if c is not el]
            if any(self.marked(c) for c in others):
                break
            if any(isinstance(c, Tag) and (has_media(c)) for c in others):
                break
            if strict and any(isinstance(c, Tag) and tlen(c) and not SEP.match(c.get_text()) for c in others):
                break
            if tlen(par) - tlen(el) > slack:
                break
            el = par
        return el

    def kill(self, el, why=""):
        if el is None or el.parent is None:
            return
        if el is self.root or el.name in ("header", "footer") or el.has_attr("data-item") or el.has_attr("data-list"):
            return
        self.log.append(f"- {why}: {norm(el.get_text(' '))[:70]}")
        el.decompose()

    # ------------------------------------------------------------ passes
    def namuna(self):
        for t in texts(self.root):
            s = str(t)
            if re.search(r"namuna", s, re.I):
                if re.match(r"\s*Namuna matn", s, re.I) or re.search(r"o'z tarixini|egasi .* yozadi", s, re.I):
                    blk = self.block_for(t)
                    blk.attrs["data-about"] = ""
                    blk.clear()
                    continue
                new = re.sub(r"\s*\([^()]*namuna[^()]*\)", "", s, flags=re.I)
                new = re.sub(r"\s*(barcha )?(raqamlar|narxlar|foizlar)( va [a-z']+)?\s+namuna\b\.?", "", new, flags=re.I)
                new = re.sub(r"\s*[·•|,—–-]?\s*\bnamuna\b( taklif| matn| ma'lumot| rasm| surat| narx| aksiya| ko'rinish| kontent| shart| hisob| palitra)?(?=\s*[.!]?\s*$|\s*[·•|)])", "", new, flags=re.I)
                new = re.sub(r"\(\s*\)", "", new)
                if norm(new) and not SEP.match(new):
                    t.replace_with(new)
                else:
                    blk = self.block_for(t)
                    if blk is self.root or blk.name in ("header", "footer") or blk.has_attr("data-item") or blk.has_attr("data-list"):
                        t.replace_with("")
                    else:
                        self.kill(blk, "namuna")

    def brand_marks(self):
        want = compact(self.brand)
        alts = {want, want.rstrip(".!"), compact(self.brand.replace("&", "va"))}
        # elements that are the logo text
        for el in self.root.find_all(True):
            if el.parent is None or el.name in SKIP:
                continue
            c = compact(el.get_text(""))
            if c in alts and not el.find(["img"]):
                inner = [d for d in el.find_all(True) if compact(d.get_text("")) in alts]
                if inner:
                    continue
                svg = el.find("svg")
                keep = copy.copy(svg) if svg else None
                el.clear()
                if keep:
                    el.append(keep)
                    el.append(" ")
                span = self.soup.new_tag("span")
                span.attrs["data-f"] = "name"
                el.append(span)
        # the name inside longer text
        pat = re.compile(r"(?<![A-Za-z'’ʼ])" + re.escape(self.brand).replace(r"\ ", r"\s*").replace("'", "['’ʼ]") + r"(?![A-Za-z'’ʼ])", re.I)
        for t in texts(self.root):
            if t.parent.has_attr("data-f") or t.find_parent(attrs={"data-f": True}):
                continue
            s = str(t)
            if pat.search(s):
                self.split(t, [("name", pat)])

    def split(self, t, pats):
        s = str(t)
        parts, pos = [], 0
        while True:
            best = None
            for field, pat in pats:
                m = pat.search(s, pos)
                if m and m.group(0).strip() and (best is None or m.start() < best[1].start()):
                    best = (field, m)
            if not best:
                break
            field, m = best
            if m.start() > pos:
                parts.append(s[pos:m.start()])
            span = self.soup.new_tag("span")
            span.attrs["data-f"] = field
            parts.append(span)
            pos = m.end()
        if not parts:
            return []
        if pos < len(s):
            parts.append(s[pos:])
        anchor = t
        spans = []
        for p in parts:
            node = p if isinstance(p, Tag) else NavigableString(p)
            anchor.insert_before(node)
            if isinstance(p, Tag):
                spans.append(p)
        t.extract()
        return spans

    def fields(self):
        for t in texts(self.root):
            if getattr(t, 'parent', None) is None or t.parent.has_attr("data-f"):
                continue
            spans = self.split(t, TOKENS)
            for span in spans:
                blk = self.block_for(span, slack=18, strict=True)
                if blk is not span:
                    blk.attrs["data-need"] = " ".join(sorted(set(blk.get("data-need", "").split()) | {span["data-f"]}))
                else:
                    span.attrs["data-need"] = span["data-f"]

    def slots(self):
        for el in self.root.find_all(attrs={"data-picture-slot": True}):
            del el.attrs["data-picture-slot"]
            if el.find(["svg", "img"]):
                continue
            el.attrs["data-slot"] = ""
            for t in texts(el):
                t.replace_with("")
        for t in texts(self.root):
            if getattr(t, 'parent', None) is None:
                continue
            s = norm(str(t))
            if len(s) < 70 and re.search(r"\bsurat(i|lari)?\b|\brasm(i)?\b|\bfoto\b|\bvideo\b", s, re.I) and len(s.split()) <= 9:
                el = t.parent
                if el.name in ("a", "button", "p", "h2", "h3"):
                    continue
                # the box that draws the slot: grow while the parent holds nothing else
                while el.parent is not None and el.parent is not self.root and tlen(el.parent) == tlen(el) and not el.parent.find("svg") and el.parent.name not in ("section", "article", "label"):
                    if el.parent.has_attr("data-item"):
                        break
                    el = el.parent
                el.attrs["data-slot"] = ""
                t.replace_with("")

    def wrap_flat(self):
        """Cards drawn as a flat run of siblings (picture, name, text, price, picture, ...) get a box each."""
        for par in list(self.root.find_all(True)):
            kids = [c for c in par.children if isinstance(c, Tag)]
            marks = [i for i, c in enumerate(kids) if PRICE.search(c.get_text(" ")) and tlen(c) < 40 and not c.find(["section", "article"])]
            if len(marks) < 2 or len(marks) == len(kids):
                continue
            chunks, start = [], 0
            for i in marks:
                chunks.append(kids[start:i + 1]); start = i + 1
            if any(len(ch) < 2 for ch in chunks) or len({len(ch) for ch in chunks}) > 1:
                continue
            for ch in chunks:
                box = self.soup.new_tag("div")
                box.attrs["style"] = "display:contents"
                ch[0].insert_before(box)
                for c in ch:
                    box.append(c.extract())

    def lists(self):
        self.wrap_flat()
        prices = [t for t in texts(self.root) if PRICE.search(str(t))]
        groups = {}
        for t in prices:
            el = t.parent
            chain = [el] + [p for p in el.parents if isinstance(p, Tag)]
            for a in chain:
                par = a.parent
                if par is None or par is self.root.parent:
                    break
                sibs = [c for c in par.children if isinstance(c, Tag) and c is not a and any(PRICE.search(str(x)) for x in texts(c))]
                same = [c for c in sibs if c.name == a.name]
                def cardish(x):
                    words = [norm(str(y)) for y in texts(x) if not PRICE.search(str(y)) and len(norm(str(y))) >= 3 and not re.search(r"oyiga|\bdan\b", str(y))]
                    return any(w[:1].isupper() or w[:1] == "[" or len(w) >= 12 for w in words) or x.find(["svg", "img"]) is not None
                if same and cardish(a) and sum(1 for c in same if cardish(c)) >= 1:
                    groups.setdefault(id(par), (par, []))
                    if a not in groups[id(par)][1]:
                        groups[id(par)][1].append(a)
                    break
        lists = []
        for par, items in groups.values():
            if par is self.root or par.find_parent("header") or par.name == "header" or par.find("h1"):
                continue
            if any(c.name in ("section", "header", "footer", "nav", "main") for c in items):
                continue
            items = [c for c in par.children if isinstance(c, Tag) and any(PRICE.search(str(x)) for x in texts(c))]
            if len(items) < 2:
                continue
            lists.append((par, items))
        # nested lists: keep the outer one only when items are cards that hold lists
        result = []
        for par, items in lists:
            if any(par in [p for p in other.parents] and other is not par for other, _ in lists if False):
                continue
            result.append((par, items))
        for n, (par, items) in enumerate(result):
            if par.parent is None:
                continue
            first = items[0]
            for extra in items[1:]:
                extra.decompose()
            par.attrs["data-list"] = str(len(items))
            first.attrs["data-item"] = ""
            self.roles(first)
            if not first.find(attrs={"data-r": "name"}) and first.get("data-r") != "name":
                del par.attrs["data-list"]
                self.kill(par, "list without names")
                continue
            # category labels drawn inside the list box (a price table): the first stays as the pattern
            kids = [c for c in par.children if isinstance(c, Tag)]
            at = kids.index(first)
            def label(c):
                return (c is not first and c.name not in ("a", "button", "input", "label", "form") and not has_media(c)
                        and 0 < tlen(c) <= 30 and not c.find(["a", "button"]) and not PRICE.search(c.get_text(" ")))
            heads = [c for k, c in enumerate(kids) if label(c) and (k > at or any(label(x) for x in kids[at + 1:]) and k == at - 1)]
            if len(heads) >= 2:
                heads[0].attrs["data-head"] = ""
                for c in heads[1:]:
                    c.decompose()
            # other children of the list box (sample "see all" tiles) stay
        return len(result)

    def roles(self, item):
        found = set()
        ts = texts(item)
        # price
        for t in ts:
            if getattr(t, 'parent', None) is None:
                continue
            if PRICE.search(str(t)):
                el = t.parent
                if el.name in ("s", "del") or el.find_parent(["s", "del"]):
                    tgt = el if el.name in ("s", "del") else el.find_parent(["s", "del"])
                    if "old" in found:
                        tgt.decompose()
                        continue
                    tgt.attrs["data-r"] = "old"; tgt.clear(); found.add("old")
                elif "price" not in found and not re.search(r"oyiga|dan\s*·|\boy\b", str(t), re.I):
                    blk = el
                    blk.attrs["data-r"] = "price"; blk.clear(); found.add("price")
                else:
                    self.kill(self.block_for(t, 6), "extra price")
        # name
        name_el = None
        for tag in ("h3", "h4", "h2", "h5", "strong", "b"):
            for el in item.find_all(tag):
                if el.get("data-r") or not norm(el.get_text()) or PRICE.search(el.get_text()):
                    continue
                name_el = el
                break
            if name_el:
                break
        if not name_el:
            for t in texts(item):
                s = norm(str(t))
                if len(s) >= 3 and not BADGE.match(s) and not PRICE.search(s) and not t.parent.get("data-r"):
                    name_el = t.parent
                    break
        if name_el is not None:
            name_el.attrs["data-r"] = "name"; name_el.clear(); found.add("name")
        # action
        for el in item.find_all(["a", "button"]):
            if el.get("data-r"):
                continue
            if not norm(el.get_text()) and el.find("svg"):
                el.attrs["data-r"] = "fav"
            elif ACT.search(el.get_text(" ")):
                el.attrs["data-r"] = "act"
        if item.name in ("a", "label", "button") or not item.find(attrs={"data-r": "act"}):
            item.attrs["data-act-item"] = ""
        # slot / art
        slot = item.find(attrs={"data-slot": True})
        if slot is not None:
            slot.attrs["data-r"] = "img"
            del slot.attrs["data-slot"]
        else:
            def inner(v, names=None, rattr=False):
                for a in v.parents:
                    if a is item or a is None:
                        return False
                    if names and a.name in names:
                        return True
                    if rattr and a.get("data-r"):
                        return True
                return False
            arts = [v for v in item.find_all("svg") if not inner(v, ["a", "button"]) and not inner(v, rattr=True)]
            if arts:
                art = arts[0]
                frame = art.parent
                for anc in [art.parent] + list(art.parent.parents):
                    if anc is item or anc is None:
                        break
                    if re.search(r"(^|;)\s*(height|aspect-ratio|min-height)\s*:", anc.get("style", "")):
                        frame = anc
                        break
                if frame is not item and not frame.get("data-r"):
                    frame.attrs["data-r"] = "img"
                    frame.attrs["data-art"] = ""
            img = item.find("img")
            if img is not None:
                img.parent.attrs["data-r"] = "img"
        # sizes chips: 2+ short siblings that look like sizes or volumes
        for el in item.find_all(True):
            kids = [c for c in el.children if isinstance(c, Tag)]
            if len(kids) >= 2 and all(re.match(r"^(\d{2,3}(\.\d)?|XXS|XS|S|M|L|XL|XXL|\d+\s*ml|EU\s*\d+|\d{2}(-\d{2})?)$", norm(c.get_text()), re.I) for c in kids):
                el.attrs["data-r"] = "sizes"
                for c in kids[1:]:
                    c.decompose()
                kids[0].attrs["data-chip"] = ""
                kids[0].clear()
                break
        # remaining text: one description after the name, the rest goes
        seen_name = False
        desc = False
        for t in texts(item):
            if getattr(t, 'parent', None) is None:
                continue
            p = t.parent
            if any(isinstance(a, Tag) and a.get("data-r") in ("name", "price", "old", "sizes", "act") for a in [p] + list(p.parents)):
                continue
            s = norm(str(t))
            if BADGE.match(s) or CLAIM.search(s) or PH.search(s) or re.search(r"\d", s) and not re.search(r"daqiqa", s):
                if re.search(r"\d+\s*(daqiqa|daq|min|soat)\b", s, re.I) and self.niche in SERVICE:
                    blk = self.block_for(t, 4); blk.attrs["data-r"] = "dur"; blk.clear(); continue
                blk = self.block_for(t, 4)
                if blk is item or blk.has_attr("data-item"):
                    t.extract()
                else:
                    self.kill(blk, "item text")
                continue
            if re.search(r"daqiqa", s):
                blk = self.block_for(t, 4); blk.attrs["data-r"] = "dur"; blk.clear(); continue
            if not desc and len(s) > 12:
                blk = self.block_for(t, 4)
                if blk.find(attrs={"data-r": True}):
                    blk = t.parent
                blk.attrs["data-r"] = "desc"; blk.clear(); desc = True
                continue
            if len(s) <= 14:
                blk = self.block_for(t, 4)
                if blk.find(attrs={"data-r": True}) is None and not blk.get("data-r"):
                    self.kill(blk, "item tag")

    def hero(self):
        h1 = self.root.find("h1")
        if not h1:
            return
        h1.attrs["data-hero"] = "title"
        # the lead paragraph: first longer <p> after the h1 in the same block
        box = h1.parent
        lead = None
        for el in h1.find_all_next("p"):
            if box not in el.parents:
                break
            if tlen(el) > 30 and not el.get("data-need") and not el.find(attrs={"data-f": True}):
                lead = el
                break
        if lead is not None:
            lead.attrs["data-hero"] = "text"
        # the hero picture: first slot in the hero section
        sec = h1.find_parent("section") or h1.parent.parent
        slot = sec.find(attrs={"data-slot": True}) if sec else None
        if slot is not None:
            slot.attrs["data-hero"] = "img"
            del slot.attrs["data-slot"]

    def junk(self):
        META = re.compile(r"to'ldiriladi|o'zinikini qo'yadi|ulanadi\b|shu yerda chiqadi|o'rniga .*qo'yiladi|egasi .*(yozadi|qo'yadi|yuklaydi)|haqiqiy fikrlar|barcha nom", re.I)
        for t in texts(self.root):
            if getattr(t, 'parent', None) is None:
                continue
            if META.search(str(t)):
                self.kill(self.block_for(t), "meta note")
        for el in self.root.find_all(attrs={"aria-label": True}):
            if re.search(r"namuna|yulduz", el["aria-label"], re.I):
                del el.attrs["aria-label"]
            else:
                el["aria-label"] = re.sub(r",?\s*\(?\d+\s*(ta)?\)?\s*$", "", el["aria-label"]).strip() or el["aria-label"]
        # rows about the sample business itself (its parking, its holiday hours) and offers it made up
        for t in list(texts(self.root)):
            if getattr(t, 'parent', None) is None:
                continue
            if re.fullmatch(r"(avtoturargoh|parkovka|bayram kunlari|1\+1)", norm(str(t)), re.I):
                blk = self.block_for(t, 40)
                row = blk.parent
                if row is not None and row is not self.root and row.name not in ("section", "header", "footer", "main") and len([c for c in row.children if isinstance(c, Tag)]) <= 3 and tlen(row) - tlen(blk) <= 40:
                    blk = row
                self.kill(blk, "sample row")
        for sec in list(self.root.find_all(["section"])) + [c for c in self.root.children if isinstance(c, Tag) and c.name not in ("header", "footer")]:
            if sec.parent is None:
                continue
            head = sec.find(["h2", "h3"])
            title = norm(head.get_text(" ")) if head else ""
            if any(re.fullmatch(r"[A-Z]{3,}\d{1,4}", norm(str(t))) for t in texts(sec)) and not sec.find("h1"):
                self.kill(sec, "promo code")
                continue
            if sec.find("blockquote") and not sec.find(attrs={"data-list": True}) or re.search(r"fikr|sharh|otziv|natija|oldin|tabassumlar|instagram|reels|video|\bishlar\b|ishlarimiz|portfolio|galereya", title, re.I):
                self.kill(sec, "reviews/gallery")
            elif not sec.find("h1") and re.search(r"ustalar|shifokorlar|jamoa|mutaxassis|stilist|taqqosla|solishtir|telefoningizga mos|byudjet|a'zolik|circle|club", title, re.I):
                self.kill(sec, "team/compare")
            elif self.niche not in SERVICE and not sec.find("h1") and re.search(r"xizmat|servis|ta'mir", title, re.I):
                self.kill(sec, "shop service list")
        hdr = self.root.find("header")
        if hdr:
            for t in texts(hdr):
                if re.match(r"^\d+$", norm(str(t))):
                    self.kill(self.block_for(t, 0), "badge")
        # absolute bars at the bottom of the phone page stay on screen instead
        for c in self.root.find_all(True, recursive=False):
            st = c.get("style", "")
            if "position:absolute" in st.replace(" ", "") and "bottom" in st:
                st = re.sub(r"position\s*:\s*absolute", "position:sticky", st)
                st = re.sub(r"(^|;)\s*(left|right)\s*:[^;]*", r"\1", st)
                c["style"] = st + ";margin:12px;z-index:5"

    def hours_rows(self):
        DAY = re.compile(r"dushanba|seshanba|juma|shanba|yakshanba|du[–-]|sha\b|yak\b|ish kunlari|dam olish|navbatchi", re.I)
        for box in self.root.find_all(True):
            if box.parent is None:
                continue
            rows = [c for c in box.children if isinstance(c, Tag) and DAY.search(c.get_text(" "))]
            if len(rows) < 2 or not any(r.find(attrs={"data-f": "hours"}) for r in rows):
                continue
            first = next(r for r in rows if r.find(attrs={"data-f": "hours"}))
            for r in rows:
                if r is not first:
                    r.decompose()
            for t in texts(first):
                if DAY.search(str(t)):
                    t.replace_with("Ish vaqti")
                    break

    def schedules(self):
        SH = re.compile(r"^\d{1,2}(:\d{2})?\s*[–-]\s*\d{1,2}(:\d{2})?$")
        for el in list(self.root.find_all(True)):
            if el.parent is None:
                continue
            hits = [t for t in texts(el) if SH.match(norm(str(t)))]
            if len(hits) >= 3 and not any(len([t for t in texts(c) if SH.match(norm(str(t)))]) >= 3 for c in el.find_all(True, recursive=False)):
                ranges = [norm(str(t)) for t in texts(el) if SH.match(norm(str(t)))]
                if re.search(r"yosh|chaqaloq|bog'cha|maktab|sinf|o'smir|qadam", el.get_text(" "), re.I) or any(int(x) > 24 for r in ranges for x in re.findall(r"\d+", re.sub(r":\d{2}", "", r))):
                    continue
                self.kill(el, "schedule")

    def timers(self):
        for el in list(self.root.find_all(True)):
            if el.parent is None:
                continue
            nums = [t for t in texts(el) if re.match(r"^\d{2}$", norm(str(t)))]
            words = re.search(r"\b(kun|soat|daqiqa|daq|soniya|sek)\b|tugash|tugaydi|qoldi", el.get_text(" "), re.I)
            vals = [int(norm(str(t))) for t in nums]
            sale = el.find_parent("section") or el.parent
            clock = 3 <= len(vals) <= 4 and all(v <= 59 for v in vals) and any(b != a + 1 for a, b in zip(vals, vals[1:])) and sale is not None and re.search(r"taklif|sale|aksiya|chegirma|drop", sale.get_text(" "), re.I)
            if len(nums) >= 3 and (words or clock) and tlen(el) < 60 and not any(len([t for t in texts(c) if re.match(r"^\d{2}$", norm(str(t)))]) >= 3 for c in el.find_all(True, recursive=False)):
                self.kill(el, "timer")
        # "sold so far" bars: an empty thin track with a filled part
        for el in list(self.root.find_all(True)):
            if el.parent is None or tlen(el) or has_media(el):
                continue
            h = re.search(r"(?:^|;)\s*height\s*:\s*(\d+)px", el.get("style", ""))
            if h and int(h.group(1)) <= 12 and el.find(style=re.compile(r"width\s*:\s*\d+%")):
                el.decompose()
        for t in texts(self.root):
            if getattr(t, 'parent', None) is None:
                continue
            if re.match(r"^(barcha )?kontent\.?$|^narxlar\.$|^barcha raqamlar\.?$|^(bugun(gi)? )?bo'sh( vaqt(lar)?)?:?$", norm(str(t)), re.I):
                self.kill(self.block_for(t, 0), "leftover")

    def cats(self):
        for lst in self.root.find_all(attrs={"data-list": True}):
            sec = lst.find_parent("section") or lst.parent
            for box in sec.find_all(True):
                if box is lst or lst in box.parents or box in lst.parents or box.find_parent("header") or box.find_parent("nav"):
                    continue
                kids = [c for c in box.children if isinstance(c, Tag)]
                if len(kids) < 3 or len(kids) > 9:
                    continue
                if not all(c.name in ("button", "a", "span", "label") and 0 < len(norm(c.get_text())) <= 22 and not re.search(r"\d", c.get_text()) and not c.find(True, recursive=False) for c in kids):
                    continue
                if box.has_attr("data-cats"):
                    continue
                box.attrs["data-cats"] = ""
                kids[0].attrs["data-chip"] = "on"
                if len(kids) > 1:
                    kids[1].attrs["data-chip"] = ""
                for c in kids[2:]:
                    c.decompose()
                break

    def placeholders(self):
        for t in texts(self.root):
            if getattr(t, 'parent', None) is None:
                continue
            if PH.search(str(t)):
                rest = norm(PH.sub("", str(t)))
                self.kill(self.block_for(t, strict=bool(re.fullmatch(r"ta [a-z']+", rest))), "placeholder")

    def claims(self):
        for t in texts(self.root):
            if getattr(t, 'parent', None) is None:
                continue
            p = t.parent
            if p.find_parent(attrs={"data-item": True}) or p.get("data-f") or p.find_parent(attrs={"data-f": True}):
                continue
            s = norm(str(t))
            FACT = re.compile(r"\d[\d,.–-]*\+?\s*(daqiqa|soat|kun|yosh|zona|nuqta|yil|oy|hafta|ta model|ta hid|ta mahsulot|ta bo'sh|mm\b|atm\b|m\b|soniya)|\d{1,2}:\d{2}\s*bo'sh|\d{2}:\d{2}:\d{2}|\d+\s*(mm|m)\s|\b\d+\s*ta\s+va undan", re.I)
            SLOT = re.compile(r"^(dush|sesh|chor|pay|jum|shan|yak)[a-z']*\.?\s+\d{1,2}:\d{2}$|^ochiq\b.*\d{1,2}:\d{2}|^\d{1,2}/10$|\d+\s*km\b|[A-Z]{2}[–-][A-Z]{2}\s+\d{1,2}[–-]\d{1,2}", re.I)
            if SLOT.search(s):
                self.kill(self.block_for(t), "claim")
                continue
            if PRICE.search(s) and re.search(r"\d", s) or CLAIM.search(s) or re.search(r"★|⭐", s) or re.match(r"^\d{1,2}:\d{2}$", s) or FACT.search(s):
                fact_only = FACT.search(s) and not (PRICE.search(s) and re.search(r"\d", s) or CLAIM.search(s))
                self.kill(self.block_for(t, strict=bool(fact_only and len(s) >= 20)), "claim")
            elif re.match(r"^[“\"«].{15,}", s):
                blk = self.block_for(t, 40)
                card = blk.find_parent(["figure", "blockquote", "article", "li"]) or blk
                self.kill(card, "quote")
            elif re.search(r"\d{2,}", s) and not HOURS.search(s) and not re.search(r"^(0?\d|1\d)$", s):
                self.log.append(f"? digits kept: {s[:70]}")

    def cascade(self):
        changed = True
        while changed:
            changed = False
            for el in list(self.root.find_all(True))[::-1]:
                if el.parent is None or el.name in SKIP or el.has_attr("data-f") or el.has_attr("data-r") or el.has_attr("data-about") or el.has_attr("data-slot") or el.has_attr("data-hero") or el.has_attr("data-list") or el.has_attr("data-item") or el.has_attr("data-cats"):
                    continue
                if el.find(attrs={"data-f": True}) or el.find(attrs={"data-r": True}) or el.find(attrs={"data-about": True}) or el.find(attrs={"data-hero": True}):
                    continue
                had = self.orig.get(id(el), 0)
                only_icons = el.find(["img", "input", "textarea", "select", "iframe", "video"]) is None and not el.has_attr("data-slot") and not el.find(attrs={"data-slot": True}) and not el.find(attrs={"data-picture-slot": True})
                if had and tlen(el) == 0 and (not has_media(el) or only_icons and had < 80 and (el.name not in ("a", "button", "label") or not el.find("svg"))):
                    el.decompose(); changed = True
                elif had and SEP.match(el.get_text()) and not has_media(el) and el.name not in ("br", "hr"):
                    el.decompose(); changed = True
        for d in self.root.find_all("details"):
            if d.parent is not None and tlen(d) - tlen(d.find("summary") or d) <= 0:
                d.decompose()
        # sections that lost most of their words
        for sec in self.root.find_all(["section"]) + [c for c in self.root.children if isinstance(c, Tag)]:
            if sec.parent is None or sec.name in ("header", "footer"):
                continue
            had = self.orig.get(id(sec), 0)
            now = tlen(sec)
            if sec.find(attrs={"data-list": True}) or sec.find(attrs={"data-hero": True}):
                continue
            if had > 40 and now < had * 0.35:
                self.kill(sec, f"section {now}/{had}")

    def run(self):
        self.remember()
        self.namuna()
        self.fields()
        self.brand_marks()
        self.slots()
        n = self.lists()
        self.hero()
        self.junk()
        self.placeholders()
        self.claims()
        self.hours_rows()
        self.schedules()
        self.timers()
        self.cats()
        self.cascade()
        self.spaces()
        self.tiles()
        self.grids()
        self.text_ids()
        return n

    def spaces(self):
        """A word followed by a removed piece leaves "word ." behind: close the gap."""
        for t in list(texts(self.root)):
            if getattr(t, 'parent', None) is None:
                continue
            nxt = t.next_sibling
            if isinstance(nxt, NavigableString) and str(t).endswith(" ") and re.match(r"^[.,;:!?]", str(nxt)):
                t.replace_with(str(t).rstrip())
            s = str(t)
            if re.search(r"\s+[.,;:!?](\s|$)", s) and not re.search(r"[·•|]", s):
                t.replace_with(re.sub(r"\s+([.,;:!?])(?=\s|$)", r"\1", s))

    def tiles(self):
        """Rows of look-alike tiles: a tile that lost its words goes, the rest are numbered again."""
        for par in list(self.root.find_all(True)):
            if par.parent is None or par.has_attr("data-list") or par.has_attr("data-item"):
                continue
            kids = [c for c in par.children if isinstance(c, Tag)]
            if len(kids) < 3 or len({(c.name, c.get("style", "")) for c in kids}) != 1:
                continue
            if any(c.find(attrs={m: True for m in self.MARKS}) or any(c.has_attr(m) for m in self.MARKS) for c in kids):
                continue
            for c in kids:
                lead = self.lead.get(id(c))
                now = [norm(str(t)) for t in texts(c)]
                if lead and lead not in now and not any(lead in x or x in lead for x in now if len(x) >= 3):
                    self.log.append(f"- tile: {norm(c.get_text(' '))[:60]}")
                    c.decompose()
        self.renumber()

    def renumber(self):
        for par in list(self.root.find_all(True)):
            if par.parent is None or par.has_attr("data-list"):
                continue
            every = [c for c in par.children if isinstance(c, Tag)]
            for tag in {c.name for c in every}:
                self.renumber_row([c for c in every if c.name == tag])

    def renumber_row(self, kids):
            if len(kids) < 2:
                return
            nums = []
            for c in kids:
                hit = next((t for t in texts(c) if re.fullmatch(r"0?\d", norm(str(t)))), None)
                nums.append(hit)
            if kids and all(nums):
                vals = [int(norm(str(t))) for t in nums]
                start = 0 if vals and min(vals) == 0 else 1
                if vals[0] in (0, 1) and vals == sorted(set(vals)) and vals != list(range(start, start + len(vals))):
                    pad = norm(str(nums[0])).startswith("0")
                    for k, t in enumerate(nums):
                        v = start + k
                        t.replace_with(f"{v:02d}" if pad else str(v))

    def grids(self):
        """A grid row whose small leading column lost its content closes up."""
        for el in self.root.find_all(style=re.compile(r"grid-template-columns")):
            m = re.search(r"grid-template-columns\s*:\s*([^;]+)", el["style"])
            tracks = re.findall(r"(?:minmax|repeat)\([^)]*\)|[^\s]+", m.group(1).strip())
            if any(t.startswith("repeat") for t in tracks):
                continue
            kids = [c for c in el.children if isinstance(c, Tag)]
            changed = False
            while len(tracks) > max(len(kids), 1) and re.fullmatch(r"\d+px", tracks[0]) and int(tracks[0][:-2]) <= 64:
                tracks.pop(0); changed = True
            if changed:
                el["style"] = el["style"][:m.start(1)] + " ".join(tracks) + el["style"][m.end(1):]

    def text_ids(self):
        """Every piece of drawn text gets an id, so the owner can change or hide it in the editor."""
        SKIPS = ("data-f", "data-r", "data-hero", "data-about", "data-item", "data-cats", "data-list", "data-chip")
        cands = []
        for t in texts(self.root):
            if SEP.match(str(t)):
                continue
            el = t.parent
            if el is None or el is self.root:
                continue
            if any(isinstance(a, Tag) and any(a.has_attr(k) for k in SKIPS) for a in [el] + list(el.parents)):
                continue
            if el not in cands:
                cands.append(el)
        keep = [el for el in cands if not any(a in cands for a in el.parents)]
        prefix = "m" if self.phone else "d"
        for i, el in enumerate(keep):
            el.attrs["data-t"] = f"{prefix}{i}"

def scope_css(css, scope):
    out = []
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    def fix(sel):
        sel = sel.strip()
        if not sel:
            return sel
        if re.match(r"^(html|body|:root)$", sel):
            return scope
        sel = re.sub(r"^(html|body)\s+", "", sel)
        return f"{scope} {sel}"
    i = 0
    # handle @media blocks and plain rules
    def walk(text):
        res = []
        pos = 0
        while pos < len(text):
            m = re.search(r"([^{}]+)\{", text[pos:])
            if not m:
                break
            head = m.group(1).strip()
            start = pos + m.end()
            depth, j = 1, start
            while j < len(text) and depth:
                if text[j] == "{": depth += 1
                elif text[j] == "}": depth -= 1
                j += 1
            body = text[start:j - 1]
            if head.startswith("@media") or head.startswith("@supports"):
                res.append(f"{head}{{{walk(body)}}}")
            elif head.startswith("@keyframes") or head.startswith("@font-face") or head.startswith("@import"):
                res.append(f"{head}{{{body}}}")
            else:
                res.append(",".join(fix(s) for s in head.split(",")) + "{" + body + "}")
            pos = j
        return "\n".join(res)
    return walk(css)

def main(src, out):
    os.makedirs(out, exist_ok=True)
    report = []
    for niche in BRANDS:
        for ki, kind in enumerate(KINDS):
            did = f"{niche}-c{ki + 1}"
            data = {"id": did, "fonts": [], "css": "", "bg": "#ffffff"}
            for suffix, key in (("", "d"), ("-telefon", "m")):
                path = os.path.join(src, niche, f"{kind}{suffix}.html")
                html = open(path, encoding="utf-8").read()
                m = re.search(r'"accent":\{[^}]*"default":"(#[0-9A-Fa-f]{3,8})"', html)
                if m:
                    html = html.replace("{{accent}}", m.group(1))
                page = Page(html, niche, ki, key == "m")
                n = page.run()
                bg = re.search(r"body\{[^}]*background:\s*([^;}]+)", page.css)
                if key == "d" and bg:
                    data["bg"] = bg.group(1).strip()
                data["css"] += scope_css(page.css, f".dz-{did}-{key}") + "\n"
                for f in page.fonts:
                    if f not in data["fonts"]:
                        data["fonts"].append(f)
                root = page.root
                html_out = str(root)
                data[key] = html_out
                left = sorted(set(PH.findall(root.get_text(" "))))
                report.append(f"## {did}{key} lists={n} left={left} size={len(html_out)}")
                report.extend(page.log)
            json.dump(data, open(os.path.join(out, f"{did}.json"), "w", encoding="utf-8"), ensure_ascii=False)
    open(os.path.join(out, "..", "convert-report.md") if False else "/home/user/convert-report.md", "w").write("\n".join(report))

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
