"use client";

import { KlubTrial } from "@/components/klub-trial";
import { AdminTest } from "@/components/wizard-after";
import { useKlub } from "@/lib/family";

export default function Page() {
  return useKlub() ? <KlubTrial /> : <AdminTest />;
}
