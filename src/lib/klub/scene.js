/* eslint-disable */
// @ts-nocheck
// Klub zallari bo'ylab 3D sayr: BeZone Gaming saytining o'z sahnasi. Belgi (logo) va ekrandagi hisob tashqaridan beriladi.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const BG = 0x07060c, FOG = 0.034;
const C = { blue: 0x2f5bff, pink: 0xff2d8a, violet: 0x8a4dff, red: 0xff2440, white: 0xdfe8ff, sky: 0x2ea8ff, orange: 0xff6a14, amber: 0xffa51f, yellow: 0xffc21a };
//            z0    z1    yorugʻlik ranglari
const ROOMS = [[16, -14, C.blue, C.pink], [-14, -28, C.pink, C.violet], [-28, -44, C.sky, C.white], [-44, -58, C.orange, C.amber], [-58, -70, 0x8f9ccf, 0xffd27a], [-70, -89, C.amber, C.sky]];
const KEYS = [
  { p: [0, 2.2, 13.4], l: [0, 1.75, 0], f: 52 },
  { p: [0, 1.62, 5.6], l: [1.5, 1.32, -4], f: 54, s: [-.75, 2.1] },
  { p: [-.5, 1.6, -15.2], l: [.7, 1.45, -24], f: 58, s: [-1.6, 2.6] },
  { p: [.3, 1.75, -29], l: [-.5, 1.5, -38], f: 56, s: [.7, -1.7] },
  { p: [0, 1.55, -45], l: [0, 1.75, -56], f: 58, s: [1.5, -2.1] },
  { p: [.5, 1.7, -60.4], l: [-2.3, 1.55, -69.6], f: 54, s: [-3.4, -2.1] },
  { p: [0, 1.95, -72.6], l: [0, 2.35, -87], f: 52 },
];

