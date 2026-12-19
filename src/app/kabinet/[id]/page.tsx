"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Coins,
  ExternalLink,
  Link2,
  MoreHorizontal,
  Pencil,
  Rocket,
  ShoppingCart,
  Truck,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { AreaChart, Sparkline } from "@/components/charts";
import { OwnOverview } from "@/components/studio-own";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";

const visits = [220, 420, 330, 500, 460, 690, 620, 780, 1000, 820, 730, 960, 1010, 1250, 1120, 1300, 1260, 1560, 1440, 1700, 1840, 1640, 1830];
const days = [1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25, 26, 27, 28, 28, 29, 30];

const rows = [
  { id: "4281", name: "Aziza K.", tone: "bg-violet-100 text-violet-700", items: "3 ta mahsulot", sum: 890000, time: "Bugun, 17:24", status: "Yangi" },
  { id: "4280", name: "Sardor M.", tone: "bg-sky-100 text-sky-700", items: "1 ta mahsulot", sum: 350000, time: "Bugun, 14:08", status: "Yetkazilmoqda" },
  { id: "4279", name: "Diyora T.", tone: "bg-orange-100 text-orange-700", items: "2 ta mahsulot", sum: 720000, time: "Bugun, 11:37", status: "Bajarildi" },
  { id: "4278", name: "Bekzod R.", tone: "bg-emerald-100 text-emerald-700", items: "4 ta mahsulot", sum: 1240000, time: "Kecha, 20:15", status: "Bajarildi" },
  { id: "4277", name: "Madina S.", tone: "bg-violet-100 text-violet-700", items: "1 ta mahsulot", sum: 390000, time: "Kecha, 18:02", status: "Bekor qilindi" },
];

const statusView: Record<string, { className: string; icon: typeof Check }> = {
  Yangi: { className: "bg-[#e2f8ea] text-[#0c8a41]", icon: Check },
  Yetkazilmoqda: { className: "bg-primary-soft text-primary", icon: Truck },
  Bajarildi: { className: "bg-[#e2f8ea] text-[#0c8a41]", icon: Check },
  "Bekor qilindi": { className: "bg-red-50 text-red-600", icon: X },
};

const kpis = [
  { label: "Bugungi buyurtmalar", value: "12", trend: "+33%", cmp: "(kechagiga nisbatan)", tile: "bg-[#dfeaff] text-primary", color: "#3b82f6", icon: ShoppingCart },
  { label: "Tashriflar (7 kun)", value: "2 840", trend: "+18%", cmp: "(o'tgan haftaga nisbatan)", tile: "bg-violet-100 text-violet-600", color: "#7c3aed", icon: Users },
  { label: "Daromad (oy)", value: som(24750000), trend: "+27%", cmp: "(o'tgan oyga nisbatan)", tile: "bg-emerald-100 text-emerald-600", color: "#10b981", icon: Coins },
  { label: "Yangi mijozlar", value: "146", trend: "+21%", cmp: "(o'tgan oyga nisbatan)", tile: "bg-orange-100 text-orange-600", color: "#f97316", icon: UserPlus },
];

const todo = [
  { title: "O'z domeningizni ulang", text: "Masalan: moda-uz.uz", href: "/studio/domen" },
  { title: "Telegram'ni ulang", text: "Yangi buyurtmalarni Telegramda qabul qiling.", href: "/kabinet/telegram" },
];

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { own, activeSiteId, openSite } = useApp();
  useEffect(() => { if (own && id !== activeSiteId) openSite(id); }, [own, id, activeSiteId, openSite]);
  return own ? <OwnOverview key={activeSiteId} /> : <SiteOverview />;
}

