"use client";

import { useAtir, useClinic, useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/components/parts";

const ClinicHome = later("clinic-home", "ClinicHome");
const FoodHome = later("food-admin", "FoodHome");
const SalonHome = later("salon-admin", "SalonHome");
const SitesPage = later("sites-list", "SitesPage");
const ShopHome = later("shop-home", "ShopHome");
const AtirSites = later("atir-sites", "AtirSites");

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
