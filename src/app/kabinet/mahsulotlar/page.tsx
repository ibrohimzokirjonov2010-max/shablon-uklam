"use client";

import { useAtir } from "@/components/atir-kit";
import { AtirGoods } from "@/components/atir-goods";
import { ProductsScreen } from "@/components/studio-products";

export default function Page() {
  // Atir do'koni egasi o'z mahsulotlar sahifasini ko'radi.
  return useAtir() ? <AtirGoods /> : <ProductsScreen />;
}
