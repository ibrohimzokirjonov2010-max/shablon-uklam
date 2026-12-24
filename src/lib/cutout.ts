/** Takes the plain light background off a product photo, so a bottle can stand on any colour. Runs in the browser; the owner's photo itself is never changed. */

const done = new Map<string, Promise<string | null>>();
const SIDE = 900;

const load = (src: string) => new Promise<HTMLImageElement | null>((resolve) => {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.onload = () => resolve(image);
  image.onerror = () => resolve(null);
  image.src = src;
});

async function cut(src: string): Promise<string | null> {
  // Our own drawn bottles have a ready copy without the background.
  const own = /^\/design\/art\/(atir-[a-z]+\.svg)$/.exec(src);
  if (own) return `/design/art/kesim/${own[1]}`;
  // The pictures of Aziz Parfums come without a background; those of the notes (-n) are whole photos.
  if (src.startsWith("/aziz/")) return /-n\.webp$/.test(src) ? null : src;
  const image = await load(src);
  if (!image?.naturalWidth) return null;
  const scale = Math.min(1, SIDE / Math.max(image.naturalWidth, image.naturalHeight));
  const w = Math.max(1, Math.round(image.naturalWidth * scale));
  const h = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) return null;
  pen.drawImage(image, 0, 0, w, h);
  let picture: ImageData;
  try { picture = pen.getImageData(0, 0, w, h); } catch { return null; }
  const { data } = picture;
  const edge: number[] = [];
  for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x);
  for (let y = 1; y < h - 1; y++) edge.push(y * w, y * w + w - 1);
  const clear = edge.filter((at) => data[at * 4 + 3] < 20).length;
  const boxOf = (keep: (at: number) => boolean) => {
    let left = w, top = h, right = -1, bottom = -1, count = 0;
    for (let at = 0; at < w * h; at++) {
      if (!keep(at)) continue;
      const x = at % w, y = (at / w) | 0;
      count += 1;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
    return { left, top, width: right - left + 1, height: bottom - top + 1, share: count / (w * h) };
  };
  if (clear < edge.length * 0.6) {
    // The background must be light and nearly one colour all along the edge.
    const mean = [0, 1, 2].map((c) => edge.reduce((sum, at) => sum + data[at * 4 + c], 0) / edge.length);
    const far = (at: number) => Math.max(Math.abs(data[at * 4] - mean[0]), Math.abs(data[at * 4 + 1] - mean[1]), Math.abs(data[at * 4 + 2] - mean[2]));
    if (Math.min(...mean) < 205 || edge.filter((at) => far(at) > 24).length > edge.length * 0.06) return null;
    const NEAR = 20, SOFT = 44;
    const seen = new Uint8Array(w * h);
    const queue = edge.filter((at) => far(at) <= NEAR);
    queue.forEach((at) => { seen[at] = 1; });
    for (let head = 0; head < queue.length; head++) {
      const at = queue[head];
      const x = at % w;
      for (const next of [x ? at - 1 : -1, x < w - 1 ? at + 1 : -1, at - w, at + w]) {
        if (next < 0 || next >= w * h || seen[next]) continue;
        const gap = far(next);
        if (gap <= NEAR) { seen[next] = 1; queue.push(next); }
        else if (gap < SOFT) { seen[next] = 2; data[next * 4 + 3] = Math.round((255 * (gap - NEAR)) / (SOFT - NEAR)); }
      }
    }
    for (const at of queue) data[at * 4 + 3] = 0;
  }
  const box = boxOf((at) => data[at * 4 + 3] > 40);
  // Nothing was left, or the photo has no plain background to take off.
  if (box.share < 0.04 || box.share > 0.86) return null;
  pen.putImageData(picture, 0, 0);
  const result = document.createElement("canvas");
  result.width = box.width;
  result.height = box.height;
  result.getContext("2d")!.drawImage(canvas, box.left, box.top, box.width, box.height, 0, 0, box.width, box.height);
  const blob = await new Promise<Blob | null>((resolve) => result.toBlob(resolve, "image/png"));
  return blob ? URL.createObjectURL(blob) : null;
}

export function cutout(src: string) {
  if (!done.has(src)) done.set(src, cut(src).catch(() => null));
  return done.get(src)!;
}
