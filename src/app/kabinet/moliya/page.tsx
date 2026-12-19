"use client";

import Link from "next/link";
import { useFood } from "@/components/food-admin";
import { FoodMoney } from "@/components/food-money";

export default function Page() {
  if (useFood()) return <FoodMoney />;
  return <div className="grid min-h-[60vh] place-items-center p-6 text-center text-[17px] text-body"><span>Moliya hozircha kafe va fast-food saytlarida bor.<Link href="/kabinet/analitika" className="mt-4 block font-semibold text-primary">Analitikani ochish</Link></span></div>;
}
