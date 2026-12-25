import { Suspense } from "react";
import { PanelHints } from "@/components/push";
import { LogoMark } from "@/components/logo";
import { CabinetShell } from "@/components/cabinet";

/** While the panel's own files are on the way. */
const Opening = () => <div role="status" aria-label="Panel ochilmoqda" className="grid min-h-[calc(100dvh/var(--ui,1))] place-items-center"><span className="ss-ochil"><LogoMark size={76} /></span></div>;

export default function CabinetLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<Opening />}>
      <CabinetShell><Suspense>{children}</Suspense><PanelHints /></CabinetShell>
    </Suspense>
  );
}
