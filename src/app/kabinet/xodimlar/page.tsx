"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonSettings } from "@/components/salon-settings";
import { OrdersScreen } from "@/components/studio-sales";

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
