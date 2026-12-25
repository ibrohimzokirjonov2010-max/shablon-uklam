"use client";

import { useAtir, useFood, useShopPanel } from "@/lib/family";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { later } from "@/lib/later";

const ShopHelp = later(() => import("@/components/shop-help").then((part) => part.ShopHelp));
const AtirHelp = later(() => import("@/components/atir-account").then((part) => part.AtirHelp));
const HelpScreen = later(() => import("@/components/studio-publish").then((part) => part.HelpScreen));

export default function Page() {
  const [atir, food, { own }] = [useAtir(), useFood(), useApp()];
  const shop = useShopPanel();
  return atir ? <AtirHelp /> : own ? <div className={cn(!shop && "help-own", food && "p-4")}><ShopHelp /></div> : <HelpScreen />;
}
