"use client";

import { useFood, useSalon } from "@/lib/family";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { later } from "@/components/parts";

const SalonSettings = later("salon-settings", "SalonSettings");
const OrdersScreen = later("studio-sales", "OrdersScreen");

/** Fast food panelida «Xodimlar» bo'limi yo'q: eski havola bosh sahifaga olib boradi. */
function ToHome() {
  const router = useRouter();
  useEffect(() => { router.replace("/kabinet"); }, [router]);
  return null;
}

export default function Page() {
  const [food, salon] = [useFood(), useSalon()];
  return food ? <ToHome /> : salon ? <SalonSettings /> : <OrdersScreen />;
}
