import type { Product } from "@/lib/data/types";
import { SCENTS } from "@/lib/scents";

/** The goods of the Aziz Parfums site (aziz-parfums-zeta.vercel.app), which the "Zumrad" design is taken from. Pictures: scripts/aziz-rasm.mjs. */

// raqam|nomi|brend|kimga (a, e, u)|yo'nalishi (gulli, sitrus, yog'och, shirIn, toza)|EDP yoki EDT|fasl va vaqt|flakon ml|narx ming so'mda (uchta bo'lsa 10, 20, 30 ml razliv)|notalar
const LIST = `
1395|Lady Million|Rabanne|a|i|P|Kuz va qish, Kunduzi ham, kechqurun ham|100|300,525,725|malina, neroli, amalfi limoni, yasmin, apelsin guli, gardeniya, oq asal, pachuli, ambra
1394|CK One|Calvin Klein|u|s|T|Bahor va yoz, Asosan kunduzi|100|550|limon, bergamot, mandarin, ananas, kardamon, papayya, yashil notalar, marvaridgul, yasmin, binafsha, atirgul, muskat yong'og'i, freziya, iris ildizi, yashil choy, mushk, sadr, sandal, eman moxi, ambra
1393|Toy Boy|Moschino|e|g|P|Kuz va qish, Kunduzi ham, kechqurun ham|100|840|pushti murch, nok, muskat yong'og'i, elemi, bergamot, atirgul, chinnigul, magnoliya, vetiver, sandal, ambra
1392|L'Imperatrice|Dolce & Gabbana|a|g|T|Bahor va yoz, Asosan kunduzi|100|720|kivi, rovoch, pushti murch, tarvuz, siklamen, yasmin, limon daraxti, mushk, sandal
1391|Acqua di Giò Pour Homme|Giorgio Armani|e|t|T|Bahor va yoz, Asosan kunduzi|100|1140|laym, limon, bergamot, mandarin, neroli, dengiz notalari, yasmin, rozmarin, oq mushk, sadr
1390|Women|Calvin Klein|a|g|P|Bahor va yoz, Asosan kunduzi|100|780|greypfrut, evkalipt, bergamot, limon, qora murch, apelsin guli, yasmin, magnoliya, malina, sadr, oq mushk
1389|Arabians|Montale|u|y|P|Kuz va qish, Kunduzi ham, kechqurun ham|100|200,335,455|kardamon, lavanda, qizil tog'rayhon, atirgul, pachuli, vetiver, oud, charm, ambra, mushk
1388|Devotion Pour Homme|Dolce & Gabbana|e|i|P|Kuz va qish, Kunduzi ham, kechqurun ham|100|1250|italyan limoni, qahva, pachuli
1387|Touch of Pink|Lacoste|a|g|T|Bahor va yoz, Asosan kunduzi|90|672|apelsin, shaftoli, qizil apelsin, kardamon, yasmin, binafsha bargi, vanil, mushk, sandal
1386|Verano|Ormonde Jayne|u|s|P|Bahor va yoz, Asosan kunduzi|100|450,840,1170|greypfrut, bergamot, apelsin, kardamon, magnoliya, atirgul, binafsha, choy, sandal, tonka, ambra
1385|Blue Seduction|Antonio Banderas|e|t|T||100|550|qovun, bergamot, yalpiz, qora smorodina, dengiz suvi, yashil olma, kapuchino, kardamon, muskat yong'og'i, yog'och notalari, ambra
1383|Intense Cafe|Montale|u|i|P|Kuz va qish, Asosan kechqurun|100|200,335,455|gul notalari, atirgul, qahva, vanil, oq mushk, ambra
1382|Essential|Lacoste|e|t|T|||750|bergamot, kassiya, pomidor bargi, mandarin, atirgul, qalampir, sandal, pachuli
1381|Euphoria|Calvin Klein|a|i|P||100|660|anor, xurmo, yashil akkord, qora orxideya, lotos, champaka, qizil daraxt, ambra, qora binafsha, qaymoq
1380|Bottled Night|Hugo Boss|e|y|T|Kuz va qish, Asosan kechqurun|100|730|lavanda, qayin bargi, kardamon, afrika binafshasi, yasmin, louro amarelo yog'ochi, sandal, mushk
1379|Be Delicious Fresh Blossom|DKNY|a|g|P|Bahor va yoz, Asosan kunduzi|100|750|greypfrut, o'rik, qora smorodina, atirgul, marvaridgul, yasmin, qizil olma, yog'och notalari
1378|Vetiveria|Ormonde Jayne|u|y|P|Bahor va yoz, Asosan kunduzi|100|450,840,1170|laym, timur qalampiri, shalfey, archa rezasi, lavanda, yasmin, apelsin guli, vetiver, eman moxi, tonka
1377|Le Parfum|Mercedes-Benz|e|y|P||120|720|pushti murch, bergamot, binafsha bargi, za'faron, galbanum, oud, vetiver, ambra, pachuli
1376|L'Interdit|Givenchy|a|g|P||80|1320|bergamot, zanjabil, apelsin guli, sambak yasmini, tuberoza, pachuli, vetiver
1375|A Girl in Capri|Lanvin|a|s|T||90|480|italyan limoni, bergamot, greypfrut guli, dengiz notalari, oq mushk, driftwood, ambra
1374|Musk Kashmir|Attar Collection|u|t|P|Asosan kunduzi|100|250,430,590|oq mushk, oq murch, sandal, gardeniya, qalampirmunchoq
1372|Light Blue|Dolce & Gabbana|a|s|T|Bahor va yoz|100|780|sitsiliya limoni, olma, sadr, qo'ng'iroqgul, yasmin, oq atirgul, bambuk, mushk, ambra
1371|Aoud Lagoon|Montale|u|t|P|Bahor va yoz, Asosan kunduzi|100|200,335,455|osmantus, mandarin, tiare guli, lotos, gayak yog'ochi, vetiver, eman moxi
1369|Light Blue Summer Vibes|Dolce & Gabbana|a|s|T||100|804|kalabriya bergamoti, shaftoli, sadr
1368|Guidance|Amouage|a|g|P|Kuz va qish, Kunduzi ham, kechqurun ham|100|530,962,1346|nok, findiq, olibanum, osmantus, atirgul, za'faron, sambak yasmini, sandal, vanil, akigalavud, ambra, labdanum
1367|King of Seduction|Antonio Banderas|e|t|T||100|120,183,239|ananas, bergamot, qovun, dengiz notalari, yasmin, vetiver, oq mushk, sadr, ambra
1365|Muscat|Ormonde Jayne|u|y|P|Kuz va qish, Asosan kechqurun|100|450,840,1170|za'faron, dolchin, xurmo, atirgul, olibanum, halvo, oud, vanil, eman moxi, kardamon
1362|Man Private|Mercedes-Benz|e|y|P|Kuz va qish, Kunduzi ham, kechqurun ham|100|804|sarv, kardamon, artemiziya, labdanum, ambroksan, lavanda, sadr, pachuli, kashmir yog'ochi
1361|Lady Emblem|Montblanc|a|g|P||75|720|sake, pushti murch, pushti greypfrut, yasmin, atirgul, anor, sandal, ambra, mushk
1360|Montabaco Intensivo|Ormonde Jayne|u|y|P|Kunduzi ham, kechqurun ham|100|450,840,1170|apelsin, bergamot, archa, kardamon, choy, binafsha, magnoliya, atirgul, tamaki bargi, zamsh, ambra, sandal, tonka
`.trim().split("\n");

