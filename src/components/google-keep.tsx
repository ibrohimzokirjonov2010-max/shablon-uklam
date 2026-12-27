"use client";

import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { GoogleMark, Spin } from "./auth-kit";
import { goToGoogle, inApp } from "@/lib/google-go";
import { cn } from "@/lib/cn";

/** An account opened with a phone number lives in one browser: tying it to Google opens the panel on any device. Shown until it is tied. */
export function GoogleKeep({ className }: { className?: string }) {
  const [id, setId] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let gone = false;
    void fetch("/api/kirish").then((response) => (response.ok ? response.json() : null)).catch(() => null).then((answer: { google?: string; me?: unknown } | null) => { if (!gone && answer?.google && !answer.me && !inApp()) setId(answer.google); });
    return () => { gone = true; };
  }, []);
  if (!id) return null;
  return (
    <div data-google-saqlash className={cn("flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[18px] bg-white p-4 text-[#14201A] ring-1 ring-[#14201A]/10", className)}>
      <ShieldCheck className="size-7 shrink-0 text-[#0B5A3C]" />
      <p className="min-w-[180px] flex-1 text-[17px] font-bold leading-snug">Panelingiz yo&apos;qolmasin.<span className="block text-[15.5px] font-medium">Google&apos;ga bog&apos;lang: telefon almashsa ham kirasiz.</span></p>
      <button type="button" disabled={busy} onClick={() => { setBusy(true); goToGoogle(id, false); }} className="inline-flex h-[50px] items-center gap-3 rounded-[12px] border-[1.5px] border-[#D0D9D5] bg-white px-5 text-[16.5px] font-bold hover:bg-[#FAFCFB]">{busy ? <Spin /> : <GoogleMark />}Bog&apos;lash</button>
    </div>
  );
}
