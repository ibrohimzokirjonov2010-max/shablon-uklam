"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Monitor, ShieldCheck } from "lucide-react";
import { AfterShell } from "./wizard-after";
import { W, mainBtn, softBtn } from "./wizard-ui";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { browserApi, localKey, serverApi } from "@/lib/klub/browser";
import { klubOf, placeOf } from "@/lib/klub/catalog";
import type { Booking } from "@/lib/klub/core";
import { H, hourOf, isOpen, money, quote, seatIds, seatName } from "@/lib/klub/pricing";

/** The trial of a computer club: the owner takes a place as a visitor and confirms it as the admin. The very same bookings as on the site and the panel. */
const clock = (ms: number) => { const hour = hourOf(ms); return `${String(Math.floor(hour)).padStart(2, "0")}:${hour % 1 ? "30" : "00"}`; };
const NAME = "Sinov bron";

export function KlubTrial() {
  const app = useApp();
  const cat = useMemo(() => klubOf(app.style, app.products, placeOf(app.sections)), [app.style, app.products, app.sections]);
  const api = useMemo(() => (app.online && app.token ? serverApi(app.slug, app.token) : browserApi(() => cat!, localKey(app.slug), true)), [app.online, app.token, app.slug, cat]);
  const [hall, setHall] = useState(""), [picked, setPicked] = useState<number[]>([]), [busy, setBusy] = useState<number[]>([]), [made, setMade] = useState<Booking | null>(null), [error, setError] = useState(""), [turn, setTurn] = useState(0);
  const [start, setStart] = useState(0);
  const zone = cat?.zones.find((one) => one.id === hall) ?? cat?.zones[0], done = made?.status === "ok";
  const open = cat?.open;
  // The nearest half hour when the club is open.
  useEffect(() => { let at = Math.ceil(Date.now() / (H / 2)) * (H / 2); for (let step = 0; step < 96 && !isOpen(open, at, 1); step += 1) at += H / 2; const wait = window.setTimeout(() => setStart(at), 0); return () => window.clearTimeout(wait); }, [open]);
  const branch = zone?.branch;
  useEffect(() => { if (!start || !branch) return; let alive = true; void api(`busy?branch=${encodeURIComponent(branch)}&start=${start}&end=${start + H}`).then((answer) => { if (alive) setBusy((answer as { seats: number[] }).seats); }, () => {}); return () => { alive = false; }; }, [api, start, branch, turn]);
  if (!cat || !zone) return <AfterShell title="Bronni sinab ko'ring" sub="Avval kamida bitta zal qo'shing" back="/boshlash/sayt-tayyor" progress={55}><Link href="/kabinet/mahsulotlar" className={cn(mainBtn, "h-[54px] px-7 text-[18px]")}>Zal qo&apos;shish</Link></AfterShell>;
  const sum = quote(zone, start, 1).each * picked.length;
  const run = async (work: () => Promise<unknown>) => { setError(""); try { setMade((await work()) as Booking); setTurn((old) => old + 1); } catch { setError("Bo'lmadi. Boshqa joyni tanlab, qayta bosing."); setPicked([]); setTurn((old) => old + 1); } };
  const box = "rounded-[26px] border bg-white p-4 sm:p-5", head = "mb-4 flex w-fit items-center gap-2.5 rounded-[14px] bg-[#F1F6F4] px-4 py-2.5 text-[18px] font-extrabold leading-tight";
  return (
    <AfterShell title="Bronni sinab ko'ring" sub="Mijoz bo'lib joy band qiling, keyin uni tasdiqlang" back="/boshlash/sayt-tayyor" progress={done ? 70 : 55}>
      <div className="mb-5 hidden items-center gap-4 lg:flex">
        <span className="grid size-[56px] place-items-center rounded-[16px] text-white" style={{ background: "#0B5A3C" }}><ShieldCheck className="size-7" /></span>
        <div><h1 className="dsp text-[34px] font-black tracking-[-0.05em]">Bronni sinab ko&apos;ring</h1><p className="text-[17px] font-semibold" style={{ color: W.muted }}>Mijoz bo&apos;lib joy band qiling, keyin uni tasdiqlang.{app.online ? "" : " Sayt hali internetga chiqmagan."}</p></div>
      </div>
      {done ? (
        <div role="status" className="mb-5 rounded-[24px] border border-[#BFE8CC] bg-[#EAF8EF] p-5 text-center">
          <span className="mx-auto grid size-[64px] place-items-center rounded-full bg-[#16A34A] text-white"><Check className="size-9" strokeWidth={3} /></span>
          <div className="dsp mt-2 text-[28px] font-black tracking-[-0.04em] text-[#146C35]">Hammasi ishlayapti!</div>
          <p className="text-[16.5px] font-semibold" style={{ color: "#4A6B55" }}>Saytingizda ham xuddi shunday bo&apos;ladi: mijoz joyni tanlaydi, bron panelingizga tushadi.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link href="/boshlash/tarif" className={cn(mainBtn, "h-[54px] px-7 text-[18px]")}>Sayt turini tanlash <ArrowRight className="size-5" /></Link>
            <Link href="/kabinet" className={cn(softBtn, "h-[54px] px-6 text-[17px]")}><ExternalLink className="size-5" /> Panelda ko&apos;rish</Link>
          </div>
          <button type="button" onClick={() => { if (made) void api(`admin/bookings/${made.id}`, { status: "no" }).then(() => { setMade(null); setPicked([]); setTurn((old) => old + 1); app.toast("info", "Sinov broni bekor qilindi"); }, () => {}); }} className="mt-3 min-h-11 text-[14.5px] font-bold underline" style={{ color: W.muted }}>Sinov bronini bekor qilish</button>
        </div>
      ) : null}
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section className={box} style={{ borderColor: W.line }}>
          <h2 className={head}>1. Joy band qiling</h2>
          <div className="overflow-hidden rounded-[20px] bg-[#0E0C16] p-4 text-white">
            <div role="group" aria-label="Zal" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none]">{cat.zones.map((one) => <button key={one.id} type="button" aria-pressed={one.id === zone.id} onClick={() => { setHall(one.id); setPicked([]); }} className={cn("h-11 shrink-0 rounded-full px-4 text-[16px] font-bold", one.id === zone.id ? "bg-white text-[#141019]" : "bg-white/10")}>{one.name}</button>)}</div>
            <p className="flex justify-between gap-3 text-[16px] font-bold"><span>{start ? `${clock(start)} dan ${clock(start + H)} gacha` : "Bugun"}</span><span className="tabular-nums text-white/75">{money(zone.hour)} so&apos;m / soat</span></p>
            <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(54px,1fr))] gap-2">{seatIds(zone).slice(0, 40).map((seat) => { const taken = busy.includes(seat), on = picked.includes(seat); return <button key={seat} type="button" data-trial aria-pressed={on} disabled={taken} onClick={() => setPicked(on ? picked.filter((one) => one !== seat) : [...picked, seat].slice(-10))} className={cn("h-12 rounded-[14px] text-[16px] font-bold tabular-nums", taken ? "bg-[#1B1823] text-[#857E92] line-through" : on ? "bg-[#FF6A14] text-[#150A03]" : "bg-[#2C3570]")}>{seatName(zone, seat)}</button>; })}</div>
            {error ? <p role="alert" className="mt-3 text-[15.5px] font-bold text-[#FF9EA6]">{error}</p> : null}
            <button type="button" data-trial-send disabled={!picked.length || !start} onClick={() => void run(() => api("admin/desk", { zone: zone.id, seats: picked, hours: 1, start: Math.max(start, Date.now() + 120_000 - (Date.now() % 60_000)), name: NAME }).then((one) => api(`admin/bookings/${(one as Booking).id}`, { status: "new" })))} className="mt-4 h-[52px] w-full rounded-full bg-[#FF6A14] text-[17px] font-extrabold text-[#150A03] disabled:bg-[#383342] disabled:text-[#AAA3B6]">{picked.length ? `Band qilish: ${money(sum)} so'm` : "Xaritadan joyni bosing"}</button>
          </div>
        </section>
        <section className={cn(box, "lg:sticky lg:top-5")} style={{ borderColor: W.line }}>
          <h2 className={head}><Monitor className="size-5 shrink-0" style={{ color: W.primary }} />2. Panelda tasdiqlang</h2>
          {made && made.status !== "no" ? (
            <div data-trial-card className="rounded-[18px] border-2 p-4" style={{ borderColor: "#B5CDC2" }}>
              <div className="flex items-start justify-between gap-3"><div className="text-[19px] font-extrabold tabular-nums">{clock(made.start)}–{clock(made.end)}</div><div className="text-[14.5px] font-bold" style={{ color: W.muted }}>{made.code}</div></div>
              <p className="mt-1 text-[17px] font-bold">{cat.zones.find((one) => one.id === made.zone)?.name}, joy {made.seats.map((seat) => seatName(zone, seat)).join(", ")}</p>
              <p className="text-[16px] font-semibold tabular-nums" style={{ color: W.muted }}>{money(made.total)} so&apos;m</p>
              {done ? <p className="mt-3 flex items-center gap-2 font-extrabold text-[#15803D]"><Check className="size-5" strokeWidth={3} />Tasdiqlandi</p> : <button type="button" data-trial-next onClick={() => void run(() => api(`admin/bookings/${made.id}`, { status: "ok" }))} className="mt-3 flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] text-[17px] font-extrabold text-white hover:bg-[#126B33]"><Check className="size-5" strokeWidth={3} />Tasdiqlash</button>}
            </div>
          ) : <p className="rounded-[16px] bg-[#F7FAF9] p-5 text-[16px] font-semibold leading-snug" style={{ color: W.muted }}>Chapda joy tanlab, band qiling. Bron shu yerda chiqadi.</p>}
          <Link href={`/s/${app.slug}`} target="_blank" className={cn(softBtn, "mt-4 h-[50px] w-full text-[16.5px]")}><ExternalLink className="size-5" /> Saytni mijozdek ochish</Link>
        </section>
      </div>
    </AfterShell>
  );
}
