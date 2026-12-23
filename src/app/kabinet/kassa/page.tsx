"use client";

import { useAtir } from "@/components/atir-kit";
import { AtirKassa } from "@/components/atir-kassa";
import { AtirOnly } from "@/components/atir-only";

export default function Page() {
  // Do'kon kassasi: atir do'koni egasi oflayn savdoni shu yerda qiladi.
  return useAtir() ? <AtirKassa /> : <AtirOnly name="Kassa" />;
}
