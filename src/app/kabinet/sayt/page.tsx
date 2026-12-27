"use client";

import { useApp } from "@/lib/data/store";
import { useClinic, useFood, useSalon } from "@/lib/family";
import Link from "next/link";
import { later } from "@/components/parts";

const ClinicSitePeople = later("clinic-site", "ClinicSitePeople");
const FoodSite = later("food-site", "FoodSite");
const ShopLooks = later("shop-looks", "ShopLooks");
const SalonSettings = later("salon-settings", "SalonSettings");

export default function Page() {
  const [food, salon, clinic] = [useFood(), useSalon(), useClinic()];
  const { style } = useApp();
  if (clinic) return <ClinicSitePeople />;
  if (food) return <FoodSite />;
  if (salon) return <SalonSettings />;
  if (style.design === "kiyim-c6") return <ShopLooks />;
  return <div className="grid min-h-[60vh] place-items-center p-6 text-center text-[17px] text-body"><Link href="/studio" className="font-semibold text-primary">Sayt muharririni ochish</Link></div>;
}
