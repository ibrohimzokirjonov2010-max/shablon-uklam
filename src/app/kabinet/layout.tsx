import { Suspense } from "react";
import { PanelHints } from "@/components/push";
import { CabinetShell } from "@/components/cabinet";

export default function CabinetLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <CabinetShell><Suspense>{children}</Suspense><PanelHints /></CabinetShell>
    </Suspense>
  );
}
