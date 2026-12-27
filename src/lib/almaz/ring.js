/* eslint-disable */
// @ts-nocheck
/* Yozuvli uzukning jonli 3D ko'rinishi (three.js), Almaz Silver saytidan */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, MeshStandardMaterial, MeshBasicMaterial, BufferGeometry, BufferAttribute,
  CanvasTexture, PMREMGenerator, PlaneGeometry, SphereGeometry, BackSide, Color, Group, SRGBColorSpace, NoColorSpace, ACESFilmicToneMapping, LinearMipmapLinearFilter
} from 'three';

const RI = 0.86, QALIN = 0.17, R = RI + QALIN, PX = 4096 / (2 * Math.PI * R);   // sm va piksel/sm

/* studiya: aylana rasmga chizilgan yumshoq chiroqlar. Kumush aynan shularni aks ettiradi */
function studiya(rang) {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const f = g.createLinearGradient(0, 0, 0, H);
  f.addColorStop(0, '#969393'); f.addColorStop(.30, '#5b5859'); f.addColorStop(.46, '#241d1f'); f.addColorStop(.56, rang('#330a15')); f.addColorStop(1, rang('#54091d'));
  g.fillStyle = f; g.fillRect(0, 0, W, H);
  // yumshoq qirrali panel: soyasi chiziladi, o'zi kadrdan tashqarida (Safari'da ham ishlaydi)
  const panel = (gr, bal, en, bo, kuch, yum) => { const x = ((gr / 360 + 1) % 1) * W, y = (.5 - bal / 180) * H, w = en / 360 * W, h = bo / 180 * H;
    g.save(); g.globalAlpha = kuch; g.shadowColor = '#fff'; g.shadowBlur = yum; g.shadowOffsetX = 4000; g.fillStyle = '#fff'; for (const d of [-W, 0, W]) g.fillRect(x - w / 2 - 4000 + d, y - h / 2, w, h); g.restore(); };
  const old = 90;                                        // kamera tomoni (+Z)
  panel(old - 34, 34, 46, 40, 1, 26); panel(old + 40, 26, 14, 62, 1, 12); panel(old + 6, 52, 30, 16, .8, 24);
  panel(old - 92, 18, 12, 70, .95, 14); panel(old + 108, 22, 18, 60, .8, 20); panel(old + 180, 30, 60, 24, .85, 26); panel(old, -12, 60, 7, .30, 16);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  const s = new Scene(), shar = new Mesh(new SphereGeometry(20, 48, 24), new MeshBasicMaterial({ map: t, side: BackSide, toneMapped: false, color: new Color(3.6, 3.6, 3.6) })); s.add(shar);
  return s;
}

