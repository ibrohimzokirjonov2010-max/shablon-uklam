"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, ChevronDown, ChevronRight, ExternalLink, MoreHorizontal, Pencil, ShoppingBag, TrendingUp, Truck, Users, Eye, X } from "lucide-react";
import { CabinetShell } from "@/components/cabinet";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";

const visits = [420, 480, 460, 610, 540, 700, 680, 820, 760, 980, 1100, 1040, 1280, 1400, 1320, 1480, 1600, 1540, 1720, 1800, 1760, 1900];

const rows = [
  ["4281", "AK", "Aziza K.", "3 ta mahsulot", 890000, "Bugun, 17:24", "Yangi", "blue"],
  ["4280", "SM", "Sardor M.", "1 ta mahsulot", 350000, "Bugun, 14:08", "Yetkazilmoqda", "purple"],
  ["4279", "DT", "Diyora T.", "2 ta mahsulot", 720000, "Bugun, 11:37", "Bajarildi", "green"],
  ["4278", "BR", "Bekzod R.", "4 ta mahsulot", 1240000, "Kecha, 20:15", "Bajarildi", "green"],
  ["4277", "MS", "Madina S.", "1 ta mahsulot", 390000, "Kecha, 18:02", "Bekor qilindi", "red"],
] as const;

export default function SiteOverview() {
  const params = useParams<{ id: string }>();
  const { sites, toast } = useApp();
  const site = sites.find((item) => item.id === params.id) ?? sites[0];
  const max = 2000;
  const line = visits.map((value, index) => `${16 + index * 28},${168 - (value / max) * 140}`).join(" ");
  return (
    <CabinetShell>
      <div className="px-6 py-5">
        <div className="text-sm text-muted">← Saytlarim / <span className="text-ink">{site.name}</span></div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="flex h-14 w-20 overflow-hidden rounded-xl">
            <div className="w-1/2 bg-cover bg-center" style={{ backgroundImage: "url(/photos/man.jpg)" }} />
            <div className="w-1/2 bg-cover bg-center" style={{ backgroundImage: "url(/photos/woman.jpg)" }} />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-[22px] font-bold text-ink">{site.name}</h1>
            <a className="text-sm text-primary" href={`/s/${site.slug}`}>{site.slug}.saytstudio.uz</a>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">Chop etilgan</span>
          <Link href={`/s/${site.slug}`} className="inline-flex h-10 items-center gap-2 rounded-xl border bg-white px-3 text-sm font-medium"><ExternalLink className="size-4" /> Saytni ochish</Link>
          <Link href="/studio" className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white"><Pencil className="size-4" /> Tahrirlash</Link>
          <button aria-label="Yana" onClick={() => toast("info", "Sayt amallari")} className="grid size-10 place-items-center rounded-xl border bg-white"><MoreHorizontal className="size-4" /></button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {[
            { label: "Bugungi buyurtmalar", value: "12", trend: "+33%", cmp: "o'tgan haftaga nisbatan", bg: "bg-sky-50", color: "#0060FF", Icon: ShoppingBag },
            { label: "Tashriflar (7 kun)", value: "2 840", trend: "+18%", cmp: "o'tgan haftaga nisbatan", bg: "bg-violet-50", color: "#7c3aed", Icon: Eye },
            { label: "Daromad (oy)", value: som(24750000), trend: "+27%", cmp: "o'tgan oyga nisbatan", bg: "bg-emerald-50", color: "#16a34a", Icon: TrendingUp },
            { label: "Yangi mijozlar", value: "146", trend: "+21%", cmp: "o'tgan oyga nisbatan", bg: "bg-amber-50", color: "#d97706", Icon: Users },
          ].map(({ label, value, trend, cmp, bg, color, Icon }) => (
            <article key={label} className={`rounded-2xl p-4 ${bg}`}>
              <div className="flex items-center justify-between text-xs text-muted">
                {label}
                <span className="grid size-8 place-items-center rounded-xl bg-white shadow-sm"><Icon className="size-4" style={{ color }} /></span>
              </div>
              <div className="mt-1 text-[26px] font-bold leading-none tracking-tight text-ink">{value}</div>
              <div className="mt-1 flex items-center gap-1 text-xs font-medium text-success">
                <TrendingUp className="size-3" /> {trend}
                <span className="font-normal text-muted">{cmp}</span>
              </div>
              <svg viewBox="0 0 120 28" className="mt-2 h-7 w-full"><polyline fill="none" stroke={String(color)} strokeWidth="2" points="0,22 20,18 40,20 60,12 80,14 100,8 120,6" /></svg>
            </article>
          ))}
        </div>
        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1.45fr_0.7fr]">
          <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-white p-4">
            <div className="mb-2 flex items-center justify-between">
              <div className="font-semibold">Tashriflar dinamikasi (30 kun)</div>
              <button className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs text-muted" onClick={() => toast("info", "So'nggi 30 kun")}>So&apos;nggi 30 kun <ChevronDown className="size-3" /></button>
            </div>
            <div className="relative">
              <div className="absolute right-16 top-6 rounded-lg border bg-white px-2 py-1 text-[11px] shadow-sm">28-oktabr<br /><b>1 480 tashrif</b></div>
              <svg viewBox="0 0 640 190" className="h-48 w-full">
                {[0, 500, 1000, 1500, 2000].map((tick, index) => (
                  <g key={tick}>
                    <line x1="36" x2="630" y1={168 - index * 35} y2={168 - index * 35} stroke="#e8eef5" />
                    <text x="0" y={172 - index * 35} fontSize="11" fill="#94a3b8">{tick === 0 ? "0" : tick >= 1000 ? `${tick / 1000} 000` : tick}</text>
                  </g>
                ))}
                <polyline fill="none" stroke="#0060FF" strokeWidth="2.5" points={line} />
                <circle cx="460" cy="64" r="4" fill="#0060FF" />
              </svg>
            </div>
          </section>
          <section className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex items-center justify-between px-4 py-3 font-semibold">Oxirgi buyurtmalar <Link href="/studio/buyurtmalar" className="text-sm font-medium text-primary">Barchasini ko&apos;rish →</Link></div>
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-muted"><tr>{["#", "Mijoz", "Mahsulotlar", "Summa", "Sana", "Holat"].map((head) => <th key={head} className="px-3 py-2">{head}</th>)}</tr></thead>
              <tbody>
                {rows.map((row) => {
                  const tone = row[7];
                  const StatusIcon = tone === "green" ? Check : tone === "red" ? X : tone === "purple" ? Truck : Eye;
                  return (
                    <tr key={row[0]} className="border-t border-line">
                      <td className="px-3 py-2.5 text-muted">#{row[0]}</td>
                      <td>
                        <span className="inline-flex items-center gap-2">
                          <span className="grid size-7 place-items-center rounded-full bg-primary-soft text-[10px] font-semibold text-primary">{row[1]}</span>
                          {row[2]}
                        </span>
                      </td>
                      <td>{row[3]}</td>
                      <td className="font-semibold">{som(row[4])}</td>
                      <td className="text-muted">{row[5]}</td>
                      <td>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${tone === "blue" ? "bg-primary-soft text-primary" : tone === "green" ? "bg-emerald-50 text-emerald-700" : tone === "red" ? "bg-red-50 text-red-600" : "bg-violet-50 text-violet-700"}`}>
                          <StatusIcon className="size-3" /> {row[6]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
          </div>
          <section className="rounded-2xl border border-line bg-white p-4">
            <div className="font-semibold">Saytni to&apos;liq qiling</div>
            <p className="text-xs text-muted">Saytingizni maksimal natija olish uchun quyidagi amallarni bajaring.</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-3/4 rounded-full bg-primary" /></div>
              <span className="text-sm font-bold text-primary">75%</span>
            </div>
            <ul className="mt-3 space-y-3 text-sm">
              {[
                ["Logo yuklang", "Brendni tanitish uchun logotip qo'shilgan.", true],
                ["Mahsulotlar qo'shing", "Hozircha 3 ta mahsulot qo'shilgan. 3 / 10", false],
                ["O'z domeningizni ulang", "Masalan: moda-uz.uz", false],
                ["Telegram'ni ulang", "Buyurtmalar haqida xabarnoma qabul qiling.", false],
              ].map(([title, text, done]) => (
                <li key={String(title)} className="flex items-center gap-2">
                  <span className={`grid size-5 shrink-0 place-items-center rounded-full ${done ? "bg-emerald-500 text-white" : "border border-slate-300"}`}>{done ? <Check className="size-3" /> : null}</span>
                  <span className="min-w-0 flex-1">
                    <b className="font-medium">{title}</b>
                    <span className="block text-xs text-muted">{text}</span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-muted" />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </CabinetShell>
  );
}
