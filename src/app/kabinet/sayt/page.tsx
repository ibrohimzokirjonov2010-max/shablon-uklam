"use client";

import { useClinic, useFood, useSalon } from "@/lib/family";
import Link from "next/link";
import { later } from "@/lib/later";

const ClinicSitePeople = later(() => import("@/components/clinic-site").then((part) => part.ClinicSitePeople));
const FoodSite = later(() => import("@/components/food-site").then((part) => part.FoodSite));
const SalonSettings = later(() => import("@/components/salon-settings").then((part) => part.SalonSettings));

export default function Page() {
  const [food, salon, clinic] = [useFood(), useSalon(), useClinic()];
  if (clinic) return <ClinicSitePeople />;
  if (food) return <FoodSite />;
  if (salon) return <SalonSettings />;
  return <div className="grid min-h-[60vh] place-items-center p-6 text-center text-[17px] text-body"><Link href="/studio" className="font-semibold text-primary">Sayt muharririni ochish</Link></div>;
}
