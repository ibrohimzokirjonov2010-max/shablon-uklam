"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicHome } from "@/components/clinic-home";
import { FoodHome, useFood } from "@/components/food-admin";
import { SalonHome, useSalon } from "@/components/salon-admin";
import { SitesPage } from "@/components/sites-list";
import { useAtir } from "@/components/atir-kit";
import { ShopHome } from "@/components/shop-home";
import { useShopPanel } from "@/lib/shop-panel";
import { AtirSites } from "@/components/atir-sites";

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
