"use client";

import { PhoneOrders } from "@/components/shop-phone";
import { useApp } from "@/lib/data/store";
import { useClinic } from "@/components/clinic-kit";
import { ClinicVisits } from "@/components/clinic-visits";
import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonVisits } from "@/components/salon-calendar";
import { FoodOrders } from "@/components/food-orders";
import { OrdersScreen } from "@/components/studio-sales";
import { useAtir } from "@/components/atir-kit";
import { AtirOrders } from "@/components/atir-orders";

function Other() {
  const { own } = useApp();
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodOrders /> : salon ? <SalonVisits /> : own ? <><div className="md:hidden"><PhoneOrders /></div><div className="dense-ui max-md:hidden"><OrdersScreen /></div></> : <OrdersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirOrders /> : clinic ? <ClinicVisits /> : <Other />;
}
