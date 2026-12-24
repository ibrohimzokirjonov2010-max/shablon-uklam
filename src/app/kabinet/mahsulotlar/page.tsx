"use client";

import { useAtir } from "@/components/atir-kit";
import { AtirGoods } from "@/components/atir-goods";
import { ShopGoods } from "@/components/shop-goods";
import { ProductsScreen } from "@/components/studio-products";
import { useShopPanel } from "@/lib/shop-panel";

export default function Page() {
  // Atir do'koni egasi o'z mahsulotlar sahifasini ko'radi.
  const [atir, shop] = [useAtir(), useShopPanel()];
  return atir ? <AtirGoods /> : shop ? <ShopGoods /> : <ProductsScreen />;
}
