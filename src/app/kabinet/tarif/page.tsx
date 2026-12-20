"use client";

import { Mine, OwnBilling } from "@/components/studio-own";
import { BillingScreen } from "@/components/studio-account";
import { useAtir } from "@/components/atir-kit";
import { AtirTariff } from "@/components/atir-account";

export default function Page() {
  const atir = useAtir();
  return atir ? <AtirTariff /> : <Mine own={<OwnBilling />} sample={<BillingScreen />} />;
}
