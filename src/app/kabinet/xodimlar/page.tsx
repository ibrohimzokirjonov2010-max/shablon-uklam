"use client";

import { useFood, useSalon } from "@/lib/family";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { later } from "@/lib/later";

const SalonSettings = later(() => import("@/components/salon-settings").then((part) => part.SalonSettings));
const OrdersScreen = later(() => import("@/components/studio-sales").then((part) => part.OrdersScreen));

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
