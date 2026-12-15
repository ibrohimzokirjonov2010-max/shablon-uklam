"use client";

import { useState } from "react";
import {
  Bell,
  Calendar,
  Check,
  ChevronLeft,
  CircleHelp,
  ExternalLink,
  Home,
  Laptop,
  Loader2,
  MapPin,
  Megaphone,
  Mic,
  Palette,
  Paperclip,
  Phone,
  Send,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Tag,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/logo";
import { cn } from "@/lib/cn";

const menu = [
  ["Bosh sahifa", Home],
  ["Buyurtmalar", ShoppingBag],
  ["Mahsulotlar", ShoppingCart],
  ["Mijozlar", Users],
  ["Marketing", Megaphone],
  ["Aksiyalar", Tag],
  ["Dizayn", Palette],
  ["Sozlamalar", Settings],
] as const;

function QrMark() {
  const n = 21;
  const finder = (x: number, y: number, fx: number, fy: number) =>
    x >= fx && x < fx + 7 && y >= fy && y < fy + 7 && (x === fx || y === fy || x === fx + 6 || y === fy + 6 || (x >= fx + 2 && x <= fx + 4 && y >= fy + 2 && y <= fy + 4));
  const cells = [];
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      const on = finder(x, y, 0, 0) || finder(x, y, 14, 0) || finder(x, y, 0, 14) || ((x * 3 + y * 5) % 4 === 0 && x > 8 && y > 8 && x < 20 && y < 20);
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0f172a" />);
    }
  }
  return (
    <span className="grid size-[92px] shrink-0 place-items-center rounded-lg bg-white p-1 ring-1 ring-line">
      <svg viewBox="0 0 21 21" className="size-[80px]">{cells}</svg>
    </span>
  );
}

