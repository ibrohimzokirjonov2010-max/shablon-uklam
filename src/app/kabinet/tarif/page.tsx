"use client";

import { PanelBilling } from "@/components/pricing";
import { Mine } from "@/components/studio-own";
import { BillingScreen } from "@/components/studio-account";

export default function Page() {
  return <Mine own={<PanelBilling />} sample={<BillingScreen />} />;
}
