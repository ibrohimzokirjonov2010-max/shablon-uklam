import type { Product } from "@/lib/data/types";

/** Scent families, found in the tags, the notes and the name the owner wrote. */
export const SCENTS: [string, string, RegExp][] = [
  ["gulli", "Gulli", /gulli|atirgul|yasmin|pion|iris|binafsha|magnoliya|tuberoza|orxideya|gardeniya|marvaridgul|osmantus|gul notalari/],
  ["sitrus", "Sitrusli", /sitrus|limon|laym|bergamot|apelsin(?! guli)|mandarin|greypfrut(?! guli)/],
  ["yogoch", "Yog'ochli", /yogoch|sandal|sadr|kedr|oud|pachuli|vetiver|sarv/],
  ["shirin", "Shirin va iliq", /shirin|vanil|karamel|shokolad|qahva|amber|ambra|tonka|asal|halvo|dolchin|sharqona/],
  ["toza", "Toza va salqin", /toza va|salqin|dengiz|yalpiz|oq mushk|yashil choy|evkalipt|bambuk/],
];
const plain = (text: string) => text.toLowerCase().replace(/['\u2018\u2019\u02bb\u02bc`]/g, "");
/** Families the owner marked; without marks they are guessed from the notes. */
export function scentsOf(product: Product) {
  const marked = SCENTS.filter(([, title]) => product.tags?.includes(title)).map(([id]) => id);
  if (marked.length) return marked;
  const text = plain(`${product.name} ${product.description ?? ""}`);
  return SCENTS.filter(([, , test]) => test.test(text)).map(([id]) => id);
}
export const findPlain = plain;
