"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Crown,
  Download,
  ExternalLink,
  Globe,
  Link2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Plus,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import { ClassicRail, EditorTop } from "./editor-shell";
import { Logo } from "./logo";
import { Badge, Button, Input, Segmented, Switch } from "./ui";
import { useApp } from "@/lib/data/store";
import { DNS, PLANS, som } from "@/lib/format";
import { photos } from "@/lib/data/seed";
import type { OrderStatus, PaymentMethod, Product } from "@/lib/data/types";
import { cn } from "@/lib/cn";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col bg-[#f4f7fb]">
      <EditorTop variant="classic" />
      <div className="flex min-h-0 flex-1">
        <ClassicRail />
        <div className="panel-scroll min-w-0 flex-1 overflow-auto p-6">{children}</div>
      </div>
    </div>
  );
}

const statusLabel: Record<OrderStatus, string> = {
  yangi: "Yangi",
  jarayonda: "Jarayonda",
  yolda: "Yo'lda",
  yakunlangan: "Yakunlangan",
  bekor: "Bekor qilingan",
};
const payLabel: Record<PaymentMethod, string> = { click: "Click", payme: "Payme", uzum: "Uzum", naqd: "Naqd" };

export function OrdersScreen() {
  const { orders, setOrderStatus, toast } = useApp();
  const [tab, setTab] = useState<OrderStatus>("yangi");
  const [filtering, setFiltering] = useState(false);
  const [open, setOpen] = useState<string | null>(orders[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    orders.forEach((order) => {
      map[order.status] = (map[order.status] ?? 0) + 1;
    });
    return map;
  }, [orders]);
  const list = orders.filter((order) => (!filtering || order.status === tab) && (`${order.number} ${order.customer}`.toLowerCase().includes(query.toLowerCase())));
  const current = orders.find((order) => order.id === open);
  return (
    <Frame>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-[28px] font-bold text-ink">Buyurtmalar</h1>
        <Button variant="secondary" size="sm"><Download className="size-4" /> Excel</Button>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["yangi", "jarayonda", "yolda", "yakunlangan", "bekor"] as OrderStatus[]).map((status) => (
          <button key={status} onClick={() => { setTab(status); setFiltering(true); }} className={cn("h-9 rounded-full px-3 text-sm", tab === status ? "bg-primary text-white" : "bg-white text-body ring-1 ring-line")}>
            {statusLabel[status]} ({counts[status] ?? 0})
          </button>
        ))}
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Qidirish" className="ml-auto h-9 rounded-[10px] border border-line px-3 text-sm" />
      </div>
      <div className="grid items-start gap-3 xl:grid-cols-[1fr_320px]">
      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs text-muted">
            <tr>
              {["#", "Mijoz", "Telefon", "Jami", "To'lov", "Holat", "Vaqt"].map((head) => <th key={head} className="px-3 py-2 font-medium">{head}</th>)}
            </tr>
          </thead>
          <tbody>
            {list.map((order) => (
              <tr key={order.id} onClick={() => setOpen(order.id)} className={cn("cursor-pointer border-t border-line", open === order.id ? "bg-primary-soft/50" : "hover:bg-slate-50")}>
                <td className="px-3 py-3 font-medium">#{order.number}</td>
                <td>{order.customer}</td>
                <td>{order.phone}</td>
                <td className="font-semibold">{som(order.total)}</td>
                <td><Badge tone="blue">{payLabel[order.payment]}</Badge></td>
                <td><Badge tone={order.status === "yangi" ? "blue" : order.status === "yakunlangan" ? "green" : order.status === "bekor" ? "red" : "orange"}>{statusLabel[order.status]}</Badge></td>
                <td className="text-muted">{order.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {current ? (
        <aside className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Buyurtma #{current.number}</div>
            <button onClick={() => setOpen(null)} aria-label="Yopish">×</button>
          </div>
          <div className="mt-3 text-sm font-medium">{current.customer}</div>
          <div className="text-sm text-muted">{current.phone}</div>
          <div className="mt-2 text-sm">{current.address}</div>
          <div className="mt-3 space-y-2">
            {current.items.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <img src={item.image} alt="" className="size-12 rounded-lg object-cover" />
                <div className="flex-1"><div className="font-medium">{item.name}</div><div className="text-xs text-muted">{item.meta}</div></div>
                <div>{som(item.price)}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 font-semibold">Jami {som(current.total)}</div>
          <Button className="mt-3 w-full" onClick={() => { setOrderStatus(current.id, "jarayonda"); toast("success", "Buyurtma qabul qilindi"); }}>Qabul qilish</Button>
          <Button variant="secondary" className="mt-2 w-full" onClick={() => toast("info", current.phone)}><Phone className="size-4" /> Telefon qilish</Button>
          <Button variant="danger-soft" className="mt-2 w-full" onClick={() => { setOrderStatus(current.id, "bekor"); toast("error", "Buyurtma bekor qilindi"); }}>Bekor qilish</Button>
        </aside>
      ) : null}
      </div>
    </Frame>
  );
}

const crmRows = [
  { id: "c1", initials: "AS", name: "Ahmadov Sarvar", phone: "+998 90 123 45 67", orders: 12, spent: 7840000, last: "10.12.2026", tags: ["VIP", "Doimiy"] as string[], tg: "@sarvar_ahmadov", address: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 15-uy", note: "Doimiy mijoz. Ko'pincha sport kiyimlar va krossovka buyurtma qiladi. Aksiya va yangiliklar haqida xabar berish." },
  { id: "c2", initials: "EM", name: "Ergasheva Madina", phone: "+998 93 555 12 34", orders: 3, spent: 1120000, last: "09.12.2026", tags: ["Yangi"] as string[], tg: "@madina", address: "Yunusobod, 4-mavze", note: "" },
  { id: "c3", initials: "KU", name: "Karimov Ulug'bek", phone: "+998 90 987 65 43", orders: 8, spent: 5390000, last: "08.12.2026", tags: ["Doimiy"] as string[], tg: "@ulugbek", address: "Mirzo Ulug'bek", note: "" },
  { id: "c4", initials: "IS", name: "Ismoilova Sevara", phone: "+998 91 234 56 78", orders: 5, spent: 2460000, last: "07.12.2026", tags: ["Doimiy", "VIP"] as string[], tg: "@sevara", address: "Chilonzor", note: "" },
  { id: "c5", initials: "TA", name: "To'xtayev Aziz", phone: "+998 90 765 43 21", orders: 2, spent: 780000, last: "06.12.2026", tags: ["Yangi"] as string[], tg: "@aziz", address: "Sergeli", note: "" },
  { id: "c6", initials: "YB", name: "Yusupov Botir", phone: "+998 97 111 22 33", orders: 6, spent: 3980000, last: "05.12.2026", tags: ["Doimiy"] as string[], tg: "@botir", address: "Yakkasaroy", note: "" },
  { id: "c7", initials: "SN", name: "Sodiqova Nilufar", phone: "+998 93 444 55 66", orders: 4, spent: 1690000, last: "04.12.2026", tags: ["Yangi"] as string[], tg: "@nilufar", address: "Shayxontohur", note: "" },
  { id: "c8", initials: "AJ", name: "Abdullayev Jamshid", phone: "+998 90 321 65 43", orders: 11, spent: 6240000, last: "03.12.2026", tags: ["VIP", "Doimiy"] as string[], tg: "@jamshid", address: "Olmazor", note: "" },
  { id: "c9", initials: "RB", name: "Rahimova Barno", phone: "+998 93 777 88 99", orders: 1, spent: 390000, last: "02.12.2026", tags: ["Yangi"] as string[], tg: "@barno", address: "Uchtepa", note: "" },
  { id: "c10", initials: "MM", name: "Mirzaev Murod", phone: "+998 90 654 32 10", orders: 7, spent: 2980000, last: "01.12.2026", tags: ["Doimiy"] as string[], tg: "@murod", address: "Bektemir", note: "" },
];

export function CustomersScreen() {
  const { setCustomerNote, toast } = useApp();
  const [tag, setTag] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("c1");
  const [note, setNote] = useState(crmRows[0].note);
  const [checked, setChecked] = useState<string[]>(["c1"]);
  const counts = { Barchasi: 859, Doimiy: 142, Yangi: 318, VIP: 27, "Faol emas": 64 };
  const list = crmRows.filter((row) => {
    const hit = `${row.name} ${row.phone}`.toLowerCase().includes(query.toLowerCase());
    if (!hit) return false;
    if (tag === "Barchasi") return true;
    if (tag === "Faol emas") return false;
    return row.tags.includes(tag);
  });
  const current = crmRows.find((row) => row.id === selected) ?? crmRows[0];
  return (
    <Frame>
      <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><Users className="size-5" /></span>
            <div>
              <h1 className="text-[22px] font-bold text-ink">Mijozlar (CRM)</h1>
              <p className="text-sm text-muted">Mijozlar bazasi, sotuvlar tarixi va sodiqlikni boshqarish.</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {([
              ["Barchasi", "Barcha mijozlar"],
              ["Doimiy", "Doimiy"],
              ["Yangi", "Yangi"],
              ["VIP", "VIP"],
              ["Faol emas", "Faol emas"],
            ] as const).map(([id, label]) => (
              <button key={id} onClick={() => setTag(id)} className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm", tag === id ? "bg-primary text-white" : "bg-white text-body ring-1 ring-line")}>
                {label}
                <span className={cn("rounded-full px-1.5 text-xs", tag === id ? "bg-white/20" : "bg-slate-100")}>{counts[id]}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="flex h-10 min-w-[240px] flex-1 items-center gap-2 rounded-xl border border-line px-3">
              <Search className="size-4 text-muted" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Mijoz ismi yoki telefon raqami..." className="w-full bg-transparent text-sm outline-none" />
            </span>
            <button className="h-10 rounded-xl border border-line px-3 text-sm" onClick={() => toast("info", "Segment")}>Segment</button>
            <button className="h-10 rounded-xl border border-line px-3 text-sm" onClick={() => toast("info", "01.12.2026 – 10.12.2026")}>01.12.2026 – 10.12.2026</button>
            <button className="inline-flex h-10 items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-sm text-emerald-700" onClick={() => toast("success", "Excel yuklandi")}><Download className="size-4" /> Excel</button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[13px]">
              <thead className="text-xs text-muted">
                <tr className="border-b border-line">
                  {["", "Mijoz", "Telefon", "Buyurtmalar", "Jami xarid", "Oxirgi buyurtma", "Teglar", ""].map((head) => <th key={head} className="px-2 py-2 font-medium">{head}</th>)}
                </tr>
              </thead>
              <tbody>
                {list.map((row) => (
                  <tr key={row.id} onClick={() => { setSelected(row.id); setNote(row.note); }} className={cn("cursor-pointer border-b border-line", selected === row.id && "bg-primary-soft/50")}>
                    <td className="px-2 py-2"><input type="checkbox" checked={checked.includes(row.id)} onChange={() => setChecked((curr) => curr.includes(row.id) ? curr.filter((id) => id !== row.id) : [...curr, row.id])} /></td>
                    <td className="px-2 py-2"><span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-primary-soft text-[10px] font-semibold text-primary">{row.initials}</span>{row.name}</td>
                    <td className="px-2 py-2 text-muted">{row.phone}</td>
                    <td className="px-2 py-2">{row.orders}</td>
                    <td className="px-2 py-2 font-medium">{som(row.spent)}</td>
                    <td className="px-2 py-2 text-muted">{row.last}</td>
                    <td className="px-2 py-2"><span className="flex gap-1">{row.tags.map((item) => <Badge key={item} tone={item === "VIP" ? "purple" : item === "Yangi" ? "green" : "blue"}>{item}</Badge>)}</span></td>
                    <td className="px-2 py-2 text-muted">···</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-muted">
            <span>10 · Har sahifada</span>
            <span className="flex items-center gap-1">‹ <b className="grid size-7 place-items-center rounded-lg bg-primary text-white">1</b> 2 3 4 … 86 ›</span>
          </div>
        </section>
        <aside className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-primary text-sm font-semibold text-white">{current.initials}</span>
              <div>
                <div className="font-semibold text-ink">{current.name}</div>
                <div className="mt-1 flex gap-1">{current.tags.map((item) => <Badge key={item} tone={item === "VIP" ? "purple" : "blue"}>{item}</Badge>)}</div>
              </div>
            </div>
            <button className="text-muted" aria-label="Yopish" onClick={() => setSelected("")}>×</button>
          </div>
          <div className="mt-1 text-xs text-muted">Mijoz profili</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone className="size-4 text-muted" /> {current.phone} <Copy className="ml-auto size-3.5 text-primary" /></li>
            <li className="flex items-center gap-2"><Send className="size-4 text-muted" /> {current.tg}</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 text-muted" /> {current.address}</li>
          </ul>
          <div className="mt-4 text-sm font-semibold">Buyurtmalar tarixi (12 ta)</div>
          {[
            ["#10456", "Yakunlangan", "10.12.2026, 14:25", som(780000)],
            ["#10398", "Yetkazilmoqda", "02.12.2026, 11:30", som(1290000)],
            ["#10287", "Yakunlangan", "20.11.2026, 16:10", som(890000)],
          ].map(([id, status, date, total]) => (
            <div key={id} className="mt-2 flex items-center gap-2 rounded-xl border border-line p-2 text-xs">
              <span className="grid size-8 place-items-center rounded-lg bg-slate-100 text-muted"><Check className="size-3.5" /></span>
              <span className="flex-1"><b>{id}</b> · {status}<br /><span className="text-muted">{date}</span></span>
              <span className="font-semibold">{total}</span>
            </div>
          ))}
          <button className="mt-2 text-sm text-primary" onClick={() => toast("info", "Barcha buyurtmalar")}>Barcha buyurtmalarni ko&apos;rish →</button>
          <div className="mt-4 text-sm font-semibold">Eslatma (mijoz haqida)</div>
          <textarea value={note} maxLength={300} onChange={(event) => setNote(event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-line p-3 text-sm outline-none focus:border-primary" />
          <div className="text-right text-[11px] text-muted">{note.length}/300</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button onClick={() => window.open(`https://t.me/${current.tg.replace("@", "")}`, "_blank")}>Telegram&apos;da yozish</Button>
            <Button variant="secondary" onClick={() => { setCustomerNote("c1", note); toast("success", "Eslatma saqlandi"); }}>Eslatmani saqlash</Button>
          </div>
        </aside>
      </div>
    </Frame>
  );
}

export function AnalyticsScreen() {
  const { toast } = useApp();
  const [period, setPeriod] = useState("30");
  const points = [42, 48, 55, 52, 70, 78, 90, 110, 128, 120, 132, 126, 140, 150];
  const max = 180;
  const coords = points.map((value, index) => `${(index / (points.length - 1)) * 640},${150 - (value / max) * 120}`);
  const area = `0,150 ${coords.join(" ")} 640,150`;
  const top = [
    ["Hoodie Classic", "128 ta", "/photos/hoodie.jpg"],
    ["Krossovka Premium", "97 ta", "/photos/bag.jpg"],
    ["Futbolka Basic", "76 ta", "/photos/man.jpg"],
    ["Shim Cargo", "54 ta", "/photos/dress.jpg"],
    ["Sviter Knit", "41 ta", "/photos/coffee.jpg"],
  ];
  return (
    <Frame>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><BarChartIcon /></span>
          <div>
            <h1 className="text-[22px] font-bold text-ink">Statistika va tahlil</h1>
            <p className="text-sm text-muted">Saytingiz faoliyati, sotuvlar va mijozlar haqidagi asosiy ko&apos;rsatkichlar.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Segmented value={period} onChange={setPeriod} options={[{ id: "7", label: "7 kun" }, { id: "30", label: "30 kun" }, { id: "90", label: "3 oy" }]} />
          <button className="h-9 rounded-xl border border-line bg-white px-3 text-sm" onClick={() => toast("info", "10.11.2026 – 10.12.2026")}>10.11.2026 – 10.12.2026</button>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {[
          ["Tashriflar", "24 580", "+32%", "Oldingi davr: 18 640"],
          ["Buyurtmalar", "428", "+46%", "Oldingi davr: 293"],
          ["Konversiya", "1,74%", "+0,36 p.p.", "Oldingi davr: 1,38%"],
          ["O'rtacha chek", som(780000), "+12%", "Oldingi davr: 695 000 so'm"],
        ].map(([label, value, trend, prev]) => (
          <article key={label} className="rounded-2xl border border-line bg-white p-4">
            <div className="text-sm text-muted">{label}</div>
            <div className="mt-1 flex items-end justify-between">
              <div className="text-[26px] font-semibold leading-none text-ink">{value}</div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-600">{trend}</span>
            </div>
            <div className="mt-2 text-xs text-muted">{prev}</div>
          </article>
        ))}
      </div>
      <section className="mt-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted">Daromad</div>
            <div className="flex items-center gap-2 text-[22px] font-semibold">{som(333840000)} <span className="rounded-full bg-emerald-50 px-2 text-xs text-emerald-600">+41%</span></div>
          </div>
          <div className="rounded-xl border border-line bg-white px-3 py-2 text-xs shadow-sm">1-dek, Dush<br /><b>15 600 000 so&apos;m</b></div>
        </div>
        <svg viewBox="0 0 640 170" className="mt-2 h-44 w-full">
          <polygon points={area} fill="#0060FF" opacity="0.12" />
          <polyline fill="none" stroke="#0060FF" strokeWidth="3" points={coords.join(" ")} />
          <circle cx="410" cy="62" r="4" fill="#0060FF" />
        </svg>
        <div className="flex justify-between text-[11px] text-muted"><span>10-noy</span><span>13-noy</span><span>16-noy</span><span>19-noy</span><span>22-noy</span><span>25-noy</span><span>28-noy</span><span>1-dek</span><span>4-dek</span><span>7-dek</span><span>10-dek</span></div>
      </section>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="mb-3 flex items-center justify-between font-semibold">Eng ko&apos;p sotilgan mahsulotlar <button className="text-sm font-medium text-primary" onClick={() => toast("info", "Barcha mahsulotlar")}>Barchasini ko&apos;rish →</button></div>
          {top.map(([name, count, image], index) => (
            <div key={name} className="mb-2 flex items-center gap-2 text-sm">
              <span className="w-4 text-muted">{index + 1}</span>
              <span className="size-8 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
              <span className="w-40 truncate">{name}</span>
              <span className="h-2 flex-1 rounded-full bg-slate-100"><span className="block h-full rounded-full bg-primary" style={{ width: `${92 - index * 14}%` }} /></span>
              <span className="w-12 text-right text-muted">{count}</span>
            </div>
          ))}
        </section>
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="mb-3 font-semibold">Trafik manbalari</div>
          <div className="flex items-center gap-4">
            <div className="grid size-36 place-items-center rounded-full" style={{ background: "conic-gradient(#0060FF 0 42.6%, #14b8a6 42.6% 67.4%, #22c55e 67.4% 85.7%, #7c3aed 85.7% 100%)" }}>
              <div className="grid size-20 place-items-center rounded-full bg-white text-center text-xs"><b className="text-base">24 580</b>tashrif</div>
            </div>
            <ul className="flex-1 space-y-2 text-sm">
              {[
                ["Instagram", "42,6%", "10 482", "#0060FF"],
                ["Telegram", "24,8%", "6 094", "#14b8a6"],
                ["Google", "18,3%", "4 498", "#22c55e"],
                ["To'g'ridan-to'g'ri", "14,3%", "3 506", "#7c3aed"],
              ].map(([name, share, count, color]) => (
                <li key={name} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: color }} /> <span className="flex-1">{name}</span> <span>{share}</span> <span className="w-12 text-right text-muted">{count}</span></li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </Frame>
  );
}

function BarChartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 20V10M10 20V4M16 20v-6M22 20H2" /></svg>
  );
}

export function BillingScreen() {
  const { setPlan, toast } = useApp();
  const [method, setMethod] = useState("click");
  const [openPlans, setOpenPlans] = useState(false);
  return (
    <Frame>
      <div className="mb-3 flex items-start gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><CreditIcon /></span>
        <div>
          <h1 className="text-[22px] font-bold text-ink">To&apos;lov va tarif (Billing)</h1>
          <p className="text-sm text-muted">Tarifingizni boshqaring, to&apos;lov usulini tanlang va to&apos;lovlar tarixini ko&apos;ring.</p>
        </div>
      </div>
      <div className="grid gap-3 lg:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="flex gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-primary text-white"><Crown className="size-6" /></span>
              <div>
                <div className="text-xs text-muted">Joriy tarif</div>
                <div className="text-xl font-bold">Biznes</div>
                <p className="text-sm text-muted">Keng imkoniyatlar, o&apos;sayotgan bizneslar uchun.</p>
              </div>
            </div>
            <Badge tone="green">Faol</Badge>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-body">
            {["200 ta mahsulot", "5 GB rasm xotirasi", "O'z domeni", "Keng statistika", "Prioritet yordam"].map((item) => <span key={item}>∞ {item}</span>)}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-muted">Keyingi yangilanish: 10.01.2027 (30 kun qoldi)</span>
            <Button onClick={() => setOpenPlans((value) => !value)}>Tarifni o&apos;zgartirish</Button>
          </div>
          {openPlans ? (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {PLANS.map((plan) => (
                <button key={plan.id} onClick={() => { setPlan(plan.id); toast("success", `${plan.name} tanlandi`); }} className={cn("rounded-xl border p-2 text-left text-sm", plan.id === "biznes" ? "border-primary bg-primary-soft" : "border-line")}>
                  <b>{plan.name}</b>
                  <div className="text-xs text-muted">{som(plan.monthly)} / oy</div>
                </button>
              ))}
            </div>
          ) : null}
        </section>
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="font-semibold">Foydalanish limiti</div>
          <Usage label="Mahsulotlar" hint="24 / 200" value={12} />
          <Usage label="Rasmlar (xotira)" hint="1.2 GB / 5 GB" value={24} />
        </section>
      </div>
      <section className="mt-3 rounded-2xl border border-line bg-white p-4">
        <div className="font-semibold">To&apos;lov usuli</div>
        <p className="text-sm text-muted">Tarif uchun to&apos;lov qilishda qulay usulni tanlang.</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {[
            ["click", "Click", "Click orqali tez va xavfsiz to'lov.", "C"],
            ["payme", "Payme", "Payme ilovasi orqali to'lov.", "P"],
            ["uzum", "Uzum", "Uzum ilovasi orqali to'lov.", "U"],
          ].map(([id, label, text, mark]) => (
            <button key={id} onClick={() => setMethod(id)} className={cn("flex items-start gap-3 rounded-2xl border bg-white p-3 text-left", method === id ? "border-primary ring-1 ring-primary" : "border-line")}>
              <span className={cn("mt-0.5 size-4 rounded-full border", method === id ? "border-primary bg-primary" : "border-slate-300")} />
              <span className="grid size-8 place-items-center rounded-lg bg-slate-100 text-sm font-bold">{mark}</span>
              <span><b>{label}</b><span className="block text-xs text-muted">{text}</span></span>
            </button>
          ))}
        </div>
      </section>
      <section className="mt-3 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="px-4 py-3">
          <div className="font-semibold">To&apos;lovlar tarixi</div>
          <p className="text-sm text-muted">Tarif bo&apos;yicha amalga oshirilgan to&apos;lovlar.</p>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-muted"><tr>{["Sana", "Tarif", "Summa", "Holat", "Chek"].map((head) => <th key={head} className="px-4 py-2 font-medium">{head}</th>)}</tr></thead>
          <tbody>
            {[
              ["10.12.2026, 14:25", "Biznes (1 oy)", 720000],
              ["10.11.2026, 14:20", "Biznes (1 oy)", 720000],
              ["10.10.2026, 14:18", "Start (1 oy)", 89000],
              ["10.09.2026, 14:13", "Start (1 oy)", 89000],
            ].map(([date, plan, amount]) => (
              <tr key={String(date)} className="border-t border-line">
                <td className="px-4 py-3">{date}</td>
                <td className="px-4 py-3">{plan}</td>
                <td className="px-4 py-3 font-medium">{som(Number(amount))}</td>
                <td className="px-4 py-3"><Badge tone="green">To&apos;langan</Badge></td>
                <td className="px-4 py-3"><button className="inline-flex items-center gap-1 text-primary" onClick={() => toast("success", "Chek yuklandi")}><Download className="size-3.5" /> Chek</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </Frame>
  );
}

function CreditIcon() {
  return <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></svg>;
}

function Usage({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="mt-3">
      <div className="mb-1 flex justify-between text-sm"><span>{label}</span><span className="text-muted">{hint ?? `${value}%`}</span></div>
      <div className="flex items-center gap-2">
        <div className="h-2 flex-1 rounded-full bg-slate-100"><div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} /></div>
        <span className="text-xs text-primary">{value}%</span>
      </div>
    </div>
  );
}

export function AccountScreen() {
  const { patchAccount, toast } = useApp();
  const [tab, setTab] = useState("profil");
  const [name, setName] = useState("Ahmadov Sarvar");
  const [phone, setPhone] = useState("+998 90 123 45 67");
  const [email, setEmail] = useState("sarvar@modauz.uz");
  const [lang, setLang] = useState("O'zbekcha");
  const [invite, setInvite] = useState(false);
  return (
    <Frame>
      <div className="mb-3 flex items-start gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-slate-100"><SettingsIcon /></span>
        <div>
          <h1 className="text-[22px] font-bold text-ink">Sozlamalar</h1>
          <p className="text-sm text-muted">Akkauntingiz, jamoa a&apos;zolari va tizim sozlamalarini boshqaring.</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          ["profil", "Profil"],
          ["xavfsizlik", "Xavfsizlik"],
          ["jamoa", "Jamoa"],
          ["xabar", "Bildirishnomalar"],
        ].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={cn("inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium", tab === id ? "bg-primary text-white" : "bg-white text-body ring-1 ring-line")}>{label}</button>
        ))}
      </div>
      {tab === "profil" || tab === "jamoa" ? (
        <div className="mt-4 grid gap-3 xl:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-2xl border border-line bg-white p-5">
            <div className="font-semibold">Profil ma&apos;lumotlari</div>
            <p className="text-sm text-muted">Shaxsiy ma&apos;lumotlaringiz va aloqa ma&apos;lumotlaringiz.</p>
            <div className="mt-4 flex items-center gap-4">
              <span className="relative grid size-20 place-items-center overflow-hidden rounded-full bg-slate-200 text-2xl">AS<span className="absolute bottom-0 right-0 grid size-6 place-items-center rounded-full bg-white text-xs ring-1 ring-line">+</span></span>
              <div>
                <div className="text-sm font-medium">Profil rasmi</div>
                <p className="text-xs text-muted">JPG, PNG. Maksimal hajm: 5 MB.</p>
                <div className="mt-2 flex gap-2">
                  <Button variant="secondary" onClick={() => toast("info", "Rasm yuklandi")}>Rasmni yuklash</Button>
                  <Button variant="secondary" onClick={() => toast("info", "Rasm o'chirildi")}>O&apos;chirish</Button>
                </div>
              </div>
            </div>
            <label className="mt-4 block text-sm">Ism va familiya *<Input className="mt-1" value={name} onChange={(event) => setName(event.target.value)} /></label>
            <label className="mt-3 block text-sm">Telefon raqam *<Input className="mt-1" value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
            <label className="mt-3 block text-sm">Email *<span className="mt-1 flex items-center gap-2 rounded-[10px] border border-line px-3"><Mail className="size-4 text-muted" /><input value={email} onChange={(event) => setEmail(event.target.value)} className="h-10 w-full bg-transparent text-sm outline-none" /></span></label>
            <label className="mt-3 block text-sm">Til
              <select value={lang} onChange={(event) => setLang(event.target.value)} className="mt-1 h-11 w-full rounded-[10px] border border-line px-3 text-sm">
                <option>O&apos;zbekcha</option>
                <option>Русский</option>
              </select>
            </label>
            <div className="mt-4 flex justify-end">
              <Button onClick={() => { patchAccount({ name, phone, email, language: lang === "O'zbekcha" ? "uz" : "ru" }); toast("success", "Saqlandi"); }}>Saqlash</Button>
            </div>
          </section>
          <div className="space-y-3">
            <section className="rounded-2xl border border-line bg-white p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold">Jamoa</div>
                  <p className="text-sm text-muted">Saytingiz ustida birgalikda ishlaydigan jamoa a&apos;zolari.</p>
                </div>
                <Button variant="secondary" onClick={() => setInvite(true)}>+ Taklif qilish</Button>
              </div>
              {[
                ["AS", "Ahmadov Sarvar", "sarvar@modauz.uz", "Egasi", "purple"],
                ["DM", "Diyorbek Murodov", "diyor@modauz.uz", "Menejer", "blue"],
                ["NO", "Nilufar Ortiqova", "nilufar@modauz.uz", "Operator", "green"],
              ].map(([initials, member, mail, role, tone]) => (
                <div key={member} className="mt-3 flex items-center gap-3 text-sm">
                  <span className="grid size-10 place-items-center rounded-full bg-primary-soft font-semibold text-primary">{initials}</span>
                  <span className="flex-1"><b>{member}</b><span className="block text-xs text-muted">{mail}</span></span>
                  <Badge tone={tone === "purple" ? "purple" : tone === "blue" ? "blue" : "green"}>{role}</Badge>
                </div>
              ))}
              {invite ? <Input className="mt-3" placeholder="email@modauz.uz" onBlur={() => toast("success", "Taklif yuborildi")} /> : null}
            </section>
            <section className="rounded-2xl border border-primary/20 bg-primary-soft/40 p-4 text-sm">
              <div className="font-semibold">Jamoa bilan samaraliroq ishlang</div>
              <p className="mt-1 text-muted">Dizayn, mahsulotlar, buyurtmalar va mijozlar bilan ishlashni jamoa a&apos;zolari o&apos;rtasida taqsimlang.</p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-emerald-700">
                <span>Rollar va ruxsatlar</span><span>Xavfsiz kirish</span><span>Birgalikda tahrirlash</span>
              </div>
            </section>
          </div>
        </div>
      ) : null}
      {tab === "xavfsizlik" ? (
        <section className="mt-4 max-w-xl rounded-2xl border border-line bg-white p-5 text-sm">
          <div className="flex items-center gap-2 font-semibold"><Lock className="size-4" /> Xavfsizlik</div>
          <p className="mt-2 text-muted">Parol oxirgi marta 12-noyabrda yangilangan. 2 bosqichli himoya o&apos;chiq.</p>
          <Button className="mt-3" variant="secondary" onClick={() => toast("info", "Parol yangilandi")}>Parolni yangilash</Button>
        </section>
      ) : null}
      {tab === "xabar" ? (
        <div className="mt-4 max-w-xl space-y-3 rounded-2xl border border-line bg-white p-5">
          {["Yangi buyurtma", "Mahsulot tugadi", "Kunlik hisobot"].map((label) => <Notify key={label} label={label} />)}
        </div>
      ) : null}
    </Frame>
  );
}

function SettingsIcon() {
  return <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></svg>;
}

function Notify({ label }: { label: string }) {
  const [on, setOn] = useState(true);
  return <Switch checked={on} onChange={setOn} label={label} />;
}

export function ProductsScreen() {
  const { products, toggleProduct, removeProduct, toast } = useApp();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const list = products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <Frame>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-[28px] font-bold text-ink">Mahsulotlar ({products.length})</h1>
        <Link href="/studio/mahsulot" className="inline-flex h-10 items-center gap-1 rounded-[10px] bg-primary px-3 text-sm font-semibold text-white"><Plus className="size-4" /> Mahsulot qo&apos;shish</Link>
      </div>
      <div className="mb-3 flex gap-2">
        <span className="flex h-10 flex-1 items-center gap-2 rounded-[10px] border border-line bg-white px-3">
          <Search className="size-4 text-muted" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nom yoki SKU" className="w-full bg-transparent text-sm outline-none" />
        </span>
        <Button variant="secondary" onClick={() => toast("info", "Excel namuna ochildi")}>Excel&apos;dan yuklash</Button>
      </div>
      {selected.length ? (
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-primary-soft px-3 py-2 text-sm">
          {selected.length} ta tanlandi
          <button className="text-danger" onClick={() => { selected.forEach(removeProduct); setSelected([]); toast("success", "O'chirildi"); }}>O&apos;chirish</button>
        </div>
      ) : null}
      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        {list.map((product) => (
          <div key={product.id} className="flex items-center gap-3 border-b border-line px-3 py-2">
            <input type="checkbox" checked={selected.includes(product.id)} onChange={() => setSelected((curr) => curr.includes(product.id) ? curr.filter((id) => id !== product.id) : [...curr, product.id])} />
            <img src={product.image} alt="" className="size-12 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium text-ink">{product.name}</div>
              <div className="text-xs text-muted">{product.sku} · {product.category}</div>
            </div>
            <div className="text-sm font-semibold">{som(product.price)}</div>
            <div className={cn("text-xs", product.stock === 0 && "text-danger")}>{product.stock} dona</div>
            <Switch checked={product.active} onChange={() => toggleProduct(product.id)} />
            <Badge tone={product.stock === 0 ? "red" : "green"}>{product.stock === 0 ? "Tugagan" : "Sotuvda"}</Badge>
            <Link href={`/studio/mahsulot?id=${product.id}`} className="text-sm text-primary">Tahrirlash</Link>
            <button onClick={() => removeProduct(product.id)} aria-label="O'chirish"><Trash2 className="size-4 text-danger" /></button>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ProductForm() {
  const { products, upsertProduct, newId, toast } = useApp();
  const existing = products[0];
  const [draft, setDraft] = useState<Product>(existing ?? {
    id: newId("p"),
    name: "",
    sku: "MD-NEW",
    category: "Ko'ylaklar",
    price: 0,
    stock: 1,
    active: true,
    image: photos.dress,
    description: "",
    sizes: ["S", "M", "L"],
    colors: ["Qora"],
  });
  return (
    <Frame>
      <h1 className="mb-4 text-[28px] font-bold text-ink">Yangi mahsulot qo&apos;shish</h1>
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3 rounded-2xl border border-line bg-white p-5">
          <div className="grid grid-cols-4 gap-2">
            <label className="col-span-2 flex h-28 items-center justify-center rounded-xl border border-dashed border-line text-sm text-muted">Rasm tashlang</label>
            {[photos.dress, photos.hoodie, photos.bag, photos.sunglasses].map((image) => (
              <button key={image} onClick={() => setDraft({ ...draft, image })} className={cn("h-28 overflow-hidden rounded-xl border", draft.image === image ? "border-primary" : "border-transparent")}>
                <img src={image} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
          <Input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Nomi" />
          <textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className="min-h-24 w-full rounded-[10px] border border-line p-3 text-sm" placeholder="Tavsif" />
          <div className="grid grid-cols-2 gap-2">
            <Input type="number" value={draft.price} onChange={(event) => setDraft({ ...draft, price: Number(event.target.value) })} suffix="so'm" />
            <Input type="number" value={draft.stock} onChange={(event) => setDraft({ ...draft, stock: Number(event.target.value) })} suffix="dona" />
          </div>
          <div className="flex flex-wrap gap-2">
            {["XS", "S", "M", "L", "XL"].map((size) => (
              <button key={size} onClick={() => setDraft({ ...draft, sizes: draft.sizes.includes(size) ? draft.sizes.filter((item) => item !== size) : [...draft.sizes, size] })} className={cn("h-8 rounded-full px-3 text-sm", draft.sizes.includes(size) ? "bg-primary text-white" : "bg-slate-100")}>{size}</button>
            ))}
          </div>
          <Switch checked={draft.active} onChange={(active) => setDraft({ ...draft, active })} label="Sotuvda" />
          <div className="flex gap-2">
            <Button onClick={() => { upsertProduct({ ...draft, id: draft.id || newId("p") }); toast("success", "Mahsulot saqlandi"); }}>Saqlash</Button>
            <Link href="/studio/mahsulotlar" className="inline-flex h-10 items-center rounded-[10px] border border-line px-4 text-sm">Bekor qilish</Link>
          </div>
        </div>
        <aside className="rounded-2xl border border-line bg-white p-4">
          <div className="mb-2 text-sm font-medium text-muted">Saytda ko&apos;rinishi</div>
          <img src={draft.image} alt="" className="h-40 w-full rounded-xl object-cover" />
          <div className="mt-2 font-semibold">{draft.name || "Nomi"}</div>
          <div>{som(draft.price || 0)}</div>
        </aside>
      </div>
    </Frame>
  );
}

export function PagesScreen() {
  const pages = [
    ["Bosh sahifa", "/"],
    ["Katalog", "/katalog"],
    ["Mahsulot sahifasi", "/mahsulot"],
    ["Biz haqimizda", "/biz-haqimizda"],
    ["Aloqa", "/aloqa"],
    ["Savat", "/savat"],
  ];
  const [active, setActive] = useState(1);
  const [menu, setMenu] = useState(true);
  return (
    <Frame>
      <h1 className="mb-4 text-[28px] font-bold text-ink">Sahifalar</h1>
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="rounded-2xl border border-line bg-white p-2">
          {pages.map((page, index) => (
            <button key={page[0]} onClick={() => setActive(index)} className={cn("flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm", active === index ? "bg-primary-soft text-primary" : "")}>
              <span>{page[0]}</span><span className="text-xs text-muted">{page[1]}</span>
            </button>
          ))}
          <Button className="mt-2 w-full" variant="secondary">+ Sahifa qo&apos;shish</Button>
        </div>
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-semibold">{pages[active][0]} — sahifa sozlamalari</h2>
          <label className="mt-3 block text-sm">Nomi<Input defaultValue={pages[active][0]} className="mt-1" /></label>
          <label className="mt-3 block text-sm">Havola<Input defaultValue={pages[active][1]} className="mt-1" /></label>
          <div className="mt-3"><Switch checked={menu} onChange={setMenu} label="Menyuda ko'rsatish" /></div>
          <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm">
            <div className="text-xs text-muted">Google&apos;da ko&apos;rinishi</div>
            <div className="text-primary">{pages[active][0]} — ModaUZ</div>
            <div className="text-xs text-muted">moda-uz.saytstudio.uz{pages[active][1]}</div>
          </div>
        </section>
      </div>
    </Frame>
  );
}

export function MediaScreen() {
  const images = [photos.woman, photos.dress, photos.hoodie, photos.bag, photos.sunglasses, photos.rack, photos.man, photos.perfume];
  const [selected, setSelected] = useState(0);
  const [tab, setTab] = useState("mine");
  return (
    <Frame>
      <div className="mx-auto max-w-4xl rounded-[20px] border border-line bg-white p-5 shadow-lg">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Rasmlar kutubxonasi</h1>
          <Segmented value={tab} onChange={setTab} options={[{ id: "mine", label: "Mening rasmlarim" }, { id: "free", label: "Bepul rasmlar" }]} />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <button key={image} onClick={() => setSelected(index)} className={cn("relative h-28 overflow-hidden rounded-xl border-2", selected === index ? "border-primary" : "border-transparent")}>
              <img src={image} alt="" className="size-full object-cover" />
              {selected === index ? <span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-primary text-white"><Check className="size-3" /></span> : null}
            </button>
          ))}
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="danger-soft">O&apos;chirish</Button>
          <Link href="/studio"><Button>Tanlash</Button></Link>
        </div>
      </div>
    </Frame>
  );
}

export function SettingsScreen() {
  const { toast } = useApp();
  const [tab, setTab] = useState("Umumiy");
  const tabs = ["Umumiy", "Aloqa", "Yetkazib berish", "To'lov", "Telegram", "Tillar", "SEO", "Domen"];
  const [uz, setUz] = useState(true);
  const [ru, setRu] = useState(true);
  return (
    <Frame>
      <h1 className="mb-4 text-[28px] font-bold text-ink">Sayt sozlamalari</h1>
      <div className="grid gap-4 lg:grid-cols-[200px_1fr]">
        <div className="space-y-1">
          {tabs.map((item) => (
            <button key={item} onClick={() => setTab(item)} className={cn("block w-full rounded-xl px-3 py-2 text-left text-sm", tab === item ? "bg-primary-soft text-primary" : "hover:bg-white")}>{item}</button>
          ))}
        </div>
        <section className="rounded-2xl border border-line bg-white p-5">
          {tab === "Umumiy" ? (
            <div className="space-y-3">
              <Input defaultValue="ModaUZ" />
              <div className="text-sm text-muted">moda-uz.saytstudio.uz</div>
              <Switch checked={uz} onChange={setUz} label="O'zbek" />
              <Switch checked={ru} onChange={setRu} label="Русский" />
              <div className="text-sm font-medium">Ish vaqti</div>
              {["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"].map((day) => (
                <div key={day} className="flex items-center gap-2 text-sm">
                  <span className="w-28">{day}</span>
                  <Input defaultValue={day === "Yakshanba" ? "" : "09:00"} className="h-9" />
                  <Input defaultValue={day === "Yakshanba" ? "" : "21:00"} className="h-9" />
                  {day === "Yakshanba" ? <span className="text-xs text-muted">Yopiq</span> : null}
                </div>
              ))}
            </div>
          ) : tab === "Domen" ? (
            <DomainBody />
          ) : (
            <p className="text-sm text-body">{tab} sozlamalari. O&apos;zgarishlar saytga darhol tushadi.</p>
          )}
          <Button className="mt-4" onClick={() => toast("success", "O'zgarishlar saqlandi")}>O&apos;zgarishlarni saqlash</Button>
        </section>
      </div>
    </Frame>
  );
}

function DomainBody() {
  return <DomainCard />;
}

export function PublishScreen() {
  const { slug, publish, toast } = useApp();
  const router = useRouter();
  const [value, setValue] = useState(slug);
  const taken = value === "admin" || value.length < 3;
  return (
    <Frame>
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[24px] bg-white shadow-lg lg:grid-cols-[0.8fr_1.2fr]">
        <div className="bg-gradient-to-b from-primary-soft to-white p-6">
          <div className="text-sm font-semibold">ModaUZ</div>
          <div className="mt-8 rounded-2xl bg-white p-4 shadow">
            <div className="text-lg font-bold">Zamonaviy kiyimlar to&apos;plami</div>
            <span className="mt-3 inline-flex rounded-full bg-primary px-3 py-1 text-xs text-white">Katalogni ko&apos;rish</span>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-lg font-bold"><Rocket className="size-5 text-primary" /> Saytni chop etish</div>
              <p className="text-sm text-muted">Saytingizni internetda ommaga oching.</p>
            </div>
            <Link href="/studio" aria-label="Yopish">×</Link>
          </div>
          <div className="mt-4 flex items-center gap-3 text-xs">
            {["Manzil", "Tekshiruv", "Chop etish"].map((step, index) => (
              <span key={step} className="flex items-center gap-2">
                <span className={cn("grid size-6 place-items-center rounded-full", index === 0 ? "bg-primary text-white" : "bg-slate-100")}>{index + 1}</span>
                {step}
              </span>
            ))}
          </div>
          <label className="mt-4 block text-sm font-medium">Bepul manzil (subdomen)</label>
          <div className="mt-1 flex items-center gap-2">
            <Input value={value} onChange={(event) => setValue(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))} />
            <span className="text-sm text-muted">.saytstudio.uz</span>
            <span className={cn("text-sm font-medium", taken ? "text-danger" : "text-success")}>{taken ? "Band" : "Bo'sh ✓"}</span>
          </div>
          <div className="mt-4 rounded-2xl border p-3">
            <div className="text-sm font-semibold">Chop etishdan oldin tekshiruv</div>
            <ul className="mt-2 space-y-1 text-sm">
              {["Logo bor", "Telefon raqam bor", "Mahsulotlar: 12", "Telefon versiyasi tayyor"].map((item) => (
                <li key={item} className="flex items-center gap-2"><Check className="size-4 text-success" /> {item}</li>
              ))}
              <li className="text-amber-700">SEO tavsifi yo&apos;q — qo&apos;shish tavsiya etiladi <Link href="/studio/sozlamalar" className="text-primary">Qo&apos;shish →</Link></li>
            </ul>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <Link href="/studio/domen" className="text-sm text-primary">O&apos;z domeningiz bormi? Ulash →</Link>
            <Button disabled={taken} onClick={() => { publish(value); toast("success", "Sayt chop etildi"); router.push("/chop-etildi"); }}>Chop etish</Button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function DomainScreen() {
  return (
    <div className="relative h-screen overflow-hidden bg-[#eef2f8]">
      <EditorTop variant="classic" />
      <div className="flex h-[calc(100vh-56px)]">
        <ClassicRail />
        <div className="relative min-w-0 flex-1">
          <div className="pointer-events-none h-full overflow-hidden bg-white p-8 opacity-70">
            <div className="text-4xl font-bold text-ink">Zamonaviy<br />kiyimlar</div>
            <p className="mt-2 max-w-sm text-sm text-muted">Ayollar va erkaklar uchun zamonaviy va qulay kiyimlar.</p>
            <span className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-sm text-white">Katalogni ko&apos;rish</span>
            <div className="mt-8 grid grid-cols-4 gap-3">
              {["/photos/man.jpg", "/photos/woman.jpg", "/photos/hoodie.jpg", "/photos/bag.jpg"].map((src) => (
                <div key={src} className="h-40 rounded-2xl bg-cover bg-center" style={{ backgroundImage: `url(${src})` }} />
              ))}
            </div>
          </div>
          <div className="absolute inset-0 bg-[#0f172a]/35 backdrop-blur-[2px]" />
          <div className="absolute inset-0 grid place-items-center p-4">
            <DomainCard />
          </div>
        </div>
      </div>
    </div>
  );
}

function DomainCard() {
  const { domain, domainStatus, setDomain, toast } = useApp();
  const copy = (value: string) => { navigator.clipboard.writeText(value); toast("success", "Nusxa olindi"); };
  return (
    <div className="grid w-full max-w-[920px] overflow-hidden rounded-[24px] bg-white shadow-2xl lg:grid-cols-[1fr_240px]">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-white"><Globe className="size-5" /></span>
            <div>
              <h1 className="text-lg font-bold">O&apos;z domeningizni ulash</h1>
              <p className="text-sm text-muted">Saytingizni o&apos;z domeningiz (masalan, modauz.uz) bilan ishlating.</p>
            </div>
          </div>
          <Link href="/studio" className="grid size-8 place-items-center rounded-full hover:bg-slate-100" aria-label="Yopish">×</Link>
        </div>
        <label className="mt-4 block text-sm font-medium">Domeningiz</label>
        <div className="mt-1 flex gap-2">
          <span className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-line px-3">
            <Link2 className="size-4 text-muted" />
            <input value={domain} onChange={(event) => setDomain(event.target.value, "idle")} className="w-full bg-transparent text-sm outline-none" />
          </span>
          <Button onClick={() => { setDomain(domain || "modauz.uz", "pending"); toast("info", "DNS tekshirilmoqda"); }}>Tekshirish</Button>
        </div>
        <ol className="mt-4 space-y-3 text-sm">
          <li className="flex gap-3 rounded-2xl border border-line p-3">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-xs text-white">1</span>
            <div className="flex-1">
              <b>Domen sotuvchisi paneliga kiring</b>
              <p className="text-muted">Domeningizni ro&apos;yxatdan o&apos;tkazgan provayder (masalan, Uzum Domains, Reg.uz, Nic.uz va boshqalar) paneliga kiring.</p>
            </div>
            <ExternalLink className="size-4 text-muted" />
          </li>
          <li className="rounded-2xl border border-line p-3">
            <div className="flex gap-3"><span className="grid size-7 place-items-center rounded-full bg-primary text-xs text-white">2</span><div><b>Quyidagi yozuvlarni qo&apos;shing</b><p className="text-muted">Domeningiz DNS sozlamalariga quyidagi yozuvlarni kiriting:</p></div></div>
            <table className="mt-2 w-full text-left text-xs">
              <thead className="text-muted"><tr><th className="py-1">Turi</th><th>Nomi</th><th>Qiymati</th><th /></tr></thead>
              <tbody>
                <tr className="border-t border-line"><td className="py-2">A</td><td>@</td><td>{DNS.aRecord}</td><td><button type="button" onClick={() => copy(DNS.aRecord)} aria-label="Nusxa"><Copy className="size-3.5 text-primary" /></button></td></tr>
                <tr className="border-t border-line"><td className="py-2">CNAME</td><td>www</td><td>{DNS.cnameValue}</td><td><button type="button" onClick={() => copy(DNS.cnameValue)} aria-label="Nusxa"><Copy className="size-3.5 text-primary" /></button></td></tr>
              </tbody>
            </table>
          </li>
          <li className="flex items-center gap-3 rounded-2xl border border-line p-3">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-xs text-white">3</span>
            <div className="flex-1"><b>Tekshirish</b><p className="text-muted">Yozuvlarni qo&apos;shib bo&apos;lgach, ulanishni tekshiramiz.</p></div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs text-primary">{domainStatus === "pending" ? "Kutilmoqda... (odatda 5–30 daqiqa)" : "Hali tekshirilmagan"}</span>
          </li>
        </ol>
      </div>
      <aside className="bg-gradient-to-b from-emerald-50 to-white p-5">
        <div className="grid size-16 place-items-center">
          <ShieldCheck className="size-12 text-emerald-500" />
        </div>
        <div className="mt-3 text-lg font-bold leading-tight">SSL (https) avtomatik ulanadi</div>
        <p className="mt-2 text-sm text-muted">Domen muvaffaqiyatli ulangandan so&apos;ng, saytning xavfsiz (https) versiyasi avtomatik ravishda faollashadi.</p>
        <ul className="mt-4 space-y-2 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-800">
          <li className="flex gap-2"><Check className="size-4" /> Xavfsiz ulanish (https)</li>
          <li className="flex gap-2"><Check className="size-4" /> Avtomatik sertifikat</li>
          <li className="flex gap-2"><Check className="size-4" /> Qo&apos;shimcha sozlash shart emas</li>
        </ul>
      </aside>
    </div>
  );
}

export function HelpScreen() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Assalomu alaykum! Sayt va biznes bo'yicha yozing." },
    { from: "user", text: "Mahsulotlarni qanday qo'shaman?" },
    { from: "bot", text: "1. Mahsulotlar bo'limini oching. 2. + Mahsulot tugmasini bosing. 3. Rasm, narx va o'lchamni kiriting." },
  ]);
  const [text, setText] = useState("");
  return (
    <Frame>
      <div className="ml-auto flex h-[calc(100vh-120px)] w-full max-w-md flex-col rounded-2xl border border-line bg-white">
        <div className="border-b border-line p-4">
          <div className="font-semibold">Yordamchi</div>
          <div className="text-xs text-success">Onlayn · Sayt va biznes bo&apos;yicha maslahat</div>
        </div>
        <div className="flex-1 space-y-3 overflow-auto p-4 text-sm">
          {messages.map((message, index) => (
            <div key={index} className={cn("max-w-[90%] rounded-2xl px-3 py-2", message.from === "user" ? "ml-auto bg-primary-soft" : "bg-slate-50")}>{message.text}</div>
          ))}
          <Link href="/studio/mahsulotlar" className="inline-flex rounded-lg bg-primary px-3 py-2 text-white">Mahsulotlar bo&apos;limiga o&apos;tish</Link>
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-800">Maslahat: bosh qismga aksiya banneri qo&apos;shsangiz, e&apos;tibor oshadi.
            <Link href="/studio/aksiya" className="mt-2 block font-medium">Qo&apos;shish</Link>
          </div>
        </div>
        <form
          className="flex gap-2 border-t border-line p-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!text.trim()) return;
            setMessages((curr) => [...curr, { from: "user", text }, { from: "bot", text: "Yozib oldim. Shu bo'limni ochib beraman." }]);
            setText("");
          }}
        >
          <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Savolingizni yozing..." className="h-10 flex-1 rounded-[10px] border border-line px-3 text-sm" />
          <button className="grid size-10 place-items-center rounded-[10px] bg-primary text-white" aria-label="Yuborish"><Send className="size-4" /></button>
        </form>
      </div>
    </Frame>
  );
}

export function PreviewScreen() {
  const [device, setDevice] = useState<"desktop" | "tablet" | "phone">("phone");
  return (
    <div className="min-h-screen bg-[#1e293b] text-white">
      <div className="flex h-14 items-center gap-3 px-4">
        <span className="text-sm">Ko&apos;rish rejimi</span>
        <div className="flex rounded-lg bg-white/10 p-1 text-xs">
          {(["desktop", "tablet", "phone"] as const).map((item) => (
            <button key={item} onClick={() => setDevice(item)} className={cn("rounded-md px-3 py-1", device === item && "bg-white text-ink")}>{item}</button>
          ))}
        </div>
        <Link href="/studio" className="ml-auto rounded-lg border border-white/20 px-3 py-1.5 text-sm">Tahrirga qaytish</Link>
        <Link href="/studio/chop-etish" className="rounded-lg bg-primary px-3 py-1.5 text-sm">Chop etish</Link>
      </div>
      <div className="flex justify-center gap-8 py-8">
        <div className={cn("overflow-hidden bg-white text-ink shadow-lg", device === "phone" ? "w-[390px] rounded-[36px] border-[10px] border-black" : "w-[900px] rounded-xl")}>
          <iframe title="Ko'rinish" src="/s/moda-uz" className="h-[700px] w-full" />
        </div>
        <div className="h-fit rounded-2xl bg-white p-4 text-ink">
          <div className="font-semibold">Telefoningizda oching</div>
          <div className="mt-2 grid size-28 place-items-center rounded-lg bg-slate-100 text-xs">QR</div>
          <div className="mt-2 text-xs text-muted">moda-uz.saytstudio.uz</div>
        </div>
      </div>
    </div>
  );
}

export function StatesScreen() {
  const { toast } = useApp();
  return (
    <div className="min-h-screen bg-[#eef3fb] px-8 py-6">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="h-6 w-px bg-line" />
          <h1 className="text-lg font-semibold text-ink">UI States — Asosiy holatlar (UI States)</h1>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-3 py-1.5 text-sm text-primary">Design System</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Bo'sh holat — Mahsulotlar">
          <div className="mx-auto grid size-28 place-items-center rounded-3xl bg-primary-soft text-5xl">📦</div>
          <h2 className="mt-3 text-center text-lg font-bold">Hali mahsulot yo&apos;q</h2>
          <p className="mt-1 text-center text-sm text-muted">Do&apos;koningizda ko&apos;rsatiladigan birinchi mahsulotni qo&apos;shing.</p>
          <div className="mt-4 flex justify-center"><Button onClick={() => toast("info", "Mahsulot formasi")}>+ Birinchi mahsulotni qo&apos;shing</Button></div>
        </Card>
        <Card title="Bo'sh holat — Buyurtmalar">
          <div className="mx-auto grid size-28 place-items-center rounded-full bg-primary-soft text-4xl">🛒</div>
          <h2 className="mt-3 text-center text-lg font-bold">Buyurtmalar shu yerda paydo bo&apos;ladi</h2>
          <p className="mt-1 text-center text-sm text-muted">Mijozlar buyurtma berganidan so&apos;ng, ular ro&apos;yxati shu yerda ko&apos;rinadi.</p>
        </Card>
        <Card title="Yuklanish holati — Jadval (Skeleton)">
          <div className="space-y-3">{[1, 2, 3, 4].map((item) => <div key={item} className="flex gap-3"><div className="size-8 animate-pulse rounded-lg bg-slate-200" /><div className="h-8 flex-1 animate-pulse rounded-lg bg-slate-100" /></div>)}</div>
        </Card>
        <Card title="Xatolik holati — Internet">
          <div className="mx-auto grid size-28 place-items-center rounded-full bg-red-50 text-4xl">📶</div>
          <h2 className="mt-3 text-center text-lg font-bold">Internet aloqasi yo&apos;q</h2>
          <p className="mt-1 text-center text-sm text-muted">Iltimos, internet aloqangizni tekshirib, qayta urinib ko&apos;ring.</p>
          <div className="mt-4 flex justify-center"><Button variant="secondary" onClick={() => toast("info", "Qayta urinish")}>Qayta urinish</Button></div>
        </Card>
        <Card title="Xabarlar (Toast)">
          <div className="space-y-2 text-sm">
            <div className="flex items-start justify-between rounded-xl bg-emerald-50 px-3 py-2 text-emerald-800"><span><b>Saqlandi</b><br />O&apos;zgarishlar muvaffaqiyatli saqlandi.</span><button aria-label="Yopish">×</button></div>
            <div className="flex items-start justify-between rounded-xl bg-red-50 px-3 py-2 text-red-700"><span><b>Rasm yuklanmadi</b><br />Fayl hajmi 5 MB dan oshmasligi kerak.</span><button aria-label="Yopish">×</button></div>
            <div className="flex items-start justify-between rounded-xl bg-primary-soft px-3 py-2 text-primary"><span><b>Ma&apos;lumot</b><br />Bo&apos;lim sozlamalari yangilandi.</span><button aria-label="Yopish">×</button></div>
          </div>
        </Card>
        <Card title="Tasdiqlash oynasi (Confirm)">
          <div className="rounded-2xl border border-line p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-red-50 text-red-500">🗑</span>
              <div className="flex-1">
                <div className="font-semibold">Bo&apos;limni o&apos;chirasizmi?</div>
                <p className="text-sm text-muted">Ushbu bo&apos;lim va undagi barcha ma&apos;lumotlar butunlay o&apos;chirib tashlanadi. Bu amalni qaytarib bo&apos;lmaydi.</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary">Bekor qilish</Button>
              <Button variant="danger" onClick={() => toast("info", "Bo'lim o'chirildi")}>O&apos;chirish</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      <div className="mb-3 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs">{title}</div>
      {children}
    </section>
  );
}

export function CopyChip({ text }: { text: string }) {
  const { toast } = useApp();
  return (
    <button onClick={() => { navigator.clipboard.writeText(text); toast("success", "Nusxa olindi"); }} className="inline-flex items-center gap-1 text-primary">
      <Copy className="size-3" /> {text}
    </button>
  );
}
