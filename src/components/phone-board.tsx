"use client";

import { DesignBoard, PhoneFrame } from "./device";
import { boardCaptions, boardHeight, extraCaption, phoneMap } from "./phones";

/** Three phones side by side, the way the design sheets show them. */
export function PhoneBoard({ id }: { id: string }) {
  const phones = phoneMap[id];
  const captions = boardCaptions[id] ?? [];
  if (!phones) return <div className="p-8">Bu ekran uchun telefon doskasi yo‘q.</div>;
  const wide = ["31", "32", "50"].includes(id);
  return (
    <DesignBoard gap={wide ? 69 : 29} zoom={wide ? 1.077 : 1.1}>
      {(["1", "2", "3"] as const).map((key, index) => {
        const Screen = phones[key];
        return Screen ? <PhoneFrame key={key} height={boardHeight[id]} caption={extraCaption(id, index) ?? (captions[index] || undefined)}><Screen /></PhoneFrame> : null;
      })}
    </DesignBoard>
  );
}
