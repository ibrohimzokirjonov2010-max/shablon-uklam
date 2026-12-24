"use client";

import { useSearchParams } from "next/navigation";
import { useAtir } from "@/components/atir-kit";
import { AtirGoods } from "@/components/atir-goods";
import { PhoneGoods } from "@/components/shop-phone";
import { ProductsScreen } from "@/components/studio-products";
import { useApp } from "@/lib/data/store";

export default function Page() {
  // Atir do'koni egasi o'z mahsulotlar sahifasini ko'radi.
  const [atir, { own }, params] = [useAtir(), useApp(), useSearchParams()];
  if (atir) return <AtirGoods />;
  return own ? <><div className="md:hidden"><PhoneGoods start={params.get("yangi") === "1"} /></div><div className="dense-ui max-md:hidden"><ProductsScreen /></div></> : <ProductsScreen />;
}