const SCENT: Record<string, string> = { g: "gulli", s: "sitrus", y: "yogoch", i: "shirin", t: "toza" };
const WHO: Record<string, string> = { a: "Ayol atirlari", e: "Erkak atirlari", u: "Uniseks atirlar" };
export const AZIZ_PHOTO = (id: string | number) => `/aziz/${id}.webp`;
/** Same pictures as on the original page: petals round the first bottle, the bottles of the three doors, the five scents. */
export const PETALS = ["1388-n", "1383-n", "1378-n"].map(AZIZ_PHOTO);
export const DOORS: Record<string, string> = { "Erkak atirlari": AZIZ_PHOTO(1380), "Ayol atirlari": AZIZ_PHOTO(1376), "Uniseks atirlar": AZIZ_PHOTO(1389) };
export const SCENT_PHOTOS: Record<string, string> = { gulli: "1387-n", sitrus: "1394-n", yogoch: "1362-n", shirin: "1395-n", toza: "1391-n" };

export const AZIZ_TITLE = "Siz izlagan mukammal parfyum";
export const AZIZ_LEAD = "Jahon brendlarining original atirlari. Butun flakon yoki 10 ml dan razliv.";

export function azizGoods(): Product[] {
  return LIST.map((line) => {
    const [id, name, brand, who, scent, kind, when, ml, sums, notes] = line.split("|");
    const prices = sums.split(",").map((one) => Number(one) * 1000);
    const pours = prices.length > 1;
    const product: Product = {
      id: `aziz-${id}`, name, brand, sku: `AP-${id}`, category: WHO[who], price: Math.min(...prices), stock: 10, active: true,
      image: AZIZ_PHOTO(id), images: [AZIZ_PHOTO(`${id}-n`)], description: notes, sizes: [], colors: [],
      concentration: kind === "P" ? "EDP (Eau de Parfum)" : "EDT (Eau de Toilette)",
      ...(pours ? { portions: prices.map((price, index) => ({ name: `${(index + 1) * 10} ml`, price })) } : ml ? { volume: `${ml} ml` } : {}),
      ...(id === "1388" ? { featured: true } : {}),
    };
    return { ...product, tags: [...SCENTS.filter(([one]) => one === SCENT[scent]).map(([, title]) => title), ...when.split(", ").filter((one) => one && !/kechqurun ham/.test(one)).map((one) => (one === "Kunduzi ham" ? "Kunduzi ham kechqurun ham" : one)), "100% original", ...(pours ? ["Idishi bepul"] : [])] };
  });
}
