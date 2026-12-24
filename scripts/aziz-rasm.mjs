// Pictures of the "Zumrad" design are copied from the Aziz Parfums site into public/aziz when the app is built.
// If that site does not answer, the build goes on and next.config.ts passes such pictures through instead.
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";

const FROM = "https://aziz-parfums-zeta.vercel.app/p/";
const ids = [...(await readFile("src/lib/aziz.ts", "utf8")).matchAll(/^(\d{4})\|/gm)].map((one) => one[1]);
await mkdir("public/aziz", { recursive: true });
let got = 0;
await Promise.all(ids.flatMap((id) => [id, `${id}-n`]).map(async (name) => {
  const file = `public/aziz/${name}.webp`;
  if (await stat(file).catch(() => null)) { got += 1; return; }
  try {
    const answer = await fetch(`${FROM}${name}.webp`, { signal: AbortSignal.timeout(20_000) });
    if (!answer.ok || !answer.headers.get("content-type")?.startsWith("image/")) return;
    await writeFile(file, Buffer.from(await answer.arrayBuffer()));
    got += 1;
  } catch { /* keyingi safar */ }
}));
console.log(`aziz rasmlari: ${got}/${ids.length * 2}`);
