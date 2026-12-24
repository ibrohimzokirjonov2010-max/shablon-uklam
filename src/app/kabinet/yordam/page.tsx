"use client";

import { HelpScreen } from "@/components/studio-publish";
import { ShopHelp } from "@/components/shop-help";
import { useShopPanel } from "@/lib/shop-panel";
import { useAtir } from "@/components/atir-kit";
import { AtirHelp } from "@/components/atir-account";

export default function Page() {
  const [atir, shop] = [useAtir(), useShopPanel()];
  return atir ? <AtirHelp /> : shop ? <ShopHelp /> : <HelpScreen />;
}
