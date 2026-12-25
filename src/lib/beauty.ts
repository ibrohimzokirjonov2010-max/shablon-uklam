import type { Product } from "./data/types";

/** Beauty Studio 24: the salon the "Oyna" design was taken from. Pictures are in public/beauty24. */
export const BEAUTY_PHOTO = (name: string) => `/beauty24/${name}.webp`;
export const BEAUTY_TITLE = "Oyna sizni kutmoqda";
export const BEAUTY_LEAD = "Soch, vizaj, tirnoq va qosh: hammasi bitta salonda.";

/** What a room picture shows, and the point the visitor walks towards. */
export const ROOMS: Record<string, [title: string, point: string]> = {
  [BEAUTY_PHOTO("fasad")]: ["Kirish", "52% 76%"], [BEAUTY_PHOTO("qabul")]: ["Qabulxona", "94% 47%"], [BEAUTY_PHOTO("zal-2")]: ["Soch va vizaj zali", "45% 52%"],
  [BEAUTY_PHOTO("manikyur")]: ["Manikyur xonasi", "54% 46%"], [BEAUTY_PHOTO("pedikyur")]: ["Pedikyur", "30% 62%"],
};
/** The rooms without the salon's own sign, for the owners' sites. */
export const PLAIN_ROOMS = ["zal-2", "manikyur", "pedikyur"].map(BEAUTY_PHOTO);

// id | name | about | price | picture | more works | works with the salon's own prices written on them
const LIST = `
soch|Soch|Soch olish va ukladka|400000|ish-11|ish-2,ish-4,ish-9|ish-5
tirnoq|Tirnoq|Manikyur, mustahkamlash va qoplama|280000|ish-12|ish-8|ish-7
vizaj|Vizaj|Vizajist xizmati||ish-1||
qosh|Qosh|Brovist xizmati||ish-6||
`.trim().split("\n");
export const BEAUTY_COUNT = LIST.length;

export function beautyGoods(whole = false): Product[] {
  return LIST.map((line, index) => {
    const [id, name, description, price, image, more, marked] = line.split("|");
    return {
      id: `beauty-${id}`, name, sku: `XIZ-${String(index + 1).padStart(3, "0")}`, category: name, price: Number(price) || 0, stock: 10, active: true, image: BEAUTY_PHOTO(image), description, sizes: [], colors: [],
      images: [...more.split(","), ...(whole ? marked.split(",") : [])].filter(Boolean).map(BEAUTY_PHOTO), ...(price ? {} : { hidePrice: true }),
    };
  });
}

/** Known only about the real salon: its rating, guests' words and videos. Shown on the template's own page and never copied to an owner's site. */
export type SalonFacts = { mark: string; photo: string; metro: string; map: string; facts: [string, string][]; reviews: [text: string, name: string][]; more: string; reels: Record<string, string> };
export const BEAUTY_FACTS: SalonFacts = {
  mark: "/beauty24/mark.png", photo: BEAUTY_PHOTO("fasad-yon"), metro: "«G'afur G'ulom» metrosidan taxminan 1 km", map: "https://yandex.uz/maps/org/91048221828",
  facts: [["4,7", "Yandex Xarita, 27 baho"], ["12,2K", "Instagram obunachisi"], ["10–19", "har kuni ochiq"]],
  reviews: [["«Salon toza, minimalistik, shinam, eng muhimi, u yerda ajoyib usta Sabriye ishlaydi.»", "Aleksandra V."], ["«Shahar markazidagi zo'r salon: shinam, toza, narxlari ham maqbul.»", "Nigora K."]],
  more: "https://yandex.uz/maps/org/91048221828/reviews/",
  reels: Object.fromEntries(([["ish-2", "Dg2k2s7uXzw"], ["ish-8", "Dc_kC2PONVn"], ["ish-4", "Dej297gO-Gx"], ["ish-1", "DhDc5OYu0Gd"], ["ish-12", "DXRIbv7Db_u"], ["ish-6", "Dd_RhhQO0X2"], ["ish-9", "Dc6RRunuiSC"], ["ish-7", "Ddjbr3XOXO8"], ["ish-11", "DXpPTATjS_Y"], ["ish-5", "Dee0RiMOc-x"]] as const).map(([photo, reel]) => [BEAUTY_PHOTO(photo), `https://www.instagram.com/beautystudio24.uz/reel/${reel}/`])),
};
