"use client";

import { useAtir } from "@/components/atir-kit";
import { AtirStock } from "@/components/atir-stock";
import { AtirOnly } from "@/components/atir-only";

export default function Page() {
  // Ombor: do'kon va sayt uchun bitta qoldiq.
  return useAtir() ? <AtirStock /> : <AtirOnly name="Ombor" />;
}
