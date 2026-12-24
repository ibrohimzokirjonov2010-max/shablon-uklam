"use client";

import { ShopHelp } from "@/components/shop-help";
import { useFood } from "@/components/food-admin";
import { useAtir } from "@/components/atir-kit";
import { AtirHelp } from "@/components/atir-account";
import { cn } from "@/lib/cn";
import { useShopPanel } from "@/lib/shop-panel";
import { useApp } from "@/lib/data/store";
import { HelpScreen } from "@/components/studio-publish";

export default function Page() {
  const [atir, food, { own }] = [useAtir(), useFood(), useApp()];
  const shop = useShopPanel();
  return atir ? <AtirHelp /> : own ? <div className={cn(!shop && "help-own", food && "p-4")}><ShopHelp /></div> : <HelpScreen />;
}
