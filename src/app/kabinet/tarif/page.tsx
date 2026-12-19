"use client";

import { Mine, OwnBilling } from "@/components/studio-own";
import { BillingScreen } from "@/components/studio-account";

export default function Page() {
  return <Mine own={<OwnBilling />} sample={<BillingScreen />} />;
}
