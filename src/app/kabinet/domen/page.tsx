"use client";

import { Domains } from "@/components/domains";
import { Mine } from "@/components/studio-own";

export default function Page() {
  return <Mine own={<Domains />} sample={<Domains />} />;
}
