"use client";

import Link from "next/link";
import { useFood } from "@/components/food-admin";
import { FoodSite } from "@/components/food-site";

export default function Page() {
  if (useFood()) return <FoodSite />;
  return <div className="grid min-h-[60vh] place-items-center p-6 text-center text-[17px] text-body"><Link href="/studio" className="font-semibold text-primary">Sayt muharririni ochish</Link></div>;
}