/* ---------- ekranlar uchun rasm ---------- */
function paint(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const grad = (g, x0, y0, x1, y1, ...s) => { const a = g.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, c]) => a.addColorStop(o, c)); return a; };
const poly = (g, c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); };
const pitch = score => (g, w, h) => {
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#2fae3a' : '#3cc44a'; g.fillRect(i * w / 12, 0, w / 12 + 1, h); }
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.strokeRect(w * .05, h * .1, w * .9, h * .82);
  g.beginPath(); g.moveTo(w / 2, h * .1); g.lineTo(w / 2, h * .92); g.stroke(); g.beginPath(); g.arc(w / 2, h / 2, h * .16, 0, 7); g.stroke();
  g.strokeRect(w * .05, h * .28, w * .13, h * .44); g.strokeRect(w * .82, h * .28, w * .13, h * .44);
  for (let i = 0; i < 20; i++) { g.fillStyle = i % 2 ? '#fff' : '#e3202b'; const x = w * (.1 + .8 * ((i * .377) % 1)), y = h * (.16 + .7 * ((i * .617) % 1)); g.fillRect(x, y, 4, 8); }
  g.fillStyle = 'rgba(8,10,20,.85)'; g.fillRect(w * .05, 6, w * .2, 14); g.fillStyle = '#fff'; g.font = 'bold 10px sans-serif'; g.fillText(score, w * .06, 17);
};
const SCREENS = score => [
  paint(320, 180, (g, w, h) => { // shooter: choʻl shahri
    g.fillStyle = grad(g, 0, 0, 0, h, [0, '#7fc4f5'], [.45, '#ffe3b0'], [.5, '#d9a662'], [1, '#9c6a35']); g.fillRect(0, 0, w, h);
    poly(g, '#c98f4e', [0, 40], [90, 58], [90, 118], [0, 160]); poly(g, '#a66f38', [0, 80], [40, 84], [40, 138], [0, 156]);
    poly(g, '#e0ad6c', [320, 24], [220, 56], [220, 116], [320, 156]); poly(g, '#5d3f22', [262, 72], [288, 66], [288, 138], [262, 128]);
    poly(g, '#b98246', [120, 66], [190, 66], [190, 108], [120, 108]); poly(g, '#3d2a18', [146, 78], [164, 78], [164, 108], [146, 108]);
    poly(g, '#20242c', [176, 180], [206, 128], [226, 122], [236, 130], [262, 180]); poly(g, '#3a414d', [198, 134], [222, 116], [228, 122], [206, 142]);
    g.strokeStyle = '#4dff7a'; g.lineWidth = 2; g.beginPath(); g.moveTo(160, 80); g.lineTo(160, 86); g.moveTo(160, 94); g.lineTo(160, 100); g.moveTo(150, 90); g.lineTo(156, 90); g.moveTo(164, 90); g.lineTo(170, 90); g.stroke();
    g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(6, 6, 48, 48); g.fillRect(8, 162, 76, 12); g.fillStyle = '#4dff7a'; g.fillRect(10, 164, 56, 8); g.fillRect(26, 26, 5, 5);
  }),
  paint(320, 180, (g, w, h) => { // moba
    g.fillStyle = '#16351f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = i % 3 ? '#1f4c2a' : '#2a6135'; g.beginPath(); g.arc((i * 73) % w, (i * 41) % h, 6 + i % 9, 0, 7); g.fill(); }
    g.strokeStyle = '#8d7a4d'; g.lineWidth = 26; g.beginPath(); g.moveTo(-10, 190); g.lineTo(330, 0); g.stroke(); g.strokeStyle = '#2f8bd8'; g.lineWidth = 20; g.beginPath(); g.moveTo(20, -10); g.quadraticCurveTo(150, 60, 300, 190); g.stroke();
    [['#ff4d3d', 190, 66], ['#ff4d3d', 214, 84], ['#52e06a', 128, 104], ['#52e06a', 110, 88], ['#ffd34d', 146, 112]].forEach(([c, x, y]) => { g.fillStyle = c + '55'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.fillRect(x - 9, y - 16, 18, 3); });
    g.fillStyle = '#0b0f14'; g.fillRect(60, 152, 200, 28); for (let i = 0; i < 6; i++) { g.fillStyle = ['#ff7a2d', '#38b6ff', '#a45cff', '#ffd34d', '#ff3d5e', '#4dff9d'][i]; g.fillRect(110 + i * 24, 157, 18, 18); } g.fillStyle = '#0d2214'; g.fillRect(4, 124, 52, 52);
  }),
  paint(320, 180, (g, w, h) => { // battle royale
    g.fillStyle = grad(g, 0, 0, 0, h, [0, '#3b2a8c'], [.5, '#ff7d6b'], [.62, '#ffd08a'], [.63, '#3b7a4b'], [1, '#1c4a33']); g.fillRect(0, 0, w, h);
    poly(g, '#53408f', [0, 112], [60, 62], [130, 112]); poly(g, '#463580', [90, 114], [180, 48], [270, 114]); poly(g, '#2d5c40', [0, 180], [0, 128], [110, 116], [320, 134], [320, 180]);
    g.fillStyle = 'rgba(150,90,255,.4)'; g.fillRect(240, 0, 80, h); g.fillStyle = '#1a1d28'; g.fillRect(150, 104, 14, 28); g.beginPath(); g.arc(157, 98, 7, 0, 7); g.fill();
    g.fillStyle = '#ff8c2d'; g.fillRect(150, 110, 14, 8); g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.arc(288, 32, 24, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.beginPath(); g.arc(288, 32, 12, 0, 7); g.stroke();
  }),
  paint(320, 180, (g, w, h) => { // tactical
    g.fillStyle = '#10202c'; g.fillRect(0, 0, w, h); poly(g, '#1f4152', [0, 0], [130, 50], [130, 130], [0, 180]); poly(g, '#2b5a6d', [320, 0], [190, 50], [190, 130], [320, 180]); poly(g, '#7fb7c0', [130, 50], [190, 50], [190, 130], [130, 130]);
    poly(g, '#0c1720', [0, 180], [130, 130], [190, 130], [320, 180]); g.fillStyle = '#ff4655'; g.fillRect(150, 82, 10, 24); g.beginPath(); g.arc(155, 78, 5, 0, 7); g.fill();
    poly(g, '#e9eef2', [196, 180], [220, 134], [240, 130], [270, 180]); g.fillStyle = '#ff4655'; g.fillRect(126, 6, 68, 4); g.fillStyle = '#5effd7'; g.fillRect(159, 88, 3, 3); g.fillRect(10, 160, 60, 6);
  }),
  paint(320, 180, pitch(score)),
];
const roadPic = () => paint(1024, 512, (g, w, h) => {
  g.fillStyle = grad(g, 0, 0, 0, h * .56, [0, '#20124d'], [.45, '#a02c7c'], [.8, '#ff6a3a'], [1, '#ffc56b']); g.fillRect(0, 0, w, h * .56);
  g.fillStyle = '#ffe6a6'; g.beginPath(); g.arc(w * .56, h * .5, 58, 0, 7); g.fill();
  poly(g, '#5a2468', [0, 288], [0, 210], [140, 150], [290, 236], [420, 190], [560, 288]); poly(g, '#3f1b56', [430, 288], [640, 214], [790, 150], [930, 226], [1024, 190], [1024, 288]);
  g.fillStyle = grad(g, 0, h * .56, 0, h, [0, '#6b3a3a'], [1, '#1c1220']); g.fillRect(0, h * .56, w, h * .44);
  poly(g, '#2a2434', [500, 287], [536, 287], [980, 512], [90, 512]); for (let i = 0; i < 6; i++) { const y = 296 + i * i * 7.6, s = 1 + i * 1.7; poly(g, '#ffd9a0', [518 - s, y], [518 + s, y], [518 + s * 1.8, y + 5 + i * 5], [518 - s * 1.8, y + 5 + i * 5]); }
  poly(g, '#ff6a14', [404, 440], [432, 392], [592, 392], [622, 440], [634, 482], [392, 482]); poly(g, '#1a1526', [440, 398], [584, 398], [604, 432], [422, 432]); g.fillStyle = '#ff2440'; g.fillRect(400, 446, 60, 12); g.fillRect(566, 446, 60, 12); g.fillStyle = '#120d1a'; g.fillRect(404, 482, 52, 18); g.fillRect(570, 482, 52, 18);
  g.fillStyle = '#fff'; g.font = '900 italic 52px sans-serif'; g.fillText('218', 850, 470); g.font = 'bold 20px sans-serif'; g.fillText('km/h', 944, 470); g.fillText('1 / 8', 50, 60);
});

/* ---------- shakllar ---------- */
const tint = (geo, hex) => { const c = new T.Color(hex), n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); geo.setAttribute('color', new T.BufferAttribute(a, 3)); if (geo.index) geo = geo.toNonIndexed(); geo.deleteAttribute('uv'); return geo; };
const box = (w, h, d, x, y, z, hex, rx = 0, rz = 0) => { const g = new T.BoxGeometry(w, h, d); g.rotateX(rx); g.rotateZ(rz); g.translate(x, y, z); return tint(g, hex); };
const soft = (w, h, d, r, x, y, z, hex, rx = 0) => { const g = new RoundedBoxGeometry(w, h, d, 2, r); g.rotateX(rx); g.translate(x, y, z); return tint(g, hex); };
function chairGeo() {
  const s = new T.Shape();
  s.moveTo(-.2, 0); s.lineTo(.2, 0); s.lineTo(.27, .16); s.lineTo(.23, .42); s.lineTo(.29, .56); s.lineTo(.17, .84); s.lineTo(-.17, .84); s.lineTo(-.29, .56); s.lineTo(-.23, .42); s.lineTo(-.27, .16);
  const back = new T.ExtrudeGeometry(s, { depth: .07, bevelSize: .025, bevelThickness: .03, bevelSegments: 2, steps: 1 });
  back.rotateX(.13); back.translate(0, .55, .2);
  const st = (x, r) => { const g = new T.BoxGeometry(.035, .5, .02); g.rotateZ(r); g.rotateX(.13); g.translate(x, .92, .375); return tint(g, 0xff6a14); };
  const parts = [tint(back, 0x1c1b24), st(-.15, .05), st(.15, -.05), soft(.52, .13, .5, .05, 0, .5, -.02, 0x1c1b24), box(.05, .3, .05, 0, .3, 0, 0x3a3a46), box(.07, .05, .3, -.31, .7, .03, 0x15141b), box(.07, .05, .3, .31, .7, .03, 0x15141b), box(.04, .22, .05, -.31, .6, .06, 0x2a2a34), box(.04, .22, .05, .31, .6, .06, 0x2a2a34)];
  for (let i = 0; i < 5; i++) { const g = new T.BoxGeometry(.05, .04, .32); g.translate(0, .08, .16); g.rotateY(i * Math.PI * .4); parts.push(tint(g, 0x2c2c38)); }
  return mergeGeometries(parts);
}
const deskGeo = () => mergeGeometries([box(1.36, .05, .74, 0, .74, 0, 0x1b1a24), box(1.36, .02, .02, 0, .715, .37, 0x4a4a5c), box(.05, .72, .62, -.64, .36, 0, 0x14131b), box(.66, .4, .03, 0, 1.17, -.09, 0x0c0b11), box(.07, .22, .05, 0, .87, -.12, 0x23222c), box(.24, .02, .18, 0, .775, -.1, 0x23222c), box(.44, .025, .15, -.03, .78, .2, 0x101018), box(.07, .03, .11, .32, .78, .2, 0x101018), box(.2, .44, .44, .56, .99, -.08, 0x111019)]);
const sofaGeo = () => mergeGeometries([soft(2.3, .4, .95, .1, 0, .3, 0, 0x17161d), soft(2.3, .62, .3, .13, 0, .6, .42, 0x201f28, .1), soft(.3, .58, .98, .13, -1.12, .42, .02, 0x201f28), soft(.3, .58, .98, .13, 1.12, .42, .02, 0x201f28), ...[-.75, -.38, 0, .38, .75].map(x => box(.045, .045, .03, x, .64, .6, 0xffc21a))]);

