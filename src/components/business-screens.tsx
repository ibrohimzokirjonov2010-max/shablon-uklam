"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Download,
  Phone,
  Plus,
  Rocket,
  Search,
  Send,
  Trash2,
} from "lucide-react";
import { ClassicRail, EditorTop } from "./editor-shell";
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

export function CustomersScreen() {
  const { customers, setCustomerNote } = useApp();
  const [id, setId] = useState(customers[0]?.id);
  const [tag, setTag] = useState("Barchasi");
  const current = customers.find((customer) => customer.id === id);
  const list = customers.filter((customer) => tag === "Barchasi" || customer.tags.includes(tag));
  return (
    <Frame>
      <h1 className="mb-4 text-[28px] font-bold text-ink">Mijozlar</h1>
      <div className="mb-3 flex gap-2">
        {["Barchasi", "Doimiy", "Yangi", "VIP"].map((item) => (
          <button key={item} onClick={() => setTag(item)} className={cn("h-8 rounded-full px-3 text-sm", tag === item ? "bg-primary text-white" : "bg-white ring-1 ring-line")}>{item}</button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          {list.map((customer) => (
            <button key={customer.id} onClick={() => setId(customer.id)} className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left hover:bg-slate-50">
              <span className="grid size-9 place-items-center rounded-full bg-primary-soft text-xs font-semibold text-primary">{customer.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}</span>
              <span className="flex-1">
                <span className="block font-medium text-ink">{customer.name}</span>
                <span className="text-xs text-muted">{customer.phone}</span>
              </span>
              <span className="text-sm">{som(customer.spent)}</span>
            </button>
          ))}
        </div>
        {current ? (
          <aside className="rounded-2xl border border-line bg-white p-4">
            <div className="font-semibold text-ink">{current.name}</div>
            <div className="mt-1 flex gap-1">{current.tags.map((item) => <Badge key={item} tone={item === "VIP" ? "gold" : item === "Yangi" ? "blue" : "green"}>{item}</Badge>)}</div>
            <p className="mt-3 text-sm text-muted">{current.orders} ta buyurtma · oxirgisi {current.lastOrder}</p>
            <textarea value={current.note} onChange={(event) => setCustomerNote(current.id, event.target.value)} className="mt-3 min-h-24 w-full rounded-xl border border-line p-2 text-sm" placeholder="Eslatma" />
            <Button className="mt-3 w-full" onClick={() => window.open(`https://t.me/${current.phone}`, "_blank")}>Telegram&apos;da yozish</Button>
          </aside>
        ) : null}
      </div>
    </Frame>
  );
}

export function AnalyticsScreen() {
  const points = [40, 55, 48, 70, 66, 90, 84, 120, 110, 140, 160];
  const max = Math.max(...points);
  return (
    <Frame>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-[28px] font-bold text-ink">Statistika va tahlil</h1>
        <Segmented value="30" onChange={() => undefined} options={[{ id: "7", label: "7 kun" }, { id: "30", label: "30 kun" }, { id: "90", label: "3 oy" }]} />
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {[
          ["Tashriflar", "24 580", "+32% · oldingi 18 640"],
          ["Buyurtmalar", "428", "+46% · oldingi 293"],
          ["Konversiya", "1,74%", "+0,36 p.p."],
          ["O'rtacha chek", som(780000), "+12%"],
        ].map(([label, value, trend]) => (
          <article key={label} className="rounded-2xl border border-line bg-white p-4">
            <div className="text-sm text-muted">{label}</div>
            <div className="text-2xl font-semibold text-ink">{value}</div>
            <div className="text-xs text-success">{trend}</div>
          </article>
        ))}
      </div>
      <section className="mt-4 rounded-2xl border border-line bg-white p-4">
        <div className="mb-2 font-semibold">Daromad · {som(333840000)}</div>
        <svg viewBox="0 0 640 180" className="h-44 w-full">
          <polyline fill="none" stroke="#0060FF" strokeWidth="3" points={points.map((value, index) => `${index * 60 + 20},${160 - (value / max) * 140}`).join(" ")} />
        </svg>
      </section>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="mb-2 font-semibold">Eng ko&apos;p sotilgan</div>
          {[["Hoodie Classic", "128"], ["Krossovka Premium", "97"], ["Futbolka Basic", "76"], ["Shim Cargo", "54"], ["Sviter Knit", "41"]].map(([name, count], index) => (
            <div key={name} className="mb-2">
              <div className="flex justify-between text-sm"><span>{index + 1}. {name}</span><span>{count} ta</span></div>
              <div className="h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-primary" style={{ width: `${90 - index * 12}%` }} /></div>
            </div>
          ))}
        </section>
        <section className="rounded-2xl border border-line bg-white p-4">
          <div className="mb-2 font-semibold">Trafik manbalari</div>
          {[
            ["Instagram", "42,6%", "#0060FF"],
            ["Telegram", "24,8%", "#14b8a6"],
            ["Google", "18,3%", "#7c3aed"],
            ["To'g'ridan-to'g'ri", "14,3%", "#94a3b8"],
          ].map(([name, value, color]) => (
            <div key={name} className="flex items-center justify-between py-1.5 text-sm">
              <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: color }} />{name}</span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </section>
      </div>
    </Frame>
  );
}

export function BillingScreen() {
  const { account, setPlan, toast } = useApp();
  const [method, setMethod] = useState("click");
  return (
    <Frame>
      <h1 className="mb-4 text-[28px] font-bold text-ink">To&apos;lov va tarif</h1>
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted">Joriy tarif</div>
              <div className="text-2xl font-bold text-ink">{PLANS.find((plan) => plan.id === account.plan)?.name}</div>
            </div>
            <Badge tone="green">Faol</Badge>
          </div>
          <p className="mt-2 text-sm text-muted">Keyingi yangilanish: 10.01.2027 (30 kun qoldi)</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {PLANS.map((plan) => (
              <button key={plan.id} onClick={() => { setPlan(plan.id); toast("success", `${plan.name} tanlandi`); }} className={cn("rounded-xl border p-3 text-left text-sm", account.plan === plan.id ? "border-primary bg-primary-soft" : "border-line")}>
                <div className="font-semibold">{plan.name}</div>
                <div className="text-xs text-muted">{som(plan.monthly)} / oy</div>
              </button>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="font-semibold">Foydalanish</div>
          <Usage label="Mahsulotlar 24 / 500" value={12} />
          <Usage label="Rasmlar 1.2 / 5 GB" value={24} />
        </section>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          ["click", "Click"],
          ["payme", "Payme"],
          ["uzum", "Uzum"],
        ].map(([id, label]) => (
          <button key={id} onClick={() => setMethod(id)} className={cn("rounded-2xl border bg-white p-4 text-left", method === id ? "border-primary ring-1 ring-primary" : "border-line")}>
            <div className="font-semibold">{label}</div>
            <div className="text-xs text-muted">{method === id ? "Tanlangan" : "Tanlash"}</div>
          </button>
        ))}
      </div>
      <section className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="px-4 py-3 font-semibold">To&apos;lovlar tarixi</div>
        {[
          ["12.11.2026", "Biznes", 720000],
          ["12.10.2026", "Start", 89000],
        ].map(([date, plan, amount]) => (
          <div key={String(date)} className="flex items-center justify-between border-t border-line px-4 py-3 text-sm">
            <span>{date}</span><span>{plan}</span><span className="font-medium">{som(Number(amount))}</span>
            <Badge tone="green">To&apos;langan</Badge>
            <button className="text-primary" onClick={() => toast("success", "Chek yuklandi")}>Chek</button>
          </div>
        ))}
      </section>
    </Frame>
  );
}

function Usage({ label, value }: { label: string; value: number }) {
  return (
    <div className="mt-3">
      <div className="mb-1 flex justify-between text-xs text-muted"><span>{label}</span><span>{value}%</span></div>
      <div className="h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} /></div>
    </div>
  );
}

export function AccountScreen() {
  const { account, patchAccount, toast } = useApp();
  const [tab, setTab] = useState("profil");
  return (
    <Frame>
      <h1 className="mb-4 text-[28px] font-bold text-ink">Sozlamalar</h1>
      <Segmented value={tab} onChange={setTab} options={[{ id: "profil", label: "Profil" }, { id: "xavfsizlik", label: "Xavfsizlik" }, { id: "jamoa", label: "Jamoa" }, { id: "xabar", label: "Bildirishnomalar" }]} />
      {tab === "profil" ? (
        <section className="mt-4 max-w-xl rounded-2xl border border-line bg-white p-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-14 place-items-center rounded-full bg-primary text-lg font-semibold text-white">IH</span>
            <div>
              <div className="font-medium">Ibrohim Hasanov</div>
              <button className="text-sm text-primary" onClick={() => toast("info", "Rasm yuklandi")}>Rasmni yuklash</button>
            </div>
          </div>
          <div className="space-y-3">
            <Input value={account.name} onChange={(event) => patchAccount({ name: event.target.value })} />
            <Input value={account.phone} onChange={(event) => patchAccount({ phone: event.target.value })} />
            <Input value={account.email} onChange={(event) => patchAccount({ email: event.target.value })} />
          </div>
          <Button className="mt-4" onClick={() => toast("success", "Saqlandi")}>Saqlash</Button>
        </section>
      ) : null}
      {tab === "jamoa" ? (
        <section className="mt-4 max-w-xl rounded-2xl border border-line bg-white p-5">
          {[
            ["IH", "Ibrohim Hasanov", "Egasi", "purple"],
            ["DM", "Dilnoza Mamatova", "Menejer", "blue"],
            ["NO", "Nodira Olimova", "Operator", "green"],
          ].map(([initials, name, role, tone]) => (
            <div key={name} className="flex items-center gap-3 border-b border-line py-3 text-sm">
              <span className="grid size-9 place-items-center rounded-full bg-slate-100 font-semibold">{initials}</span>
              <span className="flex-1">{name}</span>
              <Badge tone={tone === "purple" ? "purple" : tone === "blue" ? "blue" : "green"}>{role}</Badge>
            </div>
          ))}
          <Button className="mt-3" variant="secondary" onClick={() => toast("success", "Taklif yuborildi")}>+ Taklif qilish</Button>
        </section>
      ) : null}
      {tab === "xavfsizlik" ? <p className="mt-4 text-sm text-muted">Parol oxirgi marta 12-noyabrda yangilangan. 2 bosqichli himoya o&apos;chiq.</p> : null}
      {tab === "xabar" ? (
        <div className="mt-4 max-w-xl space-y-3 rounded-2xl border border-line bg-white p-5">
          {["Yangi buyurtma", "Mahsulot tugadi", "Kunlik hisobot"].map((label) => (
            <Notify key={label} label={label} />
          ))}
        </div>
      ) : null}
    </Frame>
  );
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
  const { domain, domainStatus, setDomain, toast } = useApp();
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
      <div>
        <label className="text-sm font-medium">Domeningiz</label>
        <div className="mt-1 flex gap-2">
          <Input value={domain} onChange={(event) => setDomain(event.target.value, "idle")} />
          <Button onClick={() => { setDomain(domain, "pending"); toast("info", "DNS tekshirilmoqda"); }}>Tekshirish</Button>
        </div>
        <ol className="mt-4 space-y-3 text-sm">
          <li className="rounded-2xl border p-3"><b>1. Domen sotuvchisi paneliga kiring</b><p className="text-muted">Uzum Domains, Reg.uz, Nic.uz va boshqalar.</p></li>
          <li className="rounded-2xl border p-3">
            <b>2. Quyidagi yozuvlarni qo&apos;shing</b>
            <table className="mt-2 w-full text-left text-xs">
              <thead><tr><th>Turi</th><th>Nomi</th><th>Qiymati</th></tr></thead>
              <tbody>
                <tr><td>A</td><td>@</td><td>{DNS.aRecord} <button type="button" className="text-primary" onClick={() => { navigator.clipboard.writeText(DNS.aRecord); toast("success", "Nusxa olindi"); }}>nusxa</button></td></tr>
                <tr><td>CNAME</td><td>www</td><td>{DNS.cnameValue} <button type="button" className="text-primary" onClick={() => { navigator.clipboard.writeText(DNS.cnameValue); toast("success", "Nusxa olindi"); }}>nusxa</button></td></tr>
              </tbody>
            </table>
          </li>
          <li className="rounded-2xl border p-3"><b>3. Tekshirish</b><p className="text-primary">{domainStatus === "pending" ? "Kutilmoqda... (odatda 5–30 daqiqa)" : "Hali tekshirilmagan"}</p></li>
        </ol>
      </div>
      <aside className="rounded-2xl bg-emerald-50 p-4 text-sm">
        <div className="text-lg font-bold text-ink">SSL (https) avtomatik ulanadi</div>
        <ul className="mt-3 space-y-1 text-emerald-800">
          <li>Xavfsiz ulanish (https)</li>
          <li>Avtomatik sertifikat</li>
          <li>Qo&apos;shimcha sozlash shart emas</li>
        </ul>
      </aside>
    </div>
  );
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
    <Frame>
      <div className="mx-auto max-w-2xl"><h1 className="mb-4 text-2xl font-bold">O&apos;z domeningizni ulash</h1><DomainBody /></div>
    </Frame>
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
  return (
    <div className="min-h-screen bg-[#f4f7fb] p-8">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">UI States — Asosiy holatlar</h1>
        <Badge tone="blue">Design System</Badge>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Bo'sh holat — Mahsulotlar"><p className="text-sm text-muted">Hali mahsulot yo&apos;q</p><Button className="mt-3">Birinchi mahsulotni qo&apos;shing</Button></Card>
        <Card title="Bo'sh holat — Buyurtmalar"><p className="text-sm text-muted">Buyurtmalar shu yerda paydo bo&apos;ladi</p></Card>
        <Card title="Skeleton">
          <div className="space-y-2">{[1, 2, 3].map((item) => <div key={item} className="h-8 animate-pulse rounded bg-slate-100" />)}</div>
        </Card>
        <Card title="Internet yo'q"><p className="text-sm">Aloqa uzildi.</p><Button variant="secondary" className="mt-3">Qayta urinish</Button></Card>
        <Card title="Toast">
          <div className="space-y-2 text-sm">
            <div className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-700">Saqlandi</div>
            <div className="rounded-lg bg-red-50 px-3 py-2 text-red-600">Rasm yuklanmadi</div>
            <div className="rounded-lg bg-primary-soft px-3 py-2 text-primary">Ma&apos;lumot yangilandi</div>
          </div>
        </Card>
        <Card title="Tasdiqlash">
          <p className="text-sm font-medium">Bo&apos;limni o&apos;chirasizmi?</p>
          <div className="mt-3 flex gap-2"><Button variant="secondary">Bekor qilish</Button><Button variant="danger">O&apos;chirish</Button></div>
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
