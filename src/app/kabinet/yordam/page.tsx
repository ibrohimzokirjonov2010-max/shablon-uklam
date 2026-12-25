"use client";

import { useAtir, useFood, useShopPanel } from "@/lib/family";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { later } from "@/components/parts";

const ShopHelp = later("shop-help", "ShopHelp");
const AtirHelp = later("atir-account", "AtirHelp");
const HelpScreen = later("studio-publish", "HelpScreen");

export default function Page() {
  const [atir, food, { own }] = [useAtir(), useFood(), useApp()];
  const shop = useShopPanel();
  return atir ? <AtirHelp /> : own ? <div className={cn(!shop && "help-own", food && "p-4")}><ShopHelp /></div> : <HelpScreen />;
}
