import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

/**
 * The 3D of the "Alibi" design: the shoe of the first screen, the one that is turned by hand and the fitting on a person's photo.
 * Loaded only when it is about to be seen. Every function gives back a handle; stop() frees the graphics memory.
 */

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const damp = T.MathUtils.damp;
type Shoe = { make: () => T.Group; height: number };
const shoes = new Map<string, Promise<Shoe>>();

/** Any model in one size: the toe looks along +Z, the sole stands on y = 0, 29 cm long. */
function loadShoe(url: string): Promise<Shoe> {
  const known = shoes.get(url);
  if (known) return known;
  const loading = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url).then(({ scene }) => {
    scene.traverse((node) => {
      const mesh = node as T.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = mesh.receiveShadow = true;
      const paint = mesh.material as T.MeshStandardMaterial;
      if (paint.map) paint.map.anisotropy = 16;
    });
    const turn = new T.Group();
    turn.add(scene);
    let box = new T.Box3().setFromObject(turn);
    let size = box.getSize(new T.Vector3());
    turn.rotation.y = size.x > size.z * 1.15 ? Math.PI / 2 : 0;
    box = new T.Box3().setFromObject(turn);
    size = box.getSize(new T.Vector3());
    const scale = (size.y > size.z ? 0.28 : 0.29) / size.z;
    turn.scale.setScalar(scale);
    box = new T.Box3().setFromObject(turn);
    const middle = box.getCenter(new T.Vector3());
    turn.position.set(-middle.x, -box.min.y, -middle.z);
    return { make: () => { const group = new T.Group(); group.add(turn.clone(true)); return group; }, height: size.y * scale };
  });
  loading.catch(() => shoes.delete(url));
  shoes.set(url, loading);
  return loading;
}

/** Canvas, light and the drawing loop common to all three. */
function open(host: HTMLElement, camera: T.PerspectiveCamera) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  host.appendChild(renderer.domElement);
  const scene = new T.Scene();
  const maker = new T.PMREMGenerator(renderer);
  const room = maker.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = room.texture;
  scene.environmentIntensity = 0.62;
  const sun = new T.DirectionalLight(0xffffff, 2.5);
  sun.position.set(-0.7, 2, 1.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.0012;
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -0.6, right: 0.6, top: 0.6, bottom: -0.6, near: 0.1, far: 5 });
  scene.add(sun);
  const size = { w: 1, h: 1 };
  const fit = () => {
    size.w = Math.max(1, host.clientWidth);
    size.h = Math.max(1, host.clientHeight);
    renderer.setSize(size.w, size.h, false);
    camera.aspect = size.w / size.h;
    camera.updateProjectionMatrix();
  };
  fit();
  const watch = new ResizeObserver(fit);
  watch.observe(host);
  let frame = 0, last = 0, stopped = false, draw: (dt: number) => void = () => {};
  const step = (now: number) => { frame = requestAnimationFrame(step); const dt = Math.min(0.05, (now - last) / 1000); last = now; draw(dt); renderer.render(scene, camera); };
  const play = (on: boolean) => { cancelAnimationFrame(frame); frame = 0; if (on && !stopped) { last = performance.now(); frame = requestAnimationFrame(step); } };
  return {
    scene, renderer, size, play, onDraw: (run: (dt: number) => void) => { draw = run; }, dead: () => stopped,
    stop: () => { stopped = true; play(false); watch.disconnect(); room.dispose(); maker.dispose(); sun.shadow.map?.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); },
  };
}

