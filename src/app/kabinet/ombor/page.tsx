"use client";

import { useShopPanel } from "@/lib/family";
import Link from "next/link";
import { later } from "@/components/parts";

const ShopStock = later("shop-stock", "ShopStock");

export default function Page() {
  if (useShopPanel()) return <ShopStock />;
  return <div className="grid min-h-[60vh] place-items-center p-6 text-center text-[17px] text-body"><span>Ombor do&apos;kon saytlarida bor.<Link href="/kabinet" className="mt-4 block font-semibold text-primary">Bosh sahifani ochish</Link></span></div>;
}
