"use client";

import Link from "next/link";
import { useClinic } from "@/components/clinic-kit";
import { ClinicSitePeople } from "@/components/clinic-site";
import { useFood } from "@/components/food-admin";
import { FoodSite } from "@/components/food-site";
import { useSalon } from "@/components/salon-admin";
import { SalonSettings } from "@/components/salon-settings";

export default function Page() {
  const [food, salon, clinic] = [useFood(), useSalon(), useClinic()];
  if (clinic) return <ClinicSitePeople />;
  if (food) return <FoodSite />;
  if (salon) return <SalonSettings />;
  return <div className="grid min-h-[60vh] place-items-center p-6 text-center text-[17px] text-body"><Link href="/studio" className="font-semibold text-primary">Sayt muharririni ochish</Link></div>;
}
