import { Suspense } from "react";
import { InstallHint } from "@/components/install";
import { CabinetShell } from "@/components/cabinet";

export default function CabinetLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <CabinetShell><Suspense>{children}</Suspense><InstallHint /></CabinetShell>
    </Suspense>
  );
}
