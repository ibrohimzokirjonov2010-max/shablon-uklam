"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, ExternalLink, Pencil } from "lucide-react";
import { CabinetShell } from "@/components/cabinet";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import { photos } from "@/lib/data/seed";

const visits = [320, 410, 380, 520, 480, 610, 590, 740, 700, 820, 900, 860, 980, 1100, 1040, 1200, 1280, 1400, 1500, 1460, 1600, 1720, 1680, 1840, 1900, 1860, 1980];

export default function SiteOverview() {
  const params = useParams<{ id: string }>();
  const { sites } = useApp();
  const site = sites.find((item) => item.id === params.id) ?? sites[0];
  const max = 2000;
  const rows = [
    ["4281", "Aziza K.", "3 ta mahsulot", 890000, "Bugun, 17:24", "Yangi", "blue"],
    ["4280", "Sardor M.", "1 ta mahsulot", 350000, "Bugun, 14:08", "Yetkazilmoqda", "purple"],
    ["4279", "Diyora T.", "2 ta mahsulot", 720000, "Bugun, 11:37", "Bajarildi", "green"],
    ["4278", "Bekzod R.", "4 ta mahsulot", 1240000, "Kecha, 20:15", "Bajarildi", "green"],
    ["4277", "Madina S.", "1 ta mahsulot", 390000, "Kecha, 18:02", "Bekor qilindi", "red"],
  ] as const;
  return (
    <CabinetShell>
      <div className="px-8 py-6">
        <div className="text-sm text-muted">← Saytlarim / <span className="text-ink">{site.name}</span></div>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <img src={photos.woman} alt="" className="size-14 rounded-2xl object-cover" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-ink">{site.name}</h1>
            <a className="text-sm text-primary" href={`/s/${site.slug}`}>{site.slug}.saytstudio.uz</a>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">Chop etilgan</span>
          <Link href={`/s/${site.slug}`} className="inline-flex h-11 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium"><ExternalLink className="size-4" /> Saytni ochish</Link>
          <Link href="/studio" className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white"><Pencil className="size-4" /> Tahrirlash</Link>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {[
            ["Bugungi buyurtmalar", "12", "+33%", "bg-sky-50", "#0060FF"],
            ["Tashriflar (7 kun)", "2 840", "+18%", "bg-violet-50", "#7c3aed"],
            ["Daromad (oy)", som(24750000), "+27%", "bg-emerald-50", "#16a34a"],
            ["Yangi mijozlar", "146", "+21%", "bg-amber-50", "#d97706"],
          ].map(([label, value, trend, bg, color]) => (
            <article key={label} className={`rounded-2xl p-4 ${bg}`}>
              <div className="text-xs text-muted">{label}</div>
              <div className="text-[26px] font-bold tracking-tight text-ink">{value}</div>
              <div className="text-xs font-medium text-success">{trend}</div>
              <svg viewBox="0 0 120 28" className="mt-1 h-7 w-full"><polyline fill="none" stroke={color} strokeWidth="2" points="0,22 20,18 40,20 60,12 80,14 100,8 120,6" /></svg>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_0.7fr]">
          <section className="rounded-2xl border border-line bg-white p-4">
            <div className="mb-2 flex justify-between font-semibold">Tashriflar dinamikasi (30 kun) <span className="text-xs font-normal text-muted">So&apos;nggi 30 kun</span></div>
            <svg viewBox="0 0 640 180" className="h-44 w-full">
              <polyline fill="rgba(0,96,255,0.12)" stroke="none" points={`10,170 ${visits.map((v, i) => `${10 + i * 24},${160 - (v / max) * 140}`).join(" ")} 10,170`} />
              <polyline fill="none" stroke="#0060FF" strokeWidth="2.5" points={visits.map((v, i) => `${10 + i * 24},${160 - (v / max) * 140}`).join(" ")} />
            </svg>
          </section>
          <section className="rounded-2xl border border-line bg-white p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold">Saytni to&apos;liq qiling</div>
                <p className="text-xs text-muted">Quyidagi amallarni bajaring.</p>
              </div>
              <span className="text-sm font-bold text-primary">75%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-full w-3/4 rounded-full bg-primary" /></div>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex gap-2"><Check className="size-4 text-success" /><span><b>Logo yuklang</b><span className="block text-xs text-muted">Brendni tanitish uchun logotip qo&apos;shilgan.</span></span></li>
              <li><b>Mahsulotlar qo&apos;shing</b><span className="block text-xs text-muted">3 / 10</span></li>
              <li><Link href="/studio/domen" className="font-medium">O&apos;z domeningizni ulang</Link><span className="block text-xs text-muted">Masalan: moda-uz.uz</span></li>
              <li><Link href="/kabinet/telegram" className="font-medium">Telegram&apos;ni ulang</Link></li>
            </ul>
          </section>
        </div>
        <section className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
          <div className="flex items-center justify-between px-4 py-3 font-semibold">Oxirgi buyurtmalar <Link href="/studio/buyurtmalar" className="text-sm font-medium text-primary">Barchasini ko&apos;rish →</Link></div>
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-muted"><tr>{["#", "Mijoz", "Mahsulotlar", "Summa", "Sana", "Holat"].map((h) => <th key={h} className="px-4 py-2">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-t border-line">
                  <td className="px-4 py-3">#{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td className="font-semibold">{som(row[3])}</td>
                  <td className="text-muted">{row[4]}</td>
                  <td><span className={`rounded-full px-2 py-0.5 text-xs ${row[6] === "blue" ? "bg-primary-soft text-primary" : row[6] === "green" ? "bg-emerald-50 text-emerald-700" : row[6] === "red" ? "bg-red-50 text-red-600" : "bg-violet-50 text-violet-700"}`}>{row[5]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </CabinetShell>
  );
}
