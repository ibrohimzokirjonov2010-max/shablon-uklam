"use client";

import { useParams } from "next/navigation";
import { Suspense } from "react";
import { DesignBoard, PhoneFrame } from "@/components/device";
import { boardCaptions, extraCaption, phoneMap } from "@/components/phones";

function BoardRoute() {
  const params = useParams<{ id: string }>();
  const phones = phoneMap[params.id];
  const captions = boardCaptions[params.id] ?? ["1", "2", "3"];
  if (!phones) return <div className="p-8">Bu ekran uchun telefon doskasi yo&apos;q.</div>;
  return (
    <DesignBoard>
      {(["1", "2", "3"] as const).map((key, index) => {
        const Screen = phones[key];
        if (!Screen) return null;
        const rich = extraCaption(params.id, index);
        return (
          <PhoneFrame key={key} caption={rich ?? (captions[index] || undefined)}>
            <div className="h-full overflow-hidden">
              <Screen />
            </div>
          </PhoneFrame>
        );
      })}
    </DesignBoard>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <BoardRoute />
    </Suspense>
  );
}