/* uzuk halqasi: o'qi Y, yozuv o'rtasi +Z ga qaragan */
function halqa(eni) {
  const n = 256, m = 56, k = 5.2, pos = [], uv = [], idx = [];
  const ishora = (v, p) => Math.sign(v) * Math.abs(v) ** p;
  for (let i = 0; i <= n; i++) {
    const a = (i / n - .5) * Math.PI * 2;
    for (let j = 0; j <= m; j++) {
      const q = (j / m) * Math.PI * 2 - Math.PI;          // chok ichki tomonda
      const y = eni / 2 * ishora(Math.sin(q), 2 / k), r = RI + QALIN / 2 + QALIN / 2 * ishora(Math.cos(q), 2 / k);
      pos.push(r * Math.sin(a), y, r * Math.cos(a));
      const tashqi = Math.cos(q) > .02;
      uv.push(i / n, tashqi ? .5 + y / eni : (Math.sin(q) > 0 ? 1 : 0));
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;                                               // chok ichki yuzada, ko'rinmaydi
}

const SHRIFT = {
  klassik: { oila: 'AlTenor', bo: .60 },
  yozma: { oila: 'AlVibes', bo: .78 },
  qol: { oila: 'AlMarck', bo: .72 }
};

export function boshla(canvas, rangi = c => c) {
  const rend = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  rend.setPixelRatio(Math.min(devicePixelRatio || 1, 2.5)); rend.toneMapping = ACESFilmicToneMapping; rend.toneMappingExposure = 1.05; rend.outputColorSpace = SRGBColorSpace;
  const pm = new PMREMGenerator(rend), sahna = new Scene(); sahna.environment = pm.fromScene(studiya(rangi), .006).texture; pm.dispose();
  const kam = new PerspectiveCamera(24, 1, .1, 50);

  const rang = document.createElement('canvas'), chuq = document.createElement('canvas');
  const tex = c => { const t = new CanvasTexture(c); t.anisotropy = Math.min(8, rend.capabilities.getMaxAnisotropy()); t.minFilter = LinearMipmapLinearFilter; return t; };
  const mat = new MeshStandardMaterial({ color: '#f7f4f3', metalness: 1, roughness: .10, envMapIntensity: 1 });
  const uzuk = new Mesh(new BufferGeometry(), mat), guruh = new Group(); guruh.add(uzuk); guruh.rotation.x = -.26; sahna.add(guruh);

  // polga tushgan yumshoq soya
  const soyaRang = rangi('#120004'), sc = document.createElement('canvas'); sc.width = sc.height = 128; const sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 6, 64, 64, 64);
  gr.addColorStop(0, soyaRang + 'c7'); gr.addColorStop(.55, soyaRang + '57'); gr.addColorStop(1, soyaRang + '00'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const soya = new Mesh(new PlaneGeometry(3.3, 1.7), new MeshBasicMaterial({ map: new CanvasTexture(sc), transparent: true, depthWrite: false })); soya.rotation.x = -Math.PI / 2; soya.position.y = -.60; sahna.add(soya);

  let holat = { matn: '', shrift: 'yozma', eni: .5 }, eniHozir = 0, navbat = 0;

  function chiz(ctx, W, H, siyoh) {
    const f = SHRIFT[holat.shrift] || SHRIFT.yozma; let px = H * f.bo;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = siyoh;
    ctx.font = `${px}px ${f.oila}, AlInter, sans-serif`;
    let o = ctx.measureText(holat.matn); const eng = W * .285, bal = () => o.actualBoundingBoxAscent + o.actualBoundingBoxDescent;
    const kich = Math.min(1, eng / Math.max(1, o.width), H * .76 / Math.max(1, bal())); px *= kich; ctx.font = `${px}px ${f.oila}, AlInter, sans-serif`; o = ctx.measureText(holat.matn);
    ctx.fillText(holat.matn, W / 2, H / 2 + (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2);
  }

  function yoz() {
    if (eniHozir !== holat.eni) { uzuk.geometry.dispose(); uzuk.geometry = halqa(holat.eni); eniHozir = holat.eni; }
    const W = 4096, H = Math.round(PX * holat.eni);
    for (const c of [rang, chuq]) { c.width = W; c.height = H; }
    const a = rang.getContext('2d'); a.fillStyle = '#fff'; a.fillRect(0, 0, W, H); chiz(a, W, H, '#4b3b40');
    const b = chuq.getContext('2d'); b.fillStyle = '#fff'; b.fillRect(0, 0, W, H); b.shadowColor = '#000'; b.shadowBlur = 5; chiz(b, W, H, '#000');
    mat.map?.dispose(); mat.bumpMap?.dispose();
    mat.map = tex(rang); mat.map.colorSpace = SRGBColorSpace; mat.bumpMap = tex(chuq); mat.bumpMap.colorSpace = NoColorSpace; mat.bumpScale = .55; mat.needsUpdate = true;
    uygot();
  }

  /* --- harakat --- */
  const sokin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const QIYA = -.26;
  let yaw = -.9, tez = 0, egil = QIYA, nish = QIYA, ushla = false, oxX = 0, oxY = 0, oxT = 0, tegdi = -1e9, kadr = 0, faol = true, t0 = performance.now();
  if (sokin) yaw = 0;
  function qadam(t) {
    kadr = 0; if (!faol) return;
    const dt = Math.min(.05, (t - oxT) / 1000 || .016); oxT = t;
    if (!ushla) {
      yaw += tez * dt; tez *= Math.exp(-2.2 * dt);
      if (t - tegdi > 1400) {                               // yozuv yana old tomonga qaytadi
        const tebran = sokin ? 0 : Math.sin((t - t0) / 1900) * .30, y = Math.atan2(Math.sin(yaw), Math.cos(yaw));
        yaw = y + (tebran - y) * (1 - Math.exp(-2.4 * dt)); nish = QIYA;
      }
    }
    egil += (nish - egil) * (1 - Math.exp(-9 * dt)); uzuk.rotation.y = yaw; guruh.rotation.x = egil;
    rend.render(sahna, kam);
    if (!sokin || ushla || Math.abs(tez) > .01 || t - tegdi < 4000) uygot();
  }
  const uygot = () => { if (!kadr && faol) kadr = requestAnimationFrame(qadam); };
  canvas.addEventListener('pointerdown', e => { ushla = true; oxX = e.clientX; oxY = e.clientY; tez = 0; canvas.setPointerCapture(e.pointerId); uygot(); });
  canvas.addEventListener('pointermove', e => {
    if (!ushla) return; const dx = (e.clientX - oxX) / canvas.clientWidth * 4.2; yaw += dx; tez = tez * .6 + dx / .016 * .4;
    nish = Math.max(-.6, Math.min(.7, nish + (e.clientY - oxY) / canvas.clientHeight * 1.2)); oxX = e.clientX; oxY = e.clientY; uygot();
  });
  const qoy = () => { ushla = false; tez = Math.max(-9, Math.min(9, tez)); tegdi = performance.now(); uygot(); };
  canvas.addEventListener('pointerup', qoy); canvas.addEventListener('pointercancel', qoy);
  canvas.tabIndex = 0;
  canvas.addEventListener('keydown', e => { const k = { ArrowLeft: -.25, ArrowRight: .25 }[e.key]; if (k) { e.preventDefault(); yaw += k; tegdi = performance.now() + 1500; uygot(); } });

  function olcha() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    rend.setSize(w, h, false); kam.aspect = w / h;
    const masofa = Math.max(1.55 / Math.tan(12 * Math.PI / 180) / 1.55, 1.38 / Math.tan(12 * Math.PI / 180) / kam.aspect);
    kam.position.set(0, masofa * .13, masofa); kam.lookAt(0, -.06, 0); kam.updateProjectionMatrix(); uygot();
  }
  const kuz = new ResizeObserver(olcha); kuz.observe(canvas);

  return {
    yangila(h) { Object.assign(holat, h); clearTimeout(navbat); const f = SHRIFT[holat.shrift] || SHRIFT.yozma;
      navbat = setTimeout(() => (document.fonts?.load(`40px ${f.oila}`, holat.matn || 'A') || Promise.resolve()).then(yoz, yoz), 30); },
    yoq() { faol = true; oxT = performance.now(); olcha(); uygot(); },
    ochir() { faol = false; cancelAnimationFrame(kadr); kadr = 0; },
    tashla() { faol = false; cancelAnimationFrame(kadr); clearTimeout(navbat); kuz.disconnect(); mat.map?.dispose(); mat.bumpMap?.dispose(); sahna.environment?.dispose(); uzuk.geometry.dispose(); rend.dispose(); rend.forceContextLoss(); },
    aylantir() { tez = 7; tegdi = performance.now() - 600; uygot(); }
  };
}