function SiteOverview() {
  const params = useParams<{ id: string }>();
  const { sites, toast } = useApp();
  const site = sites.find((item) => item.id === params.id) ?? sites[0];
  return (
    <>
      <div className="px-4 pb-6 pt-4 md:px-[22px]">
        <div className="flex items-center justify-between text-[15px] text-muted">
          <Link href="/kabinet" className="inline-flex items-center gap-3 hover:text-ink"><ArrowLeft className="size-4 text-ink" /> Saytlarim <span>/</span> <span className="font-medium text-ink">{site.name}</span></Link>
          <button aria-label="Yana" onClick={() => toast("info", "Sayt amallari")} className="grid size-8 place-items-center rounded-lg text-ink hover:bg-white"><MoreHorizontal className="size-5" /></button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Image src="/design/couple.jpg" alt="" width={240} height={160} className="h-[70px] w-[112px] rounded-[12px] object-cover object-top" />
          <div className="min-w-0 flex-1">
            <h1 className="text-[25px] font-extrabold leading-tight text-ink">{site.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link className="inline-flex items-center gap-2 text-[15.5px] text-primary" href={`/s/${site.slug}`}><Link2 className="size-4 -rotate-45 text-muted" /> {site.slug}.saytstudio.uz <ExternalLink className="size-4" /></Link>
              {site.status === "draft" ? <span className="rounded-lg bg-[#fff1d6] px-2.5 py-1 text-[13.5px] font-medium text-[#8a5200]">Qoralama</span> : <span className="inline-flex items-center gap-2 rounded-lg bg-[#e2f8ea] px-2.5 py-1 text-[13.5px] font-medium text-[#0c8a41]"><CircleCheck className="size-4 fill-[#0f9d4c] text-white" /> Chop etilgan</span>}
            </div>
          </div>
          <Link href={`/s/${site.slug}`} className="inline-flex h-[44px] items-center gap-3 rounded-[11px] border border-[#cfd9ea] bg-white px-5 text-[15.5px] font-semibold text-ink shadow-sm hover:bg-slate-50"><ExternalLink className="size-[18px]" /> Saytni ochish</Link>
          <Link href="/studio" className="inline-flex h-[44px] items-center gap-3 rounded-[11px] bg-primary px-7 text-[15.5px] font-semibold text-white"><Pencil className="size-[18px]" /> Tahrirlash</Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map(({ label, value, trend, cmp, tile, color, icon: Icon }, index) => (
            <article key={label} className="rounded-[16px] border border-line bg-white p-3.5 pb-3 shadow-sm">
              <div className="flex items-start gap-3">
                <span className={`grid size-[42px] shrink-0 place-items-center rounded-[11px] ${tile}`}><Icon className="size-6" strokeWidth={1.9} /></span>
                <span className="pt-0.5 text-[13.5px] font-medium text-ink">{label}</span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className={`whitespace-nowrap font-extrabold leading-none tracking-tight text-ink ${value.length > 9 ? "text-[16px]" : "text-[25px]"}`}>{value}</span>
                <Sparkline values={[4, 6, 5, 8, 7, 6, 10, 9, 13, 12 + index]} color={color} className="-mt-3 h-8 w-[66px] shrink" />
              </div>
              <div className="mt-2.5 flex items-center gap-2 text-[12px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0c8a41]"><ArrowUpRight className="size-4" /> {trend}</span>
                <span className="truncate text-muted">{cmp}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_358px]">
          <div className="min-w-0 space-y-3.5">
            <section className="rounded-[16px] border border-line bg-white p-3.5 pb-2 shadow-sm">
              <div className="mb-1 flex items-center gap-3">
                <span className="grid size-[30px] place-items-center rounded-[8px] bg-[#dfeaff] text-primary"><BarChart3 className="size-[18px]" /></span>
                <h2 className="text-[16px] font-bold text-ink">Tashriflar dinamikasi (30 kun)</h2>
                <button className="ml-auto inline-flex h-[30px] items-center gap-2 rounded-[8px] border border-line px-2.5 text-[12.5px] font-medium text-ink" onClick={() => toast("info", "So'nggi 30 kun")}><Calendar className="size-4" /> So&apos;nggi 30 kun <ChevronDown className="size-4" /></button>
              </div>
              <AreaChart
                data={visits.map((value, index) => ({ value, label: index % 2 === 0 ? `${days[index]}-dek` : "" }))}
                ticks={[0, 500, 1000, 1500, 2000]}
                format={(value) => som(value, false)}
                active={20}
                tip={{ title: "28-dekabr", text: "1 840 tashrif" }}
                height={186}
              />
            </section>
            <section className="overflow-x-auto rounded-[16px] border border-line bg-white px-4 pb-2 pt-3 shadow-sm">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="size-5 text-primary" />
                <h2 className="text-[16.5px] font-bold text-ink">Oxirgi buyurtmalar</h2>
                <Link href="/kabinet/buyurtmalar" className="ml-auto inline-flex items-center gap-2 text-[13px] font-semibold text-primary">Barchasini ko&apos;rish <ArrowRight className="size-4" /></Link>
              </div>
              <table className="mt-1 w-full min-w-[560px] text-[13px]">
                <thead className="text-left text-[12px] text-muted"><tr>{["#", "Mijoz", "Mahsulotlar", "Summa", "Sana", "Holat"].map((head) => <th key={head} className="py-1.5 font-medium">{head}</th>)}</tr></thead>
                <tbody>
                  {rows.map((row) => {
                    const view = statusView[row.status];
                    return (
                      <tr key={row.id} className="border-t border-[#eaf0f8] text-ink">
                        <td className="py-[6px] font-medium">#{row.id}</td>
                        <td><span className="inline-flex items-center gap-2.5 font-medium"><span className={`grid size-[23px] place-items-center rounded-full text-[11.5px] font-semibold ${row.tone}`}>{row.name[0]}</span> {row.name}</span></td>
                        <td>{row.items}</td>
                        <td className="font-medium">{som(row.sum)}</td>
                        <td className="text-muted">{row.time}</td>
                        <td><span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-[3px] text-[11.5px] font-medium ${view.className}`}><view.icon className="size-3.5" /> {row.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          </div>
          <section className="rounded-[16px] border border-line bg-white p-3.5 pb-5 shadow-sm">
            <div className="flex gap-3.5">
              <span className="grid size-[40px] shrink-0 place-items-center rounded-[11px] bg-[#dfeaff] text-primary"><Rocket className="size-6" /></span>
              <div>
                <h2 className="text-[17px] font-bold text-ink">Saytni to&apos;liq qiling</h2>
                <p className="text-[13px] leading-snug text-muted">Saytingizdan maksimal natija olish uchun quyidagi amallarni bajaring.</p>
              </div>
            </div>
            <div className="mt-1 text-right text-[19px] font-extrabold text-primary">75%</div>
            <div className="mt-1 h-[12px] overflow-hidden rounded-full bg-[#dfe5f1]"><div className="h-full w-3/4 rounded-full bg-[linear-gradient(180deg,#1f7bff,#0052ee)]" /></div>
            <ul className="mt-4 space-y-2 text-ink">
              <li className="flex items-center gap-4 rounded-[12px] border border-[#eaf0f8] p-3">
                <span className="grid size-[27px] shrink-0 place-items-center rounded-full bg-[#12b757] text-white"><Check className="size-4" strokeWidth={3} /></span>
                <span><b className="block text-[14px] font-semibold">Logo yuklang</b><span className="text-[12.5px] text-muted">Brendni tanitish uchun logotip qo&apos;shilgan.</span></span>
              </li>
              <li>
                <Link href="/studio/mahsulotlar" className="flex items-center gap-4 rounded-[12px] border border-[#eaf0f8] p-3 hover:bg-slate-50">
                  <span className="grid size-[27px] shrink-0 place-items-center rounded-full" style={{ background: "conic-gradient(#0060FF 30%, #dfe5f1 0)" }}><span className="size-[20px] rounded-full bg-white" /></span>
                  <span className="min-w-0 flex-1"><b className="block text-[14px] font-semibold">Mahsulotlar qo&apos;shing</b><span className="text-[12.5px] text-muted">Hozircha 3 ta mahsulot qo&apos;shilgan (3/10)</span></span>
                  <span className="whitespace-nowrap rounded-full bg-slate-100 px-2 py-1 text-[12px] font-semibold">3 / 10</span>
                </Link>
              </li>
              {todo.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="flex items-center gap-4 rounded-[12px] border border-[#eaf0f8] p-3 hover:bg-slate-50">
                    <span className="size-[27px] shrink-0 rounded-full border-[2.5px] border-slate-300" />
                    <span className="min-w-0 flex-1"><b className="block text-[14px] font-semibold">{item.title}</b><span className="text-[12.5px] text-muted">{item.text}</span></span>
                    <ChevronRight className="size-5 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
