"use client";

import { FoodHome, useFood } from "@/components/food-admin";
import { SalonHome, useSalon } from "@/components/salon-admin";
import { SitesPage } from "@/components/sites-list";

export default function CabinetHome() {
  // Kafe egasi kabinetga kirganda avval restoran paneli ochiladi; saytlar ro'yxati alohida sahifada.
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodHome /> : salon ? <SalonHome /> : <SitesPage />;
}
