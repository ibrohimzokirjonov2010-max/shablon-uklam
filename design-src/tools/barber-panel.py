"""Makes public/design/barber-panel.css: the salon's panel in navy, for a men's barber.

The panel's own Tailwind classes are read from the built stylesheet, and every rule with a pink in it is written
once more under `.barber-ui` with the pink turned to navy. The salon itself is not touched.
Run after `next build`:  python3 design-src/tools/barber-panel.py .next
"""
import glob, math, re, sys

ROOT = __file__.rsplit("/design-src/", 1)[0]
css = "".join(open(one).read() for one in glob.glob(sys.argv[1] + "/static/chunks/*.css") + glob.glob(sys.argv[1] + "/static/css/*.css"))
used = "".join(open(one).read() for one in glob.glob(ROOT + "/src/components/salon-*.tsx") + [ROOT + "/src/components/day-sheet.tsx"])

def lin(v): v /= 255; return v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
def out(v): v = min(1, max(0, v)); return round(255 * (v * 12.92 if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055))
def lch(r, g, b):
    r, g, b = lin(r), lin(g), lin(b)
    l, m, s = (.4122214708*r+.5363325363*g+.0514459929*b)**(1/3), (.2119034982*r+.6806995451*g+.1073969566*b)**(1/3), (.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    L, A, B = .2104542553*l+.793617785*m-.0040720468*s, 1.9779984951*l-2.428592205*m+.4505937099*s, .0259040371*l+.7827717662*m-.808675766*s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360
def rgb(L, C, H):
    A, B = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l, m, s = (L+.3963377774*A+.2158037573*B)**3, (L-.1055613458*A-.0638541728*B)**3, (L-.0894841775*A-1.291485548*B)**3
    return [out(v) for v in (4.0767416621*l-3.3077115913*m+.2309699292*s, -1.2684380046*l+2.6097574011*m-.3413193965*s, -.0041960863*l-.7034186147*m+1.707614701*s)]
def navy(r, g, b):
    L, C, H = lch(r, g, b)
    if C < .004 or not 300 < H < 362: return None
    strong = min(1, max(0, C - .05) / .1)
    return rgb(L * (1 - .3 * strong), C * (.8 if strong < .5 else .72), 268)
def turn(text):
    def hexa(m):
        h = m[1]
        if len(h) in (3, 4): h = "".join(one * 2 for one in h)
        new = navy(*[int(h[i:i+2], 16) for i in (0, 2, 4)])
        return m[0] if not new else "#" + "".join("%02x" % v for v in new) + h[6:]
    def func(m):
        new = navy(int(m[1]), int(m[2]), int(m[3]))
        return m[0] if not new else "rgb(%d %d %d / %s)" % (*new, m[4])
    text = re.sub(r"#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b", hexa, text)
    return re.sub(r"rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)[ ,/]+([\d.]+%?)\)", func, text)

def blocks(s):
    i = 0
    while i < len(s):
        j = s.find("{", i); k = s.find(";", i)
        if j < 0: return
        if 0 <= k < j: i = k + 1; continue
        n, e = 1, j + 1
        while n: n += (s[e] == "{") - (s[e] == "}"); e += 1
        yield s[i:j].strip(), s[j+1:e-1]
        i = e
def walk(s, wrap=()):
    for sel, body in blocks(s):
        if sel.startswith("@layer"): yield from walk(body, wrap)
        elif sel.startswith(("@media", "@container", "@supports")): yield from walk(body, wrap + (sel,))
        elif sel.startswith("@"): continue
        else: yield wrap, sel, body

lines = []
for wrap, sel, body in walk(css):
    names = [re.sub(r"\\(.)", r"\1", one) for one in re.findall(r"\.((?:\\.|[\w-])+)", sel)]
    if not names or names[0] not in used or "#" not in body and "rgb" not in body: continue
    if turn(body) == body: continue
    flat, deep = "", ""
    for part in re.findall(r"[^{};]+\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}|[^;{}]+", body):
        if turn(part) == part: continue
        if "{" in part: deep += turn(part)
        else: flat += turn(part).strip() + ";"
    rule = ".barber-ui " + ",.barber-ui ".join(sel.split(",")) if sel.count(",") == 0 else ".barber-ui :is(%s)" % sel
    rule += "{" + flat + deep + "}"
    for one in reversed(wrap): rule = one + "{" + rule + "}"
    lines.append(rule)
lines = list(dict.fromkeys(lines))
# What is not a class of the panel's own: the page behind it, the calendar's tone and a guest's round letter.
own = """.barber-ui.barber-ui{background:#f6f8fc;--color-primary:#1d357e;--main:linear-gradient(90deg,#1f3a93,#162468)}
.barber-ui [style*="--ds:"]{--ds:#1d357e!important;--ds-soft:#e8edf8!important;--ds-line:#dce3f2!important}
.barber-ui [style*="--cn:"]{--cn:#1d357e!important}
.barber-ui .bg-\\[\\#ffe1f6\\]{background-color:#dfe7fb}.barber-ui .text-\\[\\#b9158a\\]{color:#1d357e}
.barber-ui [data-publish]{background:linear-gradient(90deg,#1f3a93,#162468)}"""
open(ROOT + "/public/design/barber-panel.css", "w").write("\n".join(lines) + "\n" + own + "\n")
print(len(lines), "rules", sum(map(len, lines)), "bytes")
