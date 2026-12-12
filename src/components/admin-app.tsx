"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  Blocks,
  CreditCard,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  LineChart,
  Megaphone,
  Search,
  Settings,
  Sparkles,
  Store,
  Users,
  Activity,
  Receipt,
  Shield,
} from "lucide-react";
import { Logo } from "./logo";
import { Badge, Button, Input } from "./ui";
import { adminClients, tickets, templates } from "@/lib/data/seed";
import { PLANS, som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/admin", label: "Umumiy", icon: LayoutDashboard },
  { href: "/admin/mijozlar", label: "Mijozlar", icon: Users },
  { href: "/admin/saytlar", label: "Saytlar", icon: Store },
  { href: "/admin/tolovlar", label: "To'lovlar", icon: CreditCard },
  { href: "/admin/tariflar", label: "Tariflar", icon: Receipt },
  { href: "/admin/domenlar", label: "Domenlar", icon: Globe },
  { href: "/admin/shablonlar", label: "Shablonlar", icon: Blocks },
  { href: "/admin/murojaatlar", label: "Murojaatlar", icon: LifeBuoy, badge: "12" },
  { href: "/admin/ai", label: "AI sarfi", icon: Sparkles },
  { href: "/admin/elonlar", label: "E'lonlar", icon: Megaphone },
  { href: "/admin/leadlar", label: "Leadlar", icon: LineChart },
  { href: "/admin/hisobotlar", label: "Hisobotlar", icon: LineChart },
  { href: "/admin/jamoa", label: "Jamoa", icon: Shield },
  { href: "/admin/tizim", label: "Tizim holati", icon: Activity },
  { href: "/admin/sozlamalar", label: "Sozlamalar", icon: Settings },
];

