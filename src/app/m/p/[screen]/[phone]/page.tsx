"use client";

import { useParams } from "next/navigation";
import { Suspense } from "react";
import { FullPhone } from "@/components/device";
import { phoneMap } from "@/components/phones";

function PhoneRoute() {
  const params = useParams<{ screen: string; phone: string }>();
  const Screen = phoneMap[params.screen]?.[params.phone];
  if (!Screen) return <div className="p-6">Bu holat yo&apos;q.</div>;
  return (
    <FullPhone>
      <Screen />
    </FullPhone>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <PhoneRoute />
    </Suspense>
  );
}
