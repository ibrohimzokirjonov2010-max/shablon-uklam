import { dayNumber, todayNumber } from "@/lib/checkout";
import type { Deal, Product } from "@/lib/data/types";

/** Timed discounts. The site and the server lower the prices with the same code, so nobody pays another sum than the one shown. */

export const dealState = (deal: Deal, today = todayNumber()) => (!deal.active ? "to'xtatilgan" : dayNumber(deal.from) > today ? "kutilmoqda" : dayNumber(deal.to) < today ? "tugagan" : "faol");
const covers = (deal: Deal, product: Product) => !deal.category || deal.category === product.category;

/** Every product with the best discount that runs today; a lower price set by hand stays. */
export function withDeals<T extends Product>(products: T[], deals: Deal[] | undefined, today = todayNumber()): T[] {
  const live = (deals ?? []).filter((deal) => deal.percent > 0 && dealState(deal, today) === "faol");
  if (!live.length) return products;
  return products.map((product) => {
    const percent = Math.max(0, ...live.filter((deal) => covers(deal, product)).map((deal) => deal.percent));
    if (!percent || !product.price) return product;
    const price = Math.round((product.price * (100 - Math.min(90, percent))) / 100_000) * 1000 || Math.round((product.price * (100 - Math.min(90, percent))) / 100);
    return product.salePrice && product.salePrice <= price ? product : { ...product, salePrice: price };
  });
}

/** The deal shown in the line at the top of the site. */
export const bannerDeal = (deals: Deal[] | undefined) => (deals ?? []).filter((deal) => deal.banner && dealState(deal) === "faol").sort((a, b) => b.percent - a.percent)[0];
