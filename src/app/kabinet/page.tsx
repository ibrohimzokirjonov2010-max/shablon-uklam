"use client";

import { useClinic } from "@/components/clinic-kit";
import { ClinicPatients } from "@/components/clinic-patients";
import { FoodHome, useFood } from "@/components/food-admin";
import { SalonHome, useSalon } from "@/components/salon-admin";
import { SitesPage } from "@/components/sites-list";
import { useAtir } from "@/components/atir-kit";
import { AtirSites } from "@/components/atir-sites";

function Other() {
  // Kafe egasi kabinetga kirganda avval restoran paneli ochiladi; saytlar ro'yxati alohida sahifada.
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodHome /> : salon ? <SalonHome /> : <SitesPage />;
}

export default function CabinetHome() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirSites /> : clinic ? <ClinicPatients /> : <Other />;
}