/** A soft dark spot under the sole. */
function spot(dark: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const pen = canvas.getContext("2d")!;
  const round = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
  ([[0, 0.85], [0.45, 0.5], [0.75, 0.14], [1, 0]] as const).forEach(([at, alpha]) => round.addColorStop(at, `rgba(0,0,0,${alpha})`));
  pen.fillStyle = round;
  pen.fillRect(0, 0, 128, 128);
  const mesh = new T.Mesh(new T.PlaneGeometry(), new T.MeshBasicMaterial({ map: new T.CanvasTexture(canvas), transparent: true, depthWrite: false, toneMapped: false, opacity: dark }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.scale.set(0.21, 0.42, 1);
  return mesh;
}

// [how far the page is scrolled, turn x y z, shift x y, size]
const KEYS: [number, [number, number, number], [number, number], number][] = [
  [0, [0.14, 1.12, 0.06], [0, -0.052], 0.96], [0.3, [0.05, Math.PI * 0.5, 0], [0.085, -0.01], 1.05],
  [0.36, [0.05, Math.PI * 0.5, 0], [0.085, -0.01], 1.05], [0.62, [0.95, Math.PI * 1.32, 0.12], [-0.085, 0], 1.08],
  [0.68, [0.95, Math.PI * 1.32, 0.12], [-0.085, 0], 1.08], [1, [0.16, Math.PI * 2.32, 0], [0.085, -0.01], 1],
];
export type Handle = { stop: () => void; play: (on: boolean) => void };

/** The shoe falls from above, then turns with the scroll. With `spin` it only turns by itself. */
export function heroShoe(host: HTMLElement, url: string, { progress, ready, fail, spin }: { progress: () => number; ready: () => void; fail: () => void; spin?: boolean }): Handle {
  const camera = new T.PerspectiveCamera(28, 1, 0.05, 10);
  const stage = open(host, camera);
  const still = calm();
  void loadShoe(url).then((shoe) => {
    if (stage.dead()) return;
    const group = new T.Group(), body = shoe.make();
    body.position.y = -shoe.height / 2;
    group.add(body);
    stage.scene.add(group);
    let at = 0, drop = 0, turned = 0;
    stage.onDraw((dt) => {
      at = damp(at, progress(), still ? 1000 : 6, dt);
      drop = still ? 1 : Math.min(1, drop + dt / 1.25);
      if (spin && !still) turned += dt * 0.45;
      const index = Math.max(0, KEYS.findLastIndex((key) => key[0] <= at)), a = KEYS[index], b = KEYS[Math.min(index + 1, KEYS.length - 1)];
      const u = a === b ? 0 : T.MathUtils.smootherstep(at, a[0], b[0]);
      const mix = (x: number, y: number) => x + (y - x) * u;
      const fall = drop < 0.62 ? 1 - (drop / 0.62) ** 2 : 0.07 * Math.sin(((drop - 0.62) / 0.38) * Math.PI) * (1 - drop);
      group.rotation.set(mix(a[1][0], b[1][0]), mix(a[1][1], b[1][1]) - (1 - Math.min(1, drop / 0.62)) * 1.1 + turned, mix(a[1][2], b[1][2]));
      // On a phone the words stand below: the shoe goes up, not to the side.
      const wide = camera.aspect > 1.15 ? 1 : 0;
      group.position.set(mix(a[2][0], b[2][0]) * wide, mix(a[2][1], b[2][1]) + (wide ? 0 : Math.min(1, at / 0.25) * 0.085) + fall * 0.42, 0);
      group.scale.setScalar(mix(a[3], b[3]));
      camera.position.set(0, 0.035, Math.max(0.68, 0.6 / Math.max(camera.aspect, 0.45)));
      camera.lookAt(0, 0, 0);
    });
    ready();
  }).catch(() => { if (!stage.dead()) fail(); });
  stage.play(true);
  return stage;
}

/** One shoe turned with a finger. */
export function turnShoe(host: HTMLElement, url: string, { ready, fail }: { ready: () => void; fail: () => void }): Handle {
  const camera = new T.PerspectiveCamera(28, 1, 0.05, 10);
  camera.position.set(0.62, 0.26, 0.5);
  const stage = open(host, camera);
  const hand = new OrbitControls(camera, stage.renderer.domElement);
  Object.assign(hand, { enablePan: false, minDistance: 0.42, maxDistance: 1.3, maxPolarAngle: 2.5, autoRotate: !calm(), autoRotateSpeed: 1.2, enableDamping: true });
  // Up and down still scrolls the page on a phone.
  stage.renderer.domElement.style.touchAction = "pan-y";
  void loadShoe(url).then((shoe) => {
    if (stage.dead()) return;
    const group = new T.Group(), shade = spot(0.5);
    shade.position.y = 0.0005;
    group.add(shoe.make(), shade);
    group.position.y = -shoe.height / 2;
    stage.scene.add(group);
    ready();
  }).catch(() => { if (!stage.dead()) fail(); });
  stage.onDraw((dt) => hand.update(dt));
  stage.play(true);
  return { play: stage.play, stop: () => { hand.dispose(); stage.stop(); } };
}

export type Who = "w" | "m";
export type Side = "front" | "side" | "back";
export const personPhoto = (who: Who, side: Side) => `/alibi/3d/${who}-${side}.webp`;
/**
 * How each photo was measured. s: pixels in a metre, h and d: height and distance of the camera in metres, y0: the floor under the ankle.
 * feet: [ankle x, floor y, turn in degrees, is it the left one]. The shoe stands on the photographed foot by these numbers.
 */
type Shot = { w: number; s: number; h: number; d: number; y0: number; feet: [number, number, number, boolean][] };
const H = 1536;
const SHOTS: Record<Who, { len: number; ankle: [number, number]; hem: number; shots: Record<Side, Shot> }> = {
  w: { len: 0.9, ankle: [0.026, 0.037], hem: 0.163, shots: {
    front: { w: 1024, s: 833, h: 1, d: 5, y0: 1455, feet: [[620, 1455, 10, true], [392, 1455, -10, false]] },
    side: { w: 472, s: 849, h: 1, d: 8, y0: 1454, feet: [[270, 1454, -90, true], [270, 1433, -90, false]] },
    back: { w: 541, s: 849, h: 1, d: 6.5, y0: 1448, feet: [[160, 1448, 190, true], [372, 1448, 170, false]] },
  } },
  m: { len: 0.98, ankle: [0.031, 0.044], hem: 0.128, shots: {
    front: { w: 1024, s: 802, h: 1, d: 4.5, y0: 1468, feet: [[618, 1468, 14, true], [396, 1468, -14, false]] },
    side: { w: 486, s: 789, h: 1, d: 6, y0: 1453, feet: [[266, 1453, -90, true], [262, 1417, -90, false]] },
    back: { w: 527, s: 789, h: 1, d: 6, y0: 1447, feet: [[156, 1447, 192, true], [366, 1447, 168, false]] },
  } },
};
const LAND = 0.42;
export type Fitting = { who: Who; side: Side; model: string; close: boolean };

/** Puts the pair on the person of the photo: the photo and the 3D camera always share one frame. */
export function wearShoe(host: HTMLElement, image: HTMLImageElement, first: Fitting, { ready, fail }: { ready: () => void; fail: () => void }) {
  const camera = new T.PerspectiveCamera(28, 1, 0.1, 30);
  const stage = open(host, camera);
  const still = calm();
  let want = first, pair = new T.Group(), falling: T.Object3D[] = [], shades: T.Mesh[] = [], time = 0, view: number[] | null = null, height = 0, round = 0;
  const unseen = new T.MeshBasicMaterial({ colorWrite: false });
  const tube = new T.CylinderGeometry(1, 1, 0.6, 24);
  const veil = (y: number, z: number, scale: [number, number, number]) => { const mesh = new T.Mesh(tube, unseen); mesh.castShadow = true; mesh.renderOrder = -1; mesh.position.set(0, y, z); mesh.scale.set(...scale); return mesh; };
  const place = async () => {
    const mine = (round += 1);
    const { who, side, model } = want;
    const shoe = await loadShoe(model);
    if (stage.dead() || mine !== round) return;
    const person = SHOTS[who], shot = person.shots[side], k = person.len, F = shot.s * shot.d, cx = shot.w / 2, hy = shot.y0 - shot.s * shot.h;
    stage.scene.remove(pair);
    pair = new T.Group(); falling = []; shades = [];
    height = shoe.height;
    const middle = (shot.feet[0][0] + shot.feet[1][0]) / 2;
    for (const [x, y, yaw, left] of shot.feet) {
      const far = (F * shot.h) / (y - hy), foot = new T.Group(), body = shoe.make(), holder = new T.Group(), shade = spot(0);
      // From the front and the back the ankle bone stands outwards, so the shoe moves a little inwards.
      foot.position.set(((x - cx) * far) / F + (side === "side" ? 0 : Math.sign(middle - x) * 0.011), 0, shot.d - far);
      foot.rotation.y = (yaw * Math.PI) / 180;
      body.position.z = 0.074;
      holder.scale.set(left ? k : -k, k, k);
      holder.add(body);
      shade.position.set(0, 0.001, 0.066);
      // An unseen ankle and trouser leg hide what lies behind them in the shoe.
      foot.add(holder, shade, veil(side === "side" ? 0.35 : 0.366, -0.004, [person.ankle[0], 1, side === "back" ? 0.028 : person.ankle[1]]), veil(person.hem + 0.3, -0.014, [0.046, 1, 0.055]));
      pair.add(foot);
      falling.push(holder); shades.push(shade);
    }
    stage.scene.add(pair);
    time = 0;
    ready();
  };
  stage.onDraw((dt) => {
    time += dt;
    const person = SHOTS[want.who], shot = person.shots[want.side], F = shot.s * shot.d, cx = shot.w / 2, hy = shot.y0 - shot.s * shot.h;
    const wide = stage.size.w / stage.size.h, middle = shot.feet.reduce((sum, foot) => sum + foot[0], 0) / 2;
    const near = Math.max(shot.s * 0.66, (shot.s * 0.52) / wide), full = Math.max(H * 1.2, (shot.s * 0.8) / wide);
    const goal = want.close ? [middle - (want.side === "side" ? shot.s * 0.05 : 0), shot.y0 + shot.s * 0.13 - near / 2, near] : [middle, H * 0.545, full];
    const now = (view ??= [...goal]), e = still ? 1 : 1 - Math.exp(-7 * dt);
    for (let i = 0; i < 3; i++) now[i] += (goal[i] - now[i]) * e;
    const vh = now[2], vw = vh * wide, x0 = now[0] - vw / 2, y0 = now[1] - vh / 2, n = 0.1;
    camera.position.set(0, shot.h, shot.d);
    camera.rotation.set(0, 0, 0);
    camera.projectionMatrix.makePerspective(((x0 - cx) * n) / F, ((x0 + vw - cx) * n) / F, ((hy - y0) * n) / F, ((hy - y0 - vh) * n) / F, n, 30, camera.coordinateSystem);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const u = still ? 1 : Math.min(1, time / LAND), landed = u >= 1 && height > 0;
    falling.forEach((one) => { one.position.y = (1 - u * u) * 0.3; });
    shades.forEach((one) => { (one.material as T.MeshBasicMaterial).opacity = u * u * 0.6; });
    const q = stage.size.h / vh, css = image.style;
    css.width = `${shot.w * q}px`; css.height = `${H * q}px`; css.transform = `translate(${-x0 * q}px,${-y0 * q}px)`;
    // Once the shoe is on, the bare foot inside it is cut out of the photo.
    const cut = landed ? shot.y0 - shot.s * (want.side === "side" ? 0.05 : 0.066) : H;
    if (landed && want.side !== "side") {
      const pc = (x: number, y: number) => `${(x / shot.w) * 100}% ${(y / H) * 100}%`;
      const top = shot.y0 - shot.s * (person.hem - 0.014), ha = shot.s * 0.075, hb = shot.s * person.ankle[0] * 0.92;
      const legs = shot.feet.map((foot) => foot[0] + Math.sign(middle - foot[0]) * 0.011 * shot.s).sort((a, b) => b - a);
      css.clipPath = `polygon(${[pc(0, 0), pc(shot.w, 0), pc(shot.w, top), ...legs.flatMap((x) => [pc(x + ha, top), pc(x + hb, cut), pc(x - hb, cut), pc(x - ha, top)]), pc(0, top)].join(",")})`;
    } else css.clipPath = `inset(0 0 ${((H - cut) / H) * 100}% 0)`;
    css.opacity = "1";
  });
  const start = () => place().catch(() => { if (!stage.dead()) fail(); });
  void start();
  stage.play(true);
  return {
    stop: stage.stop, play: stage.play,
    set: (next: Fitting) => { const other = next.who !== want.who || next.side !== want.side, shoe = next.model !== want.model; want = next; if (other) view = null; if (other || shoe) { stage.scene.remove(pair); height = 0; time = 0; void start(); } },
  };
}
