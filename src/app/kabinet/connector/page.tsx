"use client";

import { Connectors } from "@/components/connectors";
import { Mine } from "@/components/studio-own";

export default function Page() {
  return <Mine own={<Connectors />} sample={<Connectors />} />;
}
