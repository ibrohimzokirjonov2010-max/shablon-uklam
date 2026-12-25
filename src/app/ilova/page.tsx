import type { Metadata } from "next";
import { InstallPage } from "@/components/install";
import { MarketingShell } from "@/components/marketing";

export const metadata: Metadata = { title: "Ilovani o'rnatish: Sayt Studio", description: "Sayt Studio'ni telefon yoki kompyuteringizga ilova qilib o'rnating." };
export default function Page() { return <MarketingShell><InstallPage /></MarketingShell>; }
