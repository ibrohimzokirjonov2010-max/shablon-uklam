"use client";

import { useAtir, useFood, useSalon, useShopPanel } from "@/lib/family";
import { Mine } from "@/components/studio-own";
import { later } from "@/lib/later";

const SalonStats = later(() => import("@/components/salon-stats").then((part) => part.SalonStats));
const FoodStats = later(() => import("@/components/food-stats").then((part) => part.FoodStats));
const OwnAnalytics = later(() => import("@/components/studio-own").then((part) => part.OwnAnalytics));
const AnalyticsScreen = later(() => import("@/components/studio-sales").then((part) => part.AnalyticsScreen));
const ShopStats = later(() => import("@/components/shop-stats").then((part) => part.ShopStats));
const AtirStats = later(() => import("@/components/atir-stats").then((part) => part.AtirStats));

export default function Page() {
  const [food, salon, atir, shop] = [useFood(), useSalon(), useAtir(), useShopPanel()];
  return atir ? <AtirStats /> : food ? <FoodStats /> : salon ? <SalonStats /> : shop ? <ShopStats /> : <Mine own={<OwnAnalytics />} sample={<AnalyticsScreen />} />;
}
