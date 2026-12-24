"use client";

import { useEffect, useRef, useState } from "react";

type Gis = { accounts: { id: { initialize: (options: Record<string, unknown>) => void; renderButton: (box: HTMLElement, options: Record<string, unknown>) => void } } };
declare global { interface Window { google?: Gis } }
const SRC = "https://accounts.google.com/gsi/client";

let loading: Promise<Gis | null> | null = null;
const loadGoogle = () => (loading ??= new Promise((resolve) => {
  if (window.google?.accounts?.id) { resolve(window.google); return; }
  const script = document.createElement("script");
  script.src = SRC;
  script.async = true;
  script.onload = () => resolve(window.google ?? null);
  script.onerror = () => { loading = null; script.remove(); resolve(null); };
  document.head.appendChild(script);
}));

/** Google does not let people sign in inside the browsers of these apps. */
export const inApp = () => /Instagram|FBAN|FBAV|FB_IAB|Telegram|TikTok|musical_ly|; wv\)/i.test(navigator.userAgent) || "TelegramWebviewProxy" in window;

/** Google's own sign-in button; `done` gets the token to be checked on the server. */
export function GoogleButton({ id, register, done }: { id: string; register: boolean; done: (credential: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const run = useRef(done);
  useEffect(() => { run.current = done; });
  useEffect(() => {
    let alive = true;
    void loadGoogle().then((google) => {
      const place = box.current;
      if (!alive || !place) return;
      if (!google) { setFailed(true); return; }
      google.accounts.id.initialize({ client_id: id, callback: (answer: { credential?: string }) => { if (answer.credential) run.current(answer.credential); } });
      place.innerHTML = "";
      google.accounts.id.renderButton(place, { type: "standard", theme: "outline", size: "large", shape: "rectangular", logo_alignment: "center", text: register ? "signup_with" : "signin_with", locale: "uz", width: Math.min(400, Math.floor(place.clientWidth)) });
    });
    return () => { alive = false; };
  }, [id, register]);
  return failed ? <p role="alert" className="text-[15px] font-semibold text-[#B3261E]">Google ochilmadi. Internetni tekshirib, sahifani yangilang.</p> : <div ref={box} className="flex min-h-[44px] justify-center [color-scheme:light]" />;
}