export function AdminShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const { support, setSupport } = useApp();
  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      {support ? (
        <div className="flex items-center justify-between bg-[#ff6a00] px-4 py-2 text-sm font-medium text-white">
          <span>Support rejimi: Siz {support.client} akkauntidasiz · Barcha harakatlar yozib boriladi · Mijozga xabar berildi</span>
          <button onClick={() => setSupport(null)} className="rounded-lg bg-white px-3 py-1 text-ink">Chiqish</button>
        </div>
      ) : null}
      <div className="flex">
        <aside className="sticky top-0 flex h-screen w-[240px] shrink-0 flex-col bg-[#071428] px-3 py-4 text-white">
          <Logo size={28} tone="light" compact className="px-2" />
          <div className="mx-2 mt-2 inline-flex w-fit items-center gap-1 rounded-full border border-red-400/70 bg-red-500/10 px-2 py-0.5 text-[11px] text-red-200">Super-admin</div>
          <nav className="mt-4 space-y-0.5 overflow-auto">
            {nav.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className={cn("flex h-9 items-center gap-2 rounded-lg px-2 text-[13px]", active ? "bg-primary text-white" : "text-white/75 hover:bg-white/5")}>
                  <Icon className="size-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge ? <span className="rounded-full bg-red-500 px-1.5 text-[10px]">{item.badge}</span> : null}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="flex h-16 items-center gap-3 border-b border-line bg-white px-5">
            <div className="min-w-0">
              <div className="font-semibold text-ink">{title}</div>
              {subtitle ? <div className="text-xs text-muted">{subtitle}</div> : null}
            </div>
            <label className="ml-auto flex h-10 w-[280px] items-center gap-2 rounded-xl border border-line px-3 text-sm text-muted">
              <Search className="size-4" />
              <span className="flex-1">Mijoz, sayt, telefon...</span>
              <kbd className="text-[11px]">Ctrl+K</kbd>
            </label>
            <Bell className="size-5 text-muted" />
            <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">A</span>
          </header>
          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

const statusTone = {
  faol: "green",
  sinov: "orange",
  muddati: "orange",
  tolamagan: "red",
  blok: "red",
} as const;

export function AdminHome() {
  const line = [78, 82, 80, 88, 92, 90, 98, 104, 108, 112, 118, 128];
  const max = 140;
  const bars = [
    ["Kiyim", 42],
    ["Atir", 24],
    ["Kafe", 21],
    ["Klinika", 18],
    ["Salon", 14],
  ];
  return (
    <AdminShell title="Umumiy ko'rsatkichlar" subtitle="Sayt Studio platformasining umumiy holati va asosiy statistikalari.">
      <div className="grid gap-3 md:grid-cols-5">
        {[
          ["Faol mijozlar", "128", "+12%", "bg-sky-50", "O'tgan oyga nisbatan"],
          ["Oylik tushum", som(28450000), "+18%", "bg-emerald-50", "O'tgan oyga nisbatan"],
          ["Yangi ro'yxatdan o'tganlar (7 kun)", "23", "+28%", "bg-violet-50", "O'tgan 7 kunda"],
          ["Sinov muddati tugayotganlar", "9", "+50%", "bg-amber-50", "Keyingi 7 kunda"],
          ["To'lanmagan", "5", "0%", "bg-red-50", "To'lov muddati o'tganlar"],
        ].map(([label, value, trend, bg, hint]) => (
          <article key={label} className={`rounded-2xl border border-white p-4 ${bg}`}>
            <div className="text-xs text-muted">{label}</div>
            <div className="mt-1 text-[22px] font-bold tracking-tight text-ink">{value}</div>
            <div className="text-xs font-medium text-success">{trend}</div>
            <div className="text-[11px] text-muted">{hint}</div>
          </article>
        ))}
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="font-semibold">Mijozlar o&apos;sishi</div>
          <svg viewBox="0 0 640 180" className="mt-2 h-44 w-full">
            <polyline fill="none" stroke="#0060FF" strokeWidth="2.5" points={line.map((v, i) => `${20 + i * 54},${160 - (v / max) * 140}`).join(" ")} />
            {line.map((v, i) => (
              <circle key={i} cx={20 + i * 54} cy={160 - (v / max) * 140} r="3" fill="#0060FF" />
            ))}
            <text x="590" y="28" fontSize="12" fill="#0060FF">128</text>
          </svg>
        </section>
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="font-semibold">Sohalar bo&apos;yicha</div>
          <div className="mt-4 flex h-40 items-end gap-3">
            {bars.map(([name, value]) => (
              <div key={name} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs font-semibold">{value}</span>
                <div className="w-full rounded-t-md bg-primary" style={{ height: `${(Number(value) / 42) * 120}px`, opacity: 0.45 + Number(value) / 80 }} />
                <span className="text-[11px] text-muted">{name}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="font-semibold">Oxirgi mijozlar</div>
          <Link href="/admin/mijozlar" className="text-sm text-primary">Barcha mijozlar →</Link>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs text-muted">
            <tr>{["#", "Biznes nomi", "Soha", "Tarif", "Holat", "Sayt", "Sana", "Amallar"].map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {adminClients.slice(0, 5).map((client, index) => (
              <tr key={client.id} className="border-t border-line">
                <td className="px-3 py-3">{index + 1}</td>
                <td className="px-3 py-3"><div className="font-medium">{client.name}</div><div className="text-xs text-primary">{client.url}</div></td>
                <td>{client.niche}</td>
                <td><Badge tone={client.plan === "biznes" ? "gold" : "blue"}>{client.plan === "biznes" ? "Biznes" : "Start"}</Badge></td>
                <td><Badge tone={statusTone[client.status]}>{client.status}</Badge></td>
                <td className="text-primary">{client.url}</td>
                <td className="text-muted">{client.activity}</td>
                <td><Link href={`/admin/mijozlar/${client.id}`} className="text-primary">Ko&apos;rish</Link> · <Link href="/admin/support" className="text-primary">Kirish</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </AdminShell>
  );
}

export function AdminClients() {
  const [selected, setSelected] = useState<string[]>(["a1", "a2"]);
  const [menu, setMenu] = useState<string | null>("a2");
  const { setSupport } = useApp();
  const router = useRouter();
  return (
    <AdminShell title="Mijozlar" subtitle="Platforma mijozlari, tariflari va holati">
      <div className="mb-3 flex flex-wrap gap-2 text-sm">
        {[["Hammasi", 214], ["Faol", 128], ["Sinovda", 41], ["Muddati o'tgan", 18], ["To'lamagan", 5], ["Bloklangan", 3]].map(([label, count], index) => (
          <span key={String(label)} className={cn("rounded-full px-3 py-1", index === 0 ? "bg-primary text-white" : "bg-white ring-1 ring-line")}>{label} {count}</span>
        ))}
      </div>
      {selected.length ? (
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-primary-soft px-3 py-2 text-sm">
          {selected.length} ta tanlandi
          <button>Xabar yuborish</button>
          <button>Excel</button>
          <button className="ml-auto" onClick={() => setSelected([])}>Tanlovni bekor qilish</button>
        </div>
      ) : null}
      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-slate-50 text-muted">
            <tr>{["", "Biznes", "Egasi", "Soha", "Tarif", "Holat", "MRR", "Faollik", ""].map((head, index) => <th key={`${head}-${index}`} className="px-3 py-2 font-medium">{head}</th>)}</tr>
          </thead>
          <tbody>
            {adminClients.map((client) => (
              <tr key={client.id} className="border-t border-line">
                <td className="px-3"><input type="checkbox" checked={selected.includes(client.id)} onChange={() => setSelected((curr) => curr.includes(client.id) ? curr.filter((id) => id !== client.id) : [...curr, client.id])} /></td>
                <td className="px-3 py-3"><div className="font-medium">{client.name}</div><div className="text-xs text-primary">{client.url}</div></td>
                <td>{client.owner}<div className="text-xs text-muted">{client.phone}</div></td>
                <td>{client.niche}</td>
                <td><Badge tone={client.plan === "biznes" ? "gold" : "blue"}>{client.plan === "biznes" ? "Biznes" : "Start"}</Badge></td>
                <td><Badge tone={statusTone[client.status]}>{client.status}</Badge></td>
                <td>{som(client.mrr)}</td>
                <td className="text-muted">{client.activity}</td>
                <td className="relative">
                  <button onClick={() => setMenu(menu === client.id ? null : client.id)} className="px-2">···</button>
                  {menu === client.id ? (
                    <div className="absolute right-2 z-10 w-52 rounded-xl border border-line bg-white p-1 shadow-lg">
                      <Link href={`/admin/mijozlar/${client.id}`} className="block rounded-lg px-3 py-2 hover:bg-slate-50">Profilni ochish</Link>
                      <button className="block w-full rounded-lg px-3 py-2 text-left hover:bg-slate-50" onClick={() => { setSupport({ client: client.name, reason: "#SUP-7842", permission: "edit" }); router.push("/admin/support"); }}>Support rejimida kirish</button>
                      <div className="px-3 py-2 text-danger">Bloklash</div>
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

export function AdminClient({ id }: { id: string }) {
  const client = adminClients.find((item) => item.id === id) ?? adminClients[0];
  const { setSupport } = useApp();
  const router = useRouter();
  const [block, setBlock] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <AdminShell title={client.name} subtitle={`${client.owner} · ${client.phone}`}>
      <div className="mb-4 flex flex-wrap gap-2">
        <Badge tone="gold">Biznes</Badge>
        <Badge tone="green">Faol</Badge>
        <Button onClick={() => { setSupport({ client: client.name, reason: "#SUP-7842 — To'lov muammosi", permission: "edit" }); router.push("/admin/support"); }}>Support rejimida kirish</Button>
        <Button variant="secondary">Tarifni o&apos;zgartirish</Button>
        <Button variant="danger-soft" onClick={() => setBlock(true)}>Bloklash</Button>
      </div>
      <section className="rounded-2xl border border-line bg-white p-4 text-sm">
        <div>Sayt: {client.url}</div>
        <div>MRR: {som(client.mrr)}</div>
        <div>Oxirgi faollik: {client.activity}</div>
      </section>
      {block ? (
        <div className="mt-4 max-w-md rounded-2xl border border-line bg-white p-4">
          <div className="font-semibold text-danger">Mijozni bloklash?</div>
          <Input className="mt-2" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Sabab" />
          <Button className="mt-3" variant="danger" disabled={!reason} onClick={() => setBlock(false)}>Bloklash</Button>
        </div>
      ) : null}
    </AdminShell>
  );
}

export function AdminSimple({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return <AdminShell title={title} subtitle={subtitle}>{children}</AdminShell>;
}

export function Payments() {
  return (
    <AdminShell title="To'lovlar va tushum" subtitle="Oxirgi 12 oy">
      <div className="grid gap-3 md:grid-cols-5">
        {[
          ["Bu oy tushum", som(28450000)],
          ["MRR", som(27600000)],
          ["ARPU", som(222656)],
          ["Muvaffaqiyatsiz", "4"],
          ["Qaytarilgan", som(1800000)],
        ].map(([label, value]) => (
          <article key={label} className="rounded-2xl bg-white p-4 shadow-sm"><div className="text-xs text-muted">{label}</div><div className="text-lg font-semibold">{value}</div></article>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-white p-4 text-sm">Jami 12 oy {som(237050000)} · o&apos;sish +72%</div>
    </AdminShell>
  );
}

export function PlansEditor() {
  const [price, setPrice] = useState(720000);
  const { toast } = useApp();
  return (
    <AdminShell title="Tariflar" subtitle="Obunalar muharriri">
      <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
        <div className="space-y-2">
          {PLANS.map((plan) => (
            <div key={plan.id} className={cn("rounded-xl border bg-white p-3", plan.id === "biznes" && "border-primary")}>
              <div className="font-semibold">{plan.name}</div>
              <div className="text-sm text-muted">{som(plan.monthly)}</div>
            </div>
          ))}
        </div>
        <section className="rounded-2xl bg-white p-5">
          <h2 className="font-semibold">Biznes tarifini tahrirlash</h2>
          <label className="mt-3 block text-sm">Oylik narx
            <Input type="number" value={price} onChange={(event) => setPrice(Number(event.target.value))} className="mt-1" />
          </label>
          <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Narx o&apos;zgarishi faqat yangi obunalarga qo&apos;llanadi. 64 mijoz joriy narxda qoladi.</p>
          <Button className="mt-3" onClick={() => toast("success", "Tarif saqlandi")}>Saqlash</Button>
        </section>
      </div>
    </AdminShell>
  );
}

export function Tickets() {
  const [active, setActive] = useState(tickets[0].id);
  const ticket = tickets.find((item) => item.id === active) ?? tickets[0];
  const [reply, setReply] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  return (
    <AdminShell title="Murojaatlar" subtitle="Support navbati">
      <div className="grid gap-3 lg:grid-cols-[280px_1fr_240px]">
        <div className="rounded-2xl bg-white">
          {tickets.map((item) => (
            <button key={item.id} onClick={() => setActive(item.id)} className={cn("block w-full border-b px-3 py-3 text-left text-sm", item.id === active && "bg-primary-soft")}>
              <div className="font-medium">{item.client}</div>
              <div className="text-xs text-muted">{item.subject}</div>
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-white p-4">
          <div className="text-sm font-semibold">{ticket.id} · {ticket.subject}</div>
          <div className="mt-3 rounded-xl bg-slate-100 p-3 text-sm">To&apos;lov o&apos;tmayapti, chek chiqmadi.</div>
          {sent.map((item) => <div key={item} className="mt-2 rounded-xl bg-primary-soft p-3 text-sm">{item}</div>)}
          <form className="mt-3 flex gap-2" onSubmit={(event) => { event.preventDefault(); if (!reply) return; setSent((curr) => [...curr, reply]); setReply(""); }}>
            <input value={reply} onChange={(event) => setReply(event.target.value)} className="h-10 flex-1 rounded-xl border px-3 text-sm" placeholder="Javob yozing" />
            <Button type="submit">Yuborish</Button>
          </form>
        </div>
        <aside className="rounded-2xl bg-white p-4 text-sm">
          <div className="font-semibold">{ticket.client}</div>
          <div className="mt-2 text-danger">Javob berish: {ticket.sla} qoldi</div>
          <Link href="/admin/support" className="mt-3 block text-primary">Support rejimida kirish</Link>
        </aside>
      </div>
    </AdminShell>
  );
}

export function SupportGate() {
  const { support, setSupport } = useApp();
  const [reason, setReason] = useState("#SUP-7842 — To'lov muammosi");
  const [permission, setPermission] = useState<"view" | "edit">("edit");
  const [entered, setEntered] = useState(Boolean(support));
  return (
    <AdminShell title="Support rejimi" subtitle="Mijoz akkauntiga kirish">
      {!entered ? (
        <div className="mx-auto max-w-md rounded-[20px] bg-white p-5 shadow-lg">
          <h2 className="font-semibold">ModaUZ akkauntiga kirasizmi?</h2>
          <Input className="mt-3" value={reason} onChange={(event) => setReason(event.target.value)} />
          <div className="mt-3 space-y-2 text-sm">
            <label className="flex gap-2"><input type="radio" checked={permission === "view"} onChange={() => setPermission("view")} /> Faqat ko&apos;rish</label>
            <label className="flex gap-2"><input type="radio" checked={permission === "edit"} onChange={() => setPermission("edit")} /> Tahrirlash</label>
          </div>
          <Button className="mt-4" disabled={!reason} onClick={() => { setSupport({ client: "ModaUZ", reason, permission }); setEntered(true); }}>Kirish</Button>
        </div>
      ) : (
        <div>
          <p className="mb-3 text-sm">Siz mijoz muharriridasiz. Banner yuqorida.</p>
          <Link href="/studio" className="text-primary">Muharrirni ochish</Link>
        </div>
      )}
    </AdminShell>
  );
}

export function LoginAdmin() {
  const [code, setCode] = useState(["4", "8", "2", "6", "0", "9"]);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center gap-6 bg-[#071433] bg-[radial-gradient(circle_at_80%_20%,#1d4ed8_0%,transparent_40%)] px-6">
      <form className="w-[380px] rounded-[24px] bg-white p-6 shadow-lg" onSubmit={(event) => { event.preventDefault(); router.push("/admin"); }}>
        <div className="flex justify-center"><Logo /></div>
        <div className="mx-auto mt-3 w-fit rounded-full border border-red-300 bg-red-50 px-3 py-0.5 text-xs text-danger">Super-admin</div>
        <h1 className="mt-4 text-center text-xl font-bold">Administrator paneliga kirish</h1>
        <p className="text-center text-sm text-muted">Sayt Studio platformasini boshqarish uchun tizimga kiring.</p>
        <label className="mt-4 block text-sm font-medium">Email *</label>
        <Input className="mt-1" type="email" defaultValue="admin@saytstudio.uz" />
        <label className="mt-3 block text-sm font-medium">Parol *</label>
        <Input className="mt-1" type="password" defaultValue="password12" />
        <Button className="mt-4 w-full" type="submit">Kirish</Button>
        <p className="mt-3 text-center text-xs text-muted">Har bir kirish harakatlar tarixiga yoziladi.</p>
      </form>
      <form className="w-[380px] rounded-[24px] bg-white p-6 shadow-lg" onSubmit={(event) => { event.preventDefault(); router.push("/admin"); }}>
        <div className="flex justify-center"><Logo /></div>
        <div className="mx-auto mt-3 w-fit rounded-full border border-red-300 bg-red-50 px-3 py-0.5 text-xs text-danger">Super-admin</div>
        <h2 className="mt-4 text-center text-xl font-bold">Tasdiqlash kodi</h2>
        <p className="text-center text-sm text-muted">6 xonali kodni kiriting.</p>
        <div className="mt-4 flex justify-center gap-2">
          {code.map((digit, index) => (
            <input key={index} value={digit} maxLength={1} onChange={(event) => setCode((curr) => curr.map((item, i) => i === index ? event.target.value : item))} className="h-12 w-10 rounded-xl border border-primary text-center text-lg" />
          ))}
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked /> Bu qurilmani 30 kun eslab qolish</label>
        <button type="button" className="mt-2 text-sm text-primary">Zaxira kod bilan kirish</button>
        <Button className="mt-4 w-full" type="submit">Tasdiqlash va kirish</Button>
      </form>
    </div>
  );
}

export function TemplatesAdmin() {
  return (
    <AdminShell title="Shablonlar" subtitle="28 ta shablon">
      <div className="grid gap-3 md:grid-cols-3">
        {templates.map((template) => (
          <article key={template.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <img src={template.image} alt="" className="h-28 w-full object-cover" />
            <div className="p-3 text-sm">
              <div className="font-semibold">{template.name}</div>
              <div className="text-muted">{template.niche} · v1.4</div>
              <Badge tone="green">Faol</Badge>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}

export function GenericTable({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <AdminShell title={title}>
      <div className="overflow-hidden rounded-2xl bg-white">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-4 gap-2 border-b border-line px-4 py-3 text-sm">
            {row.map((cell, cellIndex) => <span key={cellIndex}>{cell}</span>)}
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
