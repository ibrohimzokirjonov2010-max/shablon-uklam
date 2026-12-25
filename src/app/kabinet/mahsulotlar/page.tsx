"use client";

import { useAtir, useShopPanel } from "@/lib/family";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/data/store";
import { later } from "@/lib/later";

const AtirGoods = later(() => import("@/components/atir-goods").then((part) => part.AtirGoods));
const ShopGoods = later(() => import("@/components/shop-goods").then((part) => part.ShopGoods));
const ProductsScreen = later(() => import("@/components/studio-products").then((part) => part.ProductsScreen));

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
