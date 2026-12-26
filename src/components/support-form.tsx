"use client";

import { useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { useApp } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";
import { cleanPhone, phoneField } from "@/lib/phone";
import { sendTicket } from "@/lib/support";

/** "Murojaat yuborish" of the public help page: goes to the team's inbox in /admin/murojaatlar. */
export function SupportForm() {
  const { account, own, slug } = useApp();
  const mine = account.name !== SAMPLE_OWNER;
  const [form, setForm] = useState<{ name?: string; phone?: string; text: string }>({ text: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ number: number; phone: string } | null>(null);
  const name = form.name ?? (mine ? account.name : "");
  const phone = form.phone ?? (mine ? account.phone : "");
  const box = "w-full rounded-[8px] border border-line bg-white px-4 text-base text-ink outline-none focus:border-primary";
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!name.trim()) return setError("Ismingizni yozing");
    if (!cleanPhone(phone)) return setError("Raqamni to'liq yozing: +998 90 123 45 67");
    if (!form.text.trim()) return setError("Savolingizni yozing");
    setError("");
    setBusy(true);
    const result = await sendTicket({ name, phone, text: form.text, slug: own ? slug : "" });
    setBusy(false);
    if (result.ok) setDone({ number: result.number, phone });
    else setError(result.text);
  };
  return (
    <section id="murojaat" className="mt-8 scroll-mt-24 rounded-[10px] bg-[#EEF1EE] p-5 text-[#14201A] sm:p-7">
      {done ? (
        <div role="status" className="py-4 text-center">
          <CircleCheck className="mx-auto size-12 text-[#16a34a]" />
          <h2 className="mt-3 dsp text-[29px] font-black leading-none">Murojaatingiz №{done.number} qabul qilindi</h2>
          <p className="mt-1 text-body">Javobni {done.phone} raqamiga beramiz.</p>
          <button type="button" onClick={() => { setDone(null); setForm({ text: "" }); }} className="mt-4 h-11 px-4 font-semibold text-primary">Yana yozish</button>
        </div>
      ) : (
        <form onSubmit={submit} onInput={() => setError("")} noValidate className="grid gap-3">
          <h2 className="dsp text-[29px] font-black leading-none">Javob topmadingizmi? Bizga yozing</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input aria-label="Ismingiz" autoComplete="name" placeholder="Ismingiz" value={name} onChange={(event) => setForm({ ...form, name: event.target.value })} className={`${box} h-12`} />
            <input aria-label="Telefon raqamingiz" autoComplete="tel" {...phoneField(phone, (value) => setForm((old) => ({ ...old, phone: value })))} className={`${box} h-12`} />
          </div>
          <textarea aria-label="Savolingiz" rows={4} maxLength={1000} placeholder="Savol yoki muammoni yozing" value={form.text} onChange={(event) => setForm({ ...form, text: event.target.value })} className={`${box} py-3`} />
          {error ? <p role="alert" className="font-medium text-[#b3142a]">{error}</p> : null}
          <button type="submit" disabled={busy} className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-primary px-6 text-base font-semibold text-white disabled:opacity-60 sm:w-fit"><Send className="size-5" />{busy ? "Yuborilmoqda..." : "Yuborish"}</button>
        </form>
      )}
    </section>
  );
}
