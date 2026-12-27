/* eslint-disable */
// @ts-nocheck
// Suyuq shisha chetlarida nurning sinishi. Safari va Firefox backdrop-filter ichida SVG filtrni
// koʻrsatmaydi (CSS.supports esa "ha" deydi), shuning uchun faqat Chromium'da yoqiladi.
const NS = 'http://www.w3.org/2000/svg';
let count = 0;

function lensMap(w, h, r, bezel) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const px = x + .5 - w / 2, py = y + .5 - h / 2;
    const qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
    const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy);
    const inside = r - len - Math.min(Math.max(qx, qy), 0);
    const t = Math.min(Math.max(inside / bezel, 0), 1), k = (1 - Math.sqrt(1 - (1 - t) ** 2)) * .5;
    let nx = 0, ny = 0;
    if (len > 0) { nx = ox / len * Math.sign(px); ny = oy / len * Math.sign(py); }
    else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py);
    const i = (y * w + x) * 4;
    d[i] = 128 - nx * k * 255; d[i + 1] = 128 - ny * k * 255; d[i + 2] = 128; d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  return c.toDataURL();
}

/** Returns what switches it off again. */
export function lenses(root) {
  const chromium = navigator.userAgentData?.brands.some(b => b.brand === 'Chromium');
  if (!chromium || matchMedia('(prefers-reduced-transparency: reduce)').matches) return () => {};
  const svg = root.appendChild(document.createElementNS(NS, 'svg'));
  svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
  const ro = new ResizeObserver(es => es.forEach(e => {
    const el = e.target, w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h || el.lens === `${w}x${h}`) return;
    el.lens = `${w}x${h}`;
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2), bezel = Math.min(22, h / 2.4), id = `um-lens${++count}`;
    const f = document.createElementNS(NS, 'filter');
    f.id = id;
    for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' })) f.setAttribute(k, v);
    f.innerHTML = `<feGaussianBlur in="SourceGraphic" stdDeviation="${el.dataset.lens || 7}" result="s"/><feImage href="${lensMap(w, h, r, bezel)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="s" in2="m" scale="${bezel * 4.5}" xChannelSelector="R" yChannelSelector="G"/>`;
    svg.append(f); el.lensFilter?.remove(); el.lensFilter = f;
    el.style.backdropFilter = `url(#${id}) saturate(1.7)`;
  }));
  root.querySelectorAll('[data-lens]').forEach(el => ro.observe(el));
  return () => { ro.disconnect(); svg.remove(); };
}
