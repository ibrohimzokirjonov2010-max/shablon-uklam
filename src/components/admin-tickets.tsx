"use client";

import { useEffect, useState } from "react";
import { Headphones, Phone, RefreshCw } from "lucide-react";
import { AdminShell, Card, Pill } from "./admin-kit";
import { cn } from "@/lib/cn";
import { showPhone } from "@/lib/phone";

type State = "yangi" | "korilmoqda" | "javob" | "yopilgan";
type Row = { id: string; number: number; name: string; phone: string; subject: string; text: string; slug: string; state: State; answer: string; created_at: string };
const NAME: Record<State, [string, "blue" | "orange" | "green" | "gray"]> = { yangi: ["Yangi", "blue"], korilmoqda: ["Jarayonda", "orange"], javob: ["Javob berildi", "green"], yopilgan: ["Yopilgan", "gray"] };
const when = (value: string) => new Date(value).toLocaleString("uz-UZ", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });

/** The team's real inbox: what people sent from "Yordam" and from their panels. */
export function TeamTickets() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<State>("yangi");
  const [open, setOpen] = useState("");
  const [draft, setDraft] = useState("");
  const [again, setAgain] = useState(0);
  useEffect(() => {
    let alive = true;
    const load = () => fetch("/admin/api/murojaat").then(async (response) => {
      if (!alive) return;
      if (response.ok) { setRows((await response.json()).tickets); setError(""); }
      else setError(response.status === 503 ? "Baza ulanmagan." : "Murojaatlar o'qilmadi. Supabase'da saytstudio.sql faylini qayta ishga tushiring.");
    }).catch(() => { if (alive) setError("Internet yo'q, qayta urinib ko'ring."); });
    void load();
    const timer = window.setInterval(load, 30_000);
    return () => { alive = false; window.clearInterval(timer); };
  }, [again]);
  const shown = rows?.filter((row) => row.state === tab) ?? [];
  const one = shown.find((row) => row.id === open) ?? shown[0];
  const text = one && open === one.id ? draft : one?.answer ?? "";
  const save = async (state: State, answer?: string) => {
    if (!one) return;
    const response = await fetch("/admin/api/murojaat", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: one.id, state, answer }) }).catch(() => null);
    if (!response?.ok) { setError("Saqlanmadi, qayta bosing."); return; }
    setTab(state);
    setOpen(one.id);
    setDraft(answer ?? one.answer);
    setAgain((old) => old + 1);
  };
  const button = "h-[40px] rounded-[10px] px-4 text-[14px] font-semibold";
  return (
    <AdminShell icon={Headphones} title="Murojaatlar" subtitle="Yordam sahifasi va egalar panelidan kelgan savollar.">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(NAME) as State[]).map((state) => <button key={state} type="button" aria-pressed={tab === state} onClick={() => { setTab(state); setOpen(""); }} className={cn(button, tab === state ? "bg-primary text-white" : "border border-[#e3ebf9] bg-white text-ink")}>{NAME[state][0]} {rows ? rows.filter((row) => row.state === state).length : ""}</button>)}
        <button type="button" aria-label="Yangilash" onClick={() => setAgain((old) => old + 1)} className="grid size-[40px] place-items-center rounded-[10px] border border-[#e3ebf9] bg-white text-primary"><RefreshCw className="size-[18px]" /></button>
      </div>
      {error ? <p role="alert" className="rounded-[10px] bg-[#fdecee] px-4 py-3 text-[14px] font-medium text-[#a01525]">{error}</p> : null}
      <div className="grid items-start gap-2.5 lg:grid-cols-[360px_1fr]">
        <Card className="p-1.5">
          {shown.map((row) => (
            <button key={row.id} type="button" onClick={() => { setOpen(row.id); setDraft(row.answer); }} className={cn("mb-1 block w-full rounded-[11px] border px-3 py-2.5 text-left", one?.id === row.id ? "border-primary bg-[#f3f8ff]" : "border-[#e6edf8]")}>
              <span className="flex items-center justify-between gap-2 text-[14px] font-semibold text-ink"><span className="truncate">{row.name}</span><span className="shrink-0 text-[12px] font-normal text-body">{when(row.created_at)}</span></span>
              <span className="mt-0.5 block truncate text-[13px] text-body">№{row.number} · {row.subject || row.text}</span>
            </button>
          ))}
          {!shown.length ? <p className="px-4 py-14 text-center text-[14px] text-body">{rows ? "Bu bo'limda murojaat yo'q." : error ? "" : "O'qilmoqda..."}</p> : null}
        </Card>
        {one ? (
          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap items-center gap-3"><h2 className="text-[18px] font-bold text-ink">{one.name}, №{one.number}</h2><Pill tone={NAME[one.state][1]}>{NAME[one.state][0]}</Pill><a href={`tel:${one.phone}`} className="ml-auto inline-flex h-[40px] items-center gap-2 rounded-[10px] bg-[#e9f7ee] px-4 text-[14px] font-semibold text-[#0a7a38]"><Phone className="size-[17px]" />{showPhone(one.phone)}</a></div>
            {one.slug ? <a href={`/s/${one.slug}`} target="_blank" rel="noopener" className="block text-[14px] font-medium text-primary">Sayti: /s/{one.slug}</a> : null}
            {one.subject ? <p className="text-[15px] font-semibold text-ink">{one.subject}</p> : null}
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-ink">{one.text}</p>
            <label className="block text-[14px] font-semibold text-ink">Javob (egasining panelida ko&apos;rinadi)<textarea rows={4} maxLength={1000} value={text} onChange={(event) => { setOpen(one.id); setDraft(event.target.value); }} className="mt-1.5 w-full rounded-[11px] border border-[#cbd7ee] p-3 text-[14.5px] font-normal outline-none focus:border-primary" /></label>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={!text.trim()} onClick={() => void save("javob", text)} className={cn(button, "bg-primary text-white disabled:opacity-50")}>Javob berish</button>
              {one.state === "yangi" ? <button type="button" onClick={() => void save("korilmoqda")} className={cn(button, "border border-[#cbd7ee] text-ink")}>Jarayonga olish</button> : null}
              {one.state !== "yopilgan" ? <button type="button" onClick={() => void save("yopilgan")} className={cn(button, "border border-[#cbd7ee] text-ink")}>Yopish</button> : null}
            </div>
          </Card>
        ) : null}
      </div>
    </AdminShell>
  );
}
