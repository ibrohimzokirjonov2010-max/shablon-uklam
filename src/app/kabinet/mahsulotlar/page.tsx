"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAtir } from "@/components/atir-kit";
import { AtirGoods } from "@/components/atir-goods";
import { ShopGoods } from "@/components/shop-goods";
import { ProductsScreen } from "@/components/studio-products";
import { useApp } from "@/lib/data/store";
import { useShopPanel } from "@/lib/shop-panel";

export default function Page() {
  // Atir do'koni egasi o'z mahsulotlar sahifasini ko'radi.
  const [atir, shop] = [useAtir(), useShopPanel()];
  const { own } = useApp();
  const router = useRouter();
  // Oshxona, klinika va salonda bu bo'lim "Menyu" yoki "Xizmatlar" deb ataladi.
  const other = !!own && !atir && !shop;
  useEffect(() => { if (other) router.replace("/kabinet/menyu"); }, [other, router]);
  if (other) return null;
  return atir ? <AtirGoods /> : shop ? <ShopGoods /> : <ProductsScreen />;
}
