"use client";

import { HelpScreen } from "@/components/studio-publish";
import { useAtir } from "@/components/atir-kit";
import { AtirHelp } from "@/components/atir-account";

export default function Page() {
  return useAtir() ? <AtirHelp /> : <HelpScreen />;
}
