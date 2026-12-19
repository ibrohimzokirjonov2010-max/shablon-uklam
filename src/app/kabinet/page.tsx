"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicPatients } from "@/components/clinic-patients";
import { FoodHome, useFood } from "@/components/food-admin";
import { SalonHome, useSalon } from "@/components/salon-admin";
import { SitesPage } from "@/components/sites-list";

function Other() {
  // Kafe egasi kabinetga kirganda avval restoran paneli ochiladi; saytlar ro'yxati alohida sahifada.
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodHome /> : salon ? <SalonHome /> : <SitesPage />;
}

export default function CabinetHome() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  return useClinic() ? <ClinicPatients /> : <Other />;
}
