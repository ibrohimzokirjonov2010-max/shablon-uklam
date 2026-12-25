"use client";

import { useAtir, useClinic, useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/lib/later";

const ClinicHome = later(() => import("@/components/clinic-home").then((part) => part.ClinicHome));
const FoodHome = later(() => import("@/components/food-admin").then((part) => part.FoodHome));
const SalonHome = later(() => import("@/components/salon-admin").then((part) => part.SalonHome));
const SitesPage = later(() => import("@/components/sites-list").then((part) => part.SitesPage));
const ShopHome = later(() => import("@/components/shop-home").then((part) => part.ShopHome));
const AtirSites = later(() => import("@/components/atir-sites").then((part) => part.AtirSites));

function Other() {
  // Kafe egasi kabinetga kirganda avval restoran paneli ochiladi; saytlar ro'yxati alohida sahifada.
  const [food, salon, shop] = [useFood(), useSalon(), useShopPanel()];
  return food ? <FoodHome /> : salon ? <SalonHome /> : shop ? <ShopHome /> : <SitesPage />;
}

export default function CabinetHome() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirSites /> : clinic ? <ClinicHome /> : <Other />;
}
