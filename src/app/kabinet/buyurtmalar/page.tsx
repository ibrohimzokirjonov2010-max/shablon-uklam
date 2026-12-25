"use client";

import { useAtir, useClinic, useFood, useSalon, useShopPanel } from "@/lib/family";
import { later } from "@/components/parts";

const ShopOrders = later("shop-orders", "ShopOrders");
const ClinicVisits = later("clinic-visits", "ClinicVisits");
const SalonVisits = later("salon-calendar", "SalonVisits");
const FoodOrders = later("food-orders", "FoodOrders");
const OrdersScreen = later("studio-sales", "OrdersScreen");
const AtirOrders = later("atir-orders", "AtirOrders");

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
