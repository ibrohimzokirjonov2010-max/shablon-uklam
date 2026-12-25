"use client";

import { useAtir, useClinic, useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/lib/later";

const ShopOrders = later(() => import("@/components/shop-orders").then((part) => part.ShopOrders));
const ClinicVisits = later(() => import("@/components/clinic-visits").then((part) => part.ClinicVisits));
const SalonVisits = later(() => import("@/components/salon-calendar").then((part) => part.SalonVisits));
const FoodOrders = later(() => import("@/components/food-orders").then((part) => part.FoodOrders));
const OrdersScreen = later(() => import("@/components/studio-sales").then((part) => part.OrdersScreen));
const AtirOrders = later(() => import("@/components/atir-orders").then((part) => part.AtirOrders));

function Other() {
  const shop = useShopPanel();
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodOrders /> : salon ? <SalonVisits /> : shop ? <ShopOrders /> : <OrdersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirOrders /> : clinic ? <ClinicVisits /> : <Other />;
}
