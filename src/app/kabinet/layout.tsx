import { Suspense } from "react";
import { CabinetShell } from "@/components/cabinet";

export default function CabinetLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <CabinetShell><Suspense>{children}</Suspense></CabinetShell>
    </Suspense>
  );
}