function BlurredDesk() {
  return (
    <div className="flex h-full bg-[#eef3f8] text-ink">
      <aside className="flex w-[220px] shrink-0 flex-col border-r border-line bg-white px-3 py-3">
        <div className="px-1 pb-3"><Logo size={26} compact /></div>
        <div className="mb-2 flex items-center gap-2 rounded-xl border border-line px-2 py-2">
          <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary"><Store className="size-4" /></span>
          <div className="min-w-0 flex-1">
            <div className="text-[12px] font-semibold">ModaUZ</div>
            <div className="text-[10px] text-muted">modauz.uz</div>
          </div>
          <ExternalLink className="size-3 text-muted" />
        </div>
        {menu.map(([label, Icon]) => (
          <div key={label} className={cn("flex h-8 items-center gap-2 rounded-lg px-2 text-[12px]", label === "Sozlamalar" ? "bg-primary-soft font-semibold text-primary" : "text-body")}>
            <Icon className="size-3.5" />
            <span className="flex-1">{label}</span>
            {label === "Buyurtmalar" ? <span className="rounded-full bg-primary px-1.5 text-[10px] text-white">12</span> : null}
          </div>
        ))}
        <div className="mt-auto rounded-2xl bg-[#f3f7ff] p-3 text-[11px]">
          <div className="font-semibold">Biznes tarifi</div>
          <div className="text-muted">31.12.2026 gacha</div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-14 items-center gap-2 border-b border-line bg-white px-4">
          <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary"><Settings className="size-4" /></span>
          <div>
            <div className="text-sm font-semibold">Sozlamalar</div>
            <div className="text-[11px] text-muted">Do&apos;kon va bildirishnomalar</div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Bell className="size-4 text-muted" />
            <CircleHelp className="size-4 text-muted" />
            <span className="grid size-8 place-items-center rounded-full bg-primary text-xs font-semibold text-white">D</span>
            <span className="text-xs">Do&apos;kon egasi</span>
          </div>
        </div>
        <div className="grid gap-3 p-4">
          {["Umumiy", "Aloqa", "Yetkazib berish", "Telegram bildirishnoma"].map((item) => (
            <div key={item} className="h-16 rounded-2xl border border-line bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneChrome({ children, header }: { children: React.ReactNode; header: React.ReactNode }) {
  return (
    <div className="relative h-[800px] w-[372px] shrink-0 overflow-hidden rounded-[40px] border-[8px] border-[#111] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.18)]">
      <div className="absolute left-1/2 top-1.5 z-20 h-[22px] w-[104px] -translate-x-1/2 rounded-full bg-black" />
      {header}
      {children}
    </div>
  );
}

export default function TelegramPage() {
  const [linked, setLinked] = useState(false);
  const [ownerOn, setOwnerOn] = useState(true);
  const [operatorOn, setOperatorOn] = useState(true);
  const [decision, setDecision] = useState<"none" | "accept" | "call" | "cancel">("none");

  return (
    <div className="relative h-screen overflow-hidden bg-[#e7eef8]">
      <style>{`nextjs-portal{display:none!important}`}</style>
      <div className="absolute inset-y-0 left-0 w-[52%] overflow-hidden">
        <div className="pointer-events-none h-full blur-[1.5px]"><BlurredDesk /></div>
        <div className="absolute inset-0 bg-white/35" />
        <div className="absolute inset-0 flex items-center justify-center p-5">
          <div className="w-full max-w-[560px] rounded-[24px] bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
            <div className="flex items-start gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-primary text-white">
                <Send className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[18px] font-bold text-ink">Buyurtmalar Telegramga kelsin</div>
                <p className="text-[12px] leading-snug text-muted">Yangi buyurtmalar, to&apos;lovlar va muhim bildirishnomalarni Telegram orqali real vaqtda qabul qiling.</p>
              </div>
              <button className="grid size-8 place-items-center rounded-lg text-muted hover:bg-slate-50" aria-label="Yopish"><X className="size-4" /></button>
            </div>
            <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
              {[
                { n: "1", icon: <Laptop className="size-7 text-primary" />, text: "Tugmani bosing — Telegram ochiladi" },
                { n: "2", icon: <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-white">Start</span>, text: "Botda “Start” ni bosing" },
                { n: "3", icon: <span className="grid size-8 place-items-center rounded-full bg-emerald-500 text-white"><Check className="size-4" /></span>, text: "Tayyor! Test xabar keladi" },
              ].map((step, index) => (
                <div key={step.n} className="contents">
                  <div className="text-center">
                    <div className="relative mx-auto grid h-[78px] w-[92px] place-items-center rounded-2xl bg-[#f4f8ff] ring-1 ring-[#e1ebff]">
                      <span className="absolute left-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-white">{step.n}</span>
                      {index === 1 ? <Smartphone className="absolute size-8 text-primary/30" /> : null}
                      {step.icon}
                    </div>
                    <p className="mt-1.5 px-1 text-[10.5px] leading-tight text-body">{step.text}</p>
                  </div>
                  {index < 2 ? <span className="text-slate-300">→</span> : null}
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={() => setLinked(true)}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
              >
                <Send className="size-4" /> Telegramni ochish
              </button>
              <QrMark />
              <div className="w-[150px] text-[11px] leading-snug text-muted">
                <div className="font-semibold text-ink">Telefonda skaner qiling</div>
                Yoki havolani nusxa olib Telegramda oching.
              </div>
            </div>
            <div className={cn("mt-3 flex items-center gap-3 rounded-xl border border-line px-3 py-2", linked && "opacity-60")}>
              <span className="grid size-8 place-items-center rounded-full bg-slate-100 text-slate-500">
                {linked ? <Check className="size-4 text-success" /> : <Loader2 className="size-4 animate-spin" />}
              </span>
              <div>
                <div className="text-[13px] font-semibold text-ink">{linked ? "Tekshirildi" : "Kutilmoqda..."}</div>
                <div className="text-[11px] text-muted">Telegramda botrini ochib, “Start” tugmasini bosing.</div>
              </div>
            </div>
            <div className={cn("mt-2 flex items-center gap-3 rounded-xl bg-emerald-50 px-3 py-2 ring-1 ring-emerald-100", !linked && "opacity-100")}>
              <span className="grid size-8 place-items-center rounded-full bg-emerald-500 text-white"><Check className="size-4" /></span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-emerald-700">Ulandi ✓ — @moda_uz_admin</div>
                <div className="text-[11px] text-emerald-700/80">Endi yangi buyurtmalar Telegramga keladi.</div>
              </div>
              <button className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-primary ring-1 ring-emerald-200">Sozlamalarni ochish</button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 right-0 flex w-[48%] items-center justify-center gap-4">
        <PhoneChrome
          header={
            <div className="bg-white px-3 pb-2 pt-7">
              <div className="flex items-center justify-between text-[11px] font-semibold text-ink">
                <span>13:37</span>
                <span className="flex items-center gap-1 text-[10px]">▮▮▮ 5G <span className="inline-block h-2.5 w-5 rounded-[3px] border border-current p-px"><span className="block h-full w-3/4 bg-current" /></span></span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <ChevronLeft className="size-5 text-primary" />
                <span className="grid size-8 place-items-center rounded-full bg-primary text-white"><Calendar className="size-4" /></span>
                <div className="leading-tight">
                  <div className="text-[13px] font-semibold">ModaUZ Buyurtmalar</div>
                  <div className="text-[10px] text-muted">bot</div>
                </div>
              </div>
            </div>
          }
        >
          <div className="flex h-[calc(100%-92px)] flex-col bg-[#d7ebdd] px-3 pb-3 pt-2" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, rgba(255,255,255,.35) 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, rgba(255,255,255,.28) 0 2px, transparent 3px)" }}>
            <div className="mx-auto mb-2 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-slate-600">Bugun</div>
            <div className="rounded-2xl rounded-tl-md bg-white p-3 text-[12px] shadow-sm">
              <div className="flex items-center justify-between font-semibold text-ink">
                <span className="inline-flex items-center gap-1"><ShoppingBag className="size-3.5 text-primary" /> Yangi buyurtma!</span>
                <span className="text-[10px] font-medium text-muted">13:37</span>
              </div>
              <div className="mt-2 space-y-1 text-[11.5px] text-body">
                <div className="flex gap-1.5"><span className="text-muted">#</span> Buyurtma №: <b className="text-ink">#B-00456</b></div>
                <div className="flex gap-1.5"><Calendar className="mt-0.5 size-3 text-muted" /> Sana: 10.12.2026, 13:37</div>
                <div className="pt-1 font-medium text-ink">Mahsulotlar (2 ta):</div>
                <div>• Qora kechki ko&apos;ylak (M) × 1</div>
                <div>• Kurtka (L) × 1</div>
                <div className="pt-1 font-semibold text-ink">Jami: 780 000 so&apos;m</div>
                <div className="flex gap-1.5"><MapPin className="mt-0.5 size-3 shrink-0 text-muted" /> Manzil: Toshkent, Yunusobod tumani, Ahmad Donish ko&apos;chasi, 12-uy</div>
                <div>To&apos;lov: Naqd (yetkazib berishda)</div>
              </div>
            </div>
            <div className="mt-2 space-y-1.5">
              <button onClick={() => setDecision("accept")} className={cn("flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-[13px] font-semibold text-white", decision === "accept" ? "bg-emerald-700" : "bg-emerald-500")}>
                <Check className="size-4" /> Qabul qilish
              </button>
              <button onClick={() => setDecision("call")} className={cn("flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-white text-[13px] font-semibold text-ink ring-1 ring-black/5", decision === "call" && "ring-primary")}>
                <Phone className="size-4 text-primary" /> Qo&apos;ng&apos;iroq
              </button>
              <button onClick={() => setDecision("cancel")} className={cn("flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-rose-50 text-[13px] font-semibold text-rose-600", decision === "cancel" && "ring-2 ring-rose-300")}>
                <X className="size-4" /> Bekor qilish
              </button>
            </div>
            <div className="mt-auto flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[12px] text-muted shadow-sm">
              <Paperclip className="size-4" />
              <span className="flex-1">Xabar yozing...</span>
              <Mic className="size-4" />
            </div>
          </div>
        </PhoneChrome>

        <PhoneChrome
          header={
            <div className="bg-white px-3 pb-2 pt-7">
              <div className="flex items-center justify-between text-[11px] font-semibold text-ink">
                <span>13:37</span>
                <span className="flex items-center gap-1 text-[10px]">▮▮▮ 5G <span className="inline-block h-2.5 w-5 rounded-[3px] border border-current p-px"><span className="block h-full w-3/4 bg-current" /></span></span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <ChevronLeft className="size-5 text-ink" />
                <LogoMark size={26} />
                <span className="flex-1 text-[14px] font-semibold">Sayt Studio</span>
                <span className="rounded-lg bg-primary px-2.5 py-1 text-[12px] font-semibold text-white">Saqlash</span>
              </div>
            </div>
          }
        >
          <div className="flex h-[calc(100%-92px)] flex-col bg-[#f6f8fb] px-3 py-3">
            <div className="flex items-start gap-2">
              <span className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary"><Send className="size-4" /></span>
              <div>
                <div className="text-[16px] font-bold text-ink">Kimlarga yuborilsin?</div>
                <p className="text-[11px] text-muted">Yangi buyurtma xabarlari qaysi odamlarga yuborilishini tanlang.</p>
              </div>
            </div>
            {[
              { key: "owner", letter: "D", name: "Do'kon egasi", phone: "+998 91 123 45 67", role: "Egasi", on: ownerOn, set: setOwnerOn },
              { key: "op", letter: "O", name: "Operator", phone: "+998 90 765 43 21", role: "Operator", on: operatorOn, set: setOperatorOn },
            ].map((person) => (
              <div key={person.key} className="mt-3 flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-sm">
                <span className="grid size-9 place-items-center rounded-full bg-slate-100 text-sm font-semibold text-ink">{person.letter}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-ink">{person.name}</div>
                  <div className="text-[11px] text-muted">{person.phone}</div>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">{person.role}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={person.on}
                  onClick={() => person.set(!person.on)}
                  className={cn("relative h-6 w-10 rounded-full transition", person.on ? "bg-primary" : "bg-slate-200")}
                >
                  <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow transition", person.on ? "left-[18px]" : "left-0.5")} />
                </button>
              </div>
            ))}
            <button className="mt-3 flex h-10 items-center justify-center gap-1.5 rounded-xl border border-dashed border-primary/40 text-[13px] font-semibold text-primary">
              <UserPlus className="size-4" /> Yana odam qo&apos;shish
            </button>
            <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white px-3 py-3 shadow-sm">
              <span className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary"><Users className="size-4" /></span>
              <div>
                <div className="text-[13px] font-semibold text-ink">Guruhga ulash</div>
                <div className="text-[11px] text-muted">Barcha xabarlar Telegram guruhiga keladi.</div>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-2 text-[11px] text-muted">
              <Sparkles className="size-3.5 text-primary" />
              {ownerOn || operatorOn ? "Tanlangan odamlarga xabar ketadi." : "Hech kim tanlanmagan."}
            </div>
          </div>
        </PhoneChrome>
      </div>
    </div>
  );
}