/* ---------- neon ---------- */
const neonMat = () => new T.ShaderMaterial({
  transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { on: { value: 1 }, time: { value: 0 } },
  vertexShader: `attribute vec3 a,b,tint;attribute float wide;uniform float on;varying vec2 q;varying float len,rad,far,lit;varying vec3 col;
  void main(){vec3 d=b-a;len=length(d);d/=len;rad=wide;float s=mix(-rad,len+rad,position.y);vec3 p=a+d*s;
  vec3 wp=(modelMatrix*vec4(p,1.)).xyz,wd=normalize((modelMatrix*vec4(d,0.)).xyz),side=normalize(cross(wd,cameraPosition-wp));
  q=vec2(position.x*rad,s);wp+=side*position.x*rad;vec4 mv=viewMatrix*vec4(wp,1.);far=-mv.z;col=tint;
  float k=on*110.-(16.-a.z)*1.-fract(sin(dot(a,vec3(12.9,78.2,37.7)))*437.)*3.;lit=clamp(k*.5,0.,1.);
  if(lit<1.&&fract(k*2.7)>.55)lit*=.25;gl_Position=projectionMatrix*mv;}`,
  fragmentShader: `varying vec2 q;varying float len,rad,far,lit;varying vec3 col;
  void main(){float d=length(vec2(q.x,max(max(-q.y,q.y-len),0.)));float core=1.-smoothstep(.016,.034,d);float h=clamp(1.-d/rad,0.,1.);
  vec3 c=mix(col,vec3(1.),.72)*core*1.15+col*(h*h*h*h*.42+pow(h,10.)*.55);float f=far*${FOG.toFixed(3)};c*=exp(-f*f*.55)*lit*smoothstep(.2,1.6,far);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`,
});

