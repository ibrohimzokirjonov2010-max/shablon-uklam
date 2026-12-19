"use client";

import { FoodHome, useFood } from "@/components/food-admin";
import { SitesPage } from "@/components/sites-list";

export default function CabinetHome() {
  // Kafe egasi kabinetga kirganda avval restoran paneli ochiladi; saytlar ro'yxati alohida sahifada.
  return useFood() ? <FoodHome /> : <SitesPage />;
}
