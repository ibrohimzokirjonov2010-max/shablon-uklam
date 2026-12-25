import type { Product } from "./data/types";

/** Menu of the Pablo restaurant: the goods the "Pablo" design comes with. Pictures are in public/pablo. */

export const PABLO_PHOTO = (name: string) => `/pablo/${name}.webp`;

const CATS: [title: string, image: string][] = [
  ["BBQ", "12985e6ds"],
  ["Klab Sendvich", "95caa018s"],
  ["FAST FOOD", "d6960599s"],
  ["Ichimliklar", "b95b36c0s"],
  ["Sous", "f0b16f87s"],
  ["Issiq ichimliklar", "57e79fdbs"],
];
/** The small pictures on the category buttons. */
export const PABLO_CATS: Record<string, string> = Object.fromEntries(CATS.map(([title, image]) => [title, PABLO_PHOTO(image)]));

// id | category | name | price | picture | grams | what it is made of
const LIST = `
adb47cbc|0|BBQ qanotlar 500g|60000|e00101a2|500|Tovuq qanotlari, barbekyu sousi, tuz, ziravorlar.
850245b3|0|BBQ qanotlari 1 kg|110000|e00101a2||Tovuq qanotlari, barbekyu sousi, tuz, ziravorlar.
13bb07ab|0|BBQ Qanotlar 700gr|80000|e00101a2|700|Tovuq qanotlari, barbekyu sousi, tuz, ziravorlar.
69360459|0|BBQ qanotlar 300gr|40000|e00101a2|300|Tovuq qanotlari, barbekyu sousi, tuz, ziravorlar.
fac42a7a|1|Pishloqli toster|30000|b7fc146b|280|Tost noni, pishloq, sariyog', tuz.
29756c42|1|Toster|28000|b7fc146b|200|Toster noni, sariyog', tuz.
5a5ff36d|1|Klub sendvich|38000|f7263c32|400|Tost noni, tovuq filesi, jambon, pishloq, yangi pomidorlar, tuzlangan bodringlar, salat barglari, mayonez, tuz, ziravorlar.
40e2e7fe|1|Klub sendvich kartoshka firi bilan|40000|f7263c32|450|Toster non, tovuq filesi, jambon, pishloq, yangi pomidorlar, tuzlangan bodringlar, salat barglari, mayonez, kartoshka fri, tuz, ziravorlar.
377d2de0|2|Kartoshka fri ziravorlar bilan|25000|9355130b|200|O'simlik yog'ida qovurilgan, o'ziga xos achchiq ziravorlar va paprika bilan sepilgan, qarsildoq kartoshka.
186c8c97|2|Fri|20000|9355130b|150|Oltin jigarranggacha qovurilgan klassik kartoshka fri, dengiz tuzi qo'shilgan.
d1ce0abc|2|Dubay shaurma pishloqli|35000|bd94528f|400|Pita non, mazali go'sht (mol go'shti), eritilgan pishloq, kartoshka bo'laklari (fri), tuzlangan bodiringlar, 'Tuum' sarimsoq sousi, sharqiy ziravorlar.
2ee6e283|2|Dubay shaurma|30000|bd94528f|320|Pita non, qo'zichoq go'shti vertelyada, fritkartoshka, tuzlangan bodringlar, imzo sarimsoq sos, pomidorlar.
b426f7f4|2|Pishloqli Chik'n Zinger|28000|5f7ae2ec|310|Bulka, sous, pomidor, bodring, tovuq shnyatseli, pishloq
22133f7f|2|Chikien Zinger|25000|5f7ae2ec|300|Bulochka, sous, pomidor, bodring, tovuq shnitsel
d99670c9|2|Xaggi pishloq bilan|33000|b1dbcd86|300|Uzoq buket (baget), shirali mol go'shti, ikki marotaba eritilgan cheddar pishlog'i, yangi pomidorlar, tuzlangan bodring, qizil piyoz, maxsus mayonezli sous va ziravorlar.
727edd24|2|Xaggi|30000|b1dbcd86|280|Uzun non (baget), qovurilgan mol go'shti, pomidor, yangi bodring, salat barglari, qizil piyoz, klassik oq sous va pomidor sousi.
c86d96dd|2|Tovuq bilan baget|35000|89891ac2|280|Baget noni, tovuq, sous, sabzavotlar
b016ff28|2|HOTDOG KANADA|20000|c71a6049|250|Hot-dog noni, mol go'shtidan sosiska, qovurilgan piyoz, tuzlangan bodring, BBQ sousi, xantal sousi.
d1bc7647|2|FISH TOSTER|30000|||
a6de0be8|2|FISH LAVASH|30000|||
b3728025|2|FISH BURGER|28000|||
dc08168b|2|HOT DOG BBQ|25000|||
96ca799d|2|NAGGETS|25000|||
9572934c|2|STRIPS|40000|||
10d92ad0|2|STRIPS BAGET|40000|||
f3fb8b83|3|LEMON JUICE 0.5l|15000|e0c9fade||
2da787f5|3|LEMON JUICE 1L|25000|8e63921a||
03e7a1c4|3|AYRON 1L|25000|1beba13e||
34ab9dd4|3|AYRON 0.5l|15000|6831d2e6||
1c4a2072|3|AYSTI|15000|392a9445||
bf952897|3|Fus ti 1L|15000|735c92f8||Muzdek ichimlik
684495dc|3|Fyusti 0,5L|10000|735c92f8||Yoqimli ichimlik
d9f10ba6|3|Kola 0,5L|10000|cd53b021||Tetiklik baxsh etadigan ichimlik
05a71f02|3|Kola 1l|15000|57059073||Tetiklik baxsh etadigan ichimlik
aea01617|4|Mini sarimsoq sousi|4000|37f3ea66||Sarimsoq sousi mini
8c3db4d6|4|Mini pishloqli sous|4000|26112c00||Mini pishloqli sous
4d220827|4|Mini ketchup|4000|88f61c64||Mini ketchup
f3f3fe4c|5|3da1 qahva|10000|c7ac4319||3-in-1 qahva
d802440b|5|Malinali choy|10000|73f0d822||Malinali choy
cd0f2df8|5|Limonli choy|8000|eba2761c||Limonli choy
0789a458|5|Choy|5000|6980fa26||Choy
`.trim().split("\n");

export const PABLO_COUNT = LIST.length;
export const PABLO_LEAD = "BBQ qanotlar, klab sendvich, shaurma va fast food. Yetkazib berish va olib ketish.";

export function pabloGoods(): Product[] {
  return LIST.map((line, index) => {
    const [id, category, name, price, image, grams, description] = line.split("|");
    return {
      id: `pablo-${id}`, name, sku: `PB-${String(index + 1).padStart(3, "0")}`, category: CATS[Number(category)][0], price: Number(price), stock: 10, active: true,
      image: image ? PABLO_PHOTO(image) : "", description, sizes: [], colors: [], ...(grams ? { volume: `${grams} g` } : {}),
    };
  });
}