export function createTour(canvas, { logo, score = '', still = false, onReady } = {}) {
  let gone = false; const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  gl.setClearColor(BG);
  const scene = new T.Scene(); scene.fog = new T.FogExp2(BG, FOG);
  const cam = new T.PerspectiveCamera(52, 1, .1, 70);
  const lit = new T.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .25 });
  const wall = new T.MeshStandardMaterial({ color: 0x15131f, roughness: .82, metalness: .1, side: T.DoubleSide });
  const neon = neonMat(), geo = { chair: chairGeo(), desk: deskGeo(), sofa: sofaGeo() }, quad = new T.PlaneGeometry(.62, .355);
  const pics = SCREENS(score), monMat = pics.map(map => new T.MeshBasicMaterial({ map })), glows = [];
  const M = new T.Matrix4(), Q = new T.Quaternion(), Y = new T.Vector3(0, 1, 0), ONE = new T.Vector3(1, 1, 1);
  const at = (x, y, z, r = 0) => M.compose(new T.Vector3(x, y, z), Q.setFromAxisAngle(Y, r), ONE).clone();

  /** Bitta zal: joylar, neon chiziqlar va boshqa buyumlar roʻyxati. */
  function room(i, build) {
    const [z0, z1, c1, c2] = ROOMS[i], real = new T.Group(), dup = new T.Group();
    const seats = [], lines = [], sofas = [];
    const line = (a, b, c = c1, w = .75) => lines.push({ a, b, c, w });
    const path = (pts, c, w) => pts.slice(1).forEach((p, k) => line(pts[k], p, c, w));
    const add = (m, mirror) => { real.add(m); if (mirror) dup.add(m.clone()); return m; };
    const W = build({ seat: (x, z, r = 0) => seats.push([x, z, r]), sofa: (x, z, r = 0) => sofas.push([x, z, r]), line, path, add, z0, z1, c1, c2 }) || 8;
    const inst = (g, m, mats) => { const o = new T.InstancedMesh(g, m, mats.length); mats.forEach((x, k) => o.setMatrixAt(k, x)); o.computeBoundingSphere(); return o; };
    if (seats.length) {
      add(inst(geo.desk, lit, seats.map(([x, z, r]) => at(x, 0, z, r))));
      add(inst(geo.chair, lit, seats.map(([x, z, r], k) => { const t = .72 + (k * 7 % 5) * .035, a = r + ((k * 13 % 7) - 3) * .06; return at(x + Math.sin(r) * t, 0, z + Math.cos(r) * t, a); })));
      monMat.slice(0, 4).forEach((m, v) => {
        const mine = seats.filter((_, k) => (k * 7 + (k >> 2)) % 4 === v);
        if (mine.length) add(inst(quad, m, mine.map(([x, z, r]) => at(x + Math.sin(r) * -.07, 1.17, z + Math.cos(r) * -.07, r))), true);
      });
      seats.forEach(([x, z, r], k) => { // klaviatura va blok yorugʻi
        const s = Math.sin(r), c = Math.cos(r), P = (lx, y, lz) => [x + lx * c + lz * s, y, z - lx * s + lz * c], col = [c1, c2, C.sky, C.pink, C.orange][k % 5];
        line(P(.56, .84, .15), P(.56, 1.14, .15), col, .24); line(P(-.24, .79, .13), P(.18, .79, .13), col, .2);
      });
    }
    if (sofas.length) add(inst(geo.sofa, lit, sofas.map(([x, z, r]) => at(x, 0, z, r))));
    if (lines.length) {
      const g = new T.InstancedBufferGeometry(); g.instanceCount = lines.length;
      g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
      const col = lines.map(l => new T.Color(l.c)), A = (n, f, k) => g.setAttribute(n, new T.InstancedBufferAttribute(new Float32Array(lines.flatMap(f)), k));
      A('a', l => l.a, 3); A('b', l => l.b, 3); A('tint', (l, k) => [col[k].r, col[k].g, col[k].b], 3); A('wide', l => [l.w], 1);
      const m = new T.Mesh(g, neon); m.frustumCulled = false; add(m); const m2 = m.clone(); m2.renderOrder = -2; dup.add(m2);
    }
    const len = z0 - z1, mid = (z0 + z1) / 2, plane = (w, h, x, y, z, rx, ry) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), wall); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); real.add(m); };
    plane(len, 4.6, -W, 2.3, mid, 0, Math.PI / 2); plane(len, 4.6, W, 2.3, mid, 0, -Math.PI / 2); plane(W * 2, len, 0, 4.6, mid, Math.PI / 2, 0);
    dup.scale.y = -1; const g = new T.Group(); g.add(real, dup); scene.add(g); return g;
  }
  function doorway({ line, add }, z, c, w = 1.75, h = 3) {
    const s = new T.Shape([[-8.2, 0], [8.2, 0], [8.2, 4.6], [-8.2, 4.6]].map(p => new T.Vector2(...p)));
    const d = [[-w, 0], [-w, h - .7], [-w + .7, h], [w - .7, h], [w, h - .7], [w, 0]];
    s.holes.push(new T.Path(d.map(p => new T.Vector2(...p))));
    const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }), wall); m.position.z = z - .15; add(m);
    d.slice(1).forEach((p, i) => line([...d[i], z + .2], [...p, z + .2], c, .9));
  }

  const rooms = [
    room(0, r => { // Middle: uzun qatorlar, shiftda koʻk va pushti zigzag
      for (const z of [8.6, 5.2, 1.8, -1.6, -5, -8.4, -11.4]) for (let i = 0; i < 4; i++) { r.seat(1.75 + i * 1.4, z); r.seat(-1.75 - i * 1.4, z); }
      for (const s of [-1, 1]) for (let k = 0; k < 5; k++) {
        const z = 11 - k * 5, c = (k + (s > 0)) % 2 ? C.pink : C.blue, y = 4.35;
        r.path([[s * 1.3, y, z], [s * 1.3, y, z - 2], [s * 2.7, y, z - 3.3], [s * 2.7, y, z - 4.4]], c, 1.1);
        r.path([[s * 5.6, y, z - 1], [s * 4.4, y, z - 2.2], [s * 4.4, y, z - 3.8], [s * 6, y, z - 5.2]], c === C.pink ? C.blue : C.pink, 1.1);
        r.path([[s * 7.6, 1.3, z], [s * 7.6, 2.2, z - 1], [s * 7.6, 2.2, z - 2.6], [s * 7.6, 3.2, z - 3.8]], k % 2 ? C.sky : C.violet, .7);
      }
      for (const x of [-7.1, 7.1]) for (const z of [10, 3.4, -3.2, -9.8]) { const m = new T.Mesh(new T.BoxGeometry(.7, 4.6, .7), new T.MeshBasicMaterial({ color: 0x8a1236 })); m.position.set(x, 2.3, z); r.add(m, true); r.line([x - Math.sign(x) * .37, .1, z + .37], [x - Math.sign(x) * .37, 4.5, z + .37], C.red, 1.3); }
      doorway(r, -14, C.pink);
    }),
    room(1, r => { // VIP: devor boʻylab joylar, olti burchak chiroqlar
      for (let i = 0; i < 7; i++) { const z = -16.4 - i * 1.62; r.seat(-4.4, z, Math.PI / 2); r.seat(4.4, z, -Math.PI / 2); }
      for (const z of [-18, -21.5, -25]) for (const R of [1.5, .85]) r.path(Array.from({ length: 7 }, (_, k) => [Math.cos(k * Math.PI / 3) * R * 1.15, 4.3, z + Math.sin(k * Math.PI / 3) * R]), R > 1 ? C.pink : C.violet, 1);
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -15.5 - i * 2; r.line([s * 4.85, 1.75, z], [s * 4.85, 3.6, z - 1], i % 2 ? C.violet : C.pink, .9); r.line([s * 4.85, .06, z], [s * 4.85, .06, z - 2], C.violet, .7); }
      doorway(r, -28, C.sky); return 5.2;
    }),
    room(2, r => { // Top: oq kesishgan chiziqlar
      for (const z of [-32.6, -35.6, -38.6, -41.4]) for (let i = 0; i < 3; i++) { r.seat(1.9 + i * 1.42, z); r.seat(-1.9 - i * 1.42, z); }
      [[-6, -30, -1, -34], [1, -29.5, 6, -33], [-5, -36, 2, -33.4], [5.5, -35, .8, -39.5], [-6.4, -38, -1.4, -42.6], [6, -43, 2.2, -38.6], [-1, -40, 3.4, -42.8]].forEach(([a, b, c, d], i) => r.line([a, 4.3, b], [c, 4.3, d], i % 3 ? C.white : C.sky, 1));
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -29.5 - i * 2.9; r.line([s * 6.6, .5, z], [s * 6.6, 3.7, z - 1.6], i % 2 ? C.sky : C.blue, 1.1); r.line([s * 6.6, .5, z - .5], [s * 6.6, 3.7, z - 2.1], C.white, .5); }
      r.line([-1.1, .02, -29], [-1.1, .02, -43.6], C.sky, .7); r.line([1.1, .02, -29], [1.1, .02, -43.6], C.sky, .7);
      doorway(r, -44, C.orange); return 7;
    }),
    room(3, r => { // Pro: toʻq sariq arkalar
      for (let i = 0; i < 7; i++) { const z = -46.4 - i * 1.62; r.seat(-3.7, z, Math.PI / 2); r.seat(3.7, z, -Math.PI / 2); }
      for (let i = 0; i < 6; i++) { const z = -45.6 - i * 2.3; r.path([[-4.9, .05, z], [-4.9, 2.5, z], [-2.5, 4.35, z], [2.5, 4.35, z], [4.9, 2.5, z], [4.9, .05, z]], i % 2 ? C.amber : C.orange, 1.25); }
      doorway(r, -58, C.yellow); return 5.1;
    }),
    room(4, r => { // PS5: qora devor, sariq yoʻllar, charm divan
      doorway(r, -70, C.amber, 1.4, 2.8);
      const st = new T.MeshStandardMaterial({ color: 0xf2a900, roughness: .6, emissive: 0x7a4b00, emissiveIntensity: .55 });
      for (const x of [2.1, 3, 5.7, 6.6]) for (const s of [-1, 1]) { const m = new T.Mesh(new T.BoxGeometry(.24, 4.6, .08), st); m.position.set(s * x, 2.3, -69.78); r.add(m); }
      for (const z of [-60, -62, -64, -66, -68]) for (const s of [-1, 1]) { const m = new T.Mesh(new T.BoxGeometry(.08, 4.6, .24), st); m.position.set(s * 7.1, 2.3, z); r.add(m); }
      for (const s of [-1, 1]) {
        const f = new T.Mesh(new T.BoxGeometry(2.36, 1.38, .08), new T.MeshBasicMaterial({ color: 0x050507 })); f.position.set(s * 4.35, 1.85, -69.72); r.add(f);
        const m = new T.Mesh(new T.PlaneGeometry(2.24, 1.26), monMat[4]); m.position.set(s * 4.35, 1.85, -69.66); r.add(m, true);
        r.line([s * 4.35 - 1.1, .98, -69.7], [s * 4.35 + 1.1, .98, -69.7], C.sky, .8); r.sofa(s * 4.35, -66.2);
        r.line([s * 1.9, 4.35, -59], [s * 1.9, 4.35, -69], C.yellow, 1.1);
      }
      return 7.2;
    }),
    room(5, r => { // Kinozal
      const m = new T.Mesh(new T.PlaneGeometry(8.6, 4.1), new T.MeshBasicMaterial({ map: roadPic() })); m.position.set(0, 2.42, -87); r.add(m, true); glows.push(m);
      for (const z of [-77.4, -80.6]) for (const x of [-3.9, -1.32, 1.32, 3.9]) r.sofa(x, z);
      for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) r.line([s * 5.9, 1, -73 - i * 3], [s * 5.9, 3.4, -73 - i * 3], C.amber, 1.5); r.line([s * 2.66, .03, -72], [s * 2.66, .03, -84], C.amber, .5); }
      const e = new T.Mesh(new T.PlaneGeometry(12, 4.6), wall); e.position.set(0, 2.3, -87.1); r.add(e); return 6;
    }),
  ];
  const floor = new T.Mesh(new T.PlaneGeometry(17, 110), new T.MeshBasicMaterial({ color: 0x07060d, transparent: true, opacity: .8 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -36); floor.renderOrder = -1; scene.add(floor);
  const sign = t => {
    if (gone) return t.dispose();
    t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(t.image.width / t.image.height * 1.78 > 4.4 ? 4.4 : t.image.width / t.image.height * 1.78, t.image.width / t.image.height * 1.78 > 4.4 ? 4.4 * t.image.height / t.image.width : 1.78), new T.MeshBasicMaterial({ map: t, transparent: true, fog: false }));
    m.position.set(0, 3.4, 3.2); rooms[0].add(m); if (still) draw();
  };
  if (typeof logo === 'string') new T.TextureLoader().load(logo, sign); else if (logo) sign(new T.CanvasTexture(logo));

  // uchqunlar
  const N = 90, sp = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) sp[i] = Math.random();
  const spark = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(sp, 3)), new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { time: { value: 0 }, z: { value: 0 }, dpr: { value: 1 } },
    vertexShader: `uniform float time,z,dpr;varying float k;void main(){vec3 p=position;float t=fract(p.y+time*(.03+p.x*.05));vec3 w=vec3((p.x-.5)*9.+sin(time*.6+p.z*40.)*.3,t*4.,z-1.5-p.z*12.);k=sin(t*3.14)*(.5+.5*sin(time*3.+p.z*90.));vec4 mv=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mv;gl_PointSize=dpr*16./-mv.z;}`,
    fragmentShader: `varying float k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.5,.12)*smoothstep(.5,0.,d)*k,1.);}`,
  })); spark.frustumCulled = false; scene.add(spark);

  const hemi = new T.HemisphereLight(0x8a86ff, 0x1a0d14, .9); scene.add(hemi);
  const lamps = [[-3.4, 3.5, -2.5], [3.4, 3.5, -4.5], [0, 3.2, -9], [0, 2.6, 1.5]].map(o => { const l = new T.PointLight(0xffffff, 1, 17, 1.6); l.userData.o = o; scene.add(l); return l; });
  const colA = ROOMS.map(r => new T.Color(r[2])), colB = ROOMS.map(r => new T.Color(r[3])), tmp = new T.Color();
  function colorAt(set, z, out) {
    let i = ROOMS.findIndex(r => z > r[1]); if (i < 0) i = ROOMS.length - 1; out.copy(set[i]);
    const next = set[i + 1], d = z - ROOMS[i][1]; if (next && d < 3) out.lerp(tmp.copy(next), (1 - d / 3) * .5); return out;
  }

  let w = 1, h = 1, goal = 0, cur = 0, px = 0, py = 0, mx = 0, my = 0, run = false, raf = 0, last = 0, on = still ? 1 : 0, dpr = 1, slow = 0, frames = 0;
  const eye = new T.Vector3(), look = new T.Vector3(), ease = x => x * x * (3 - 2 * x), mix = (a, b, k) => a + (b - a) * k;
  function place(t) {
    t = Math.max(0, Math.min(KEYS.length - 1, t));
    const i = Math.min(KEYS.length - 2, Math.floor(t)), k = ease(Math.min(1, t - i)), A = KEYS[i], B = KEYS[i + 1], tall = Math.min(1, Math.max(0, (1.25 - w / h) / .7));
    eye.set(...A.p.map((v, n) => mix(v, B.p[n], k))); look.set(...A.l.map((v, n) => mix(v, B.l[n], k)));
    const S = n => mix(A.s?.[n] || 0, B.s?.[n] || 0, k) * tall, door = Math.min(...ROOMS.map(q => Math.abs(eye.z - q[1]))); eye.x += S(0) * Math.min(1, door / 1.2); look.x += S(1);
    eye.x += px * .35; eye.y += -py * .14; cam.position.copy(eye); cam.lookAt(look); cam.fov = mix(A.f, B.f, k) + tall * 13;
    // matn turgan tomondan sahnani siljitish
    const side = 1 - tall; cam.aspect = w / h; cam.setViewOffset(w, h, -w * .15 * side * Math.min(1, .35 + t * .65), h * mix(.17, .2, Math.min(1, t)) * tall, w, h);
    const z = eye.z, now = Math.max(0, ROOMS.findIndex(r => z > r[1])); rooms.forEach((g, n) => { g.visible = n >= now - (z > ROOMS[n][1] - .5 ? 1 : 0) && n <= now + (n === now + 1 && z - ROOMS[now][1] > 24 ? 0 : 1); });
    lamps.forEach((l, n) => { const o = l.userData.o; l.position.set(o[0], o[1], z + o[2]); colorAt(n % 2 ? colB : colA, z + o[2], l.color); l.intensity = [26, 26, 22, 9][n] * on; });
    colorAt(colA, z - 3, hemi.color); hemi.intensity = .75 * on; spark.material.uniforms.z.value = z;
  }
  function draw() { place(cur); neon.uniforms.on.value = on; monMat.forEach(m => m.color.setScalar(on * 1.15)); gl.render(scene, cam); }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
    on = Math.min(1, on + dt / 1.7); cur += (goal - cur) * (1 - Math.exp(-dt * 6)); px += (mx - px) * dt * 3; py += (my - py) * dt * 3;
    spark.material.uniforms.time.value = now / 1000; draw();
    // sekin qurilmada aniqlikni kamaytirish
    if (++frames > 40) { slow = slow * .92 + dt * .08; if (slow > .026 && dpr > .8) { dpr = Math.max(.8, dpr * .82); size(); slow = .016; frames = 0; } }
  }
  function size() { gl.setPixelRatio(dpr); spark.material.uniforms.dpr.value = dpr; gl.setSize(w, h, false); }
  const api = {
    dispose() { gone = true; api.stop(); scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); gl.dispose(); gl.forceContextLoss(); },
    resize(nw, nh) { if (nw === w && nh === h) return; w = nw; h = nh; dpr = dpr === 1 || !frames ? Math.min(devicePixelRatio || 1, 1.75) : dpr; size(); if (!run) draw(); },
    go(t) { goal = Math.max(0, Math.min(KEYS.length - 1, t)); if (still || !run) { cur = goal; draw(); } },
    jump(t) { goal = cur = t; on = 1; draw(); },
    point(x, y) { mx = x; my = y; },
    start() { if (run || still) return; run = true; last = performance.now(); raf = requestAnimationFrame(tick); },
    stop() { run = false; cancelAnimationFrame(raf); },
    get state() { return { cur, dpr, slow, info: gl.info.render }; },
  };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); api.stop(); canvas.hidden = true; });
  requestAnimationFrame(() => onReady?.(api));
  return api;
}
