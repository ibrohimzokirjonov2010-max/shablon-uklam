"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AppScreen, Board, Phone, Sheet } from "@/components/mobile-ui";
import { Button, Switch } from "@/components/ui";
import { useApp } from "@/lib/data/store";
import { som } from "@/lib/format";
import { photos } from "@/lib/data/seed";

export default function MobileSlug() {
  const { slug } = useParams<{ slug: string }>();
  if (slug === "kirish") return <LoginFlow />;
  if (slug === "boshlash") return <StartFlow />;
  if (slug === "buyurtmalar") return <Orders />;
  if (slug === "sayt") return <SiteEditor />;
  if (slug === "mahsulotlar") return <Products />;
  if (slug === "mahsulot") return <AddProduct />;
  if (slug === "mijozlar") return <Customers />;
  if (slug === "statistika") return <Stats />;
  if (slug === "chop") return <Publish />;
  if (slug === "yordam") return <Help />;
  if (slug === "yana") return <More />;
  if (slug === "holat") return <States />;
  if (slug === "ommaviy") return <PublicBoard />;
  if (slug === "saytlar") return <Sites />;
  if (slug === "rang") return <Colors />;
  if (slug === "aksiya") return <Promos />;
  if (slug === "ovoz") return <Voice />;
  if (slug === "muharrir") return <SiteEditor />;
  return <Missing slug={slug} />;
}

function Shell({ children, tab }: { children: React.ReactNode; tab?: string }) {
  return (
    <div className="mx-auto min-h-screen max-w-[430px]">
      <AppScreen tab={tab}>{children}</AppScreen>
    </div>
  );
}

function LoginFlow() {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("90 123 45 67");
  const [code, setCode] = useState("12345");
  const [name, setName] = useState("");
  const router = useRouter();
  return (
    <Shell>
      {step === 0 ? (
        <div className="pt-6">
          <h1 className="text-[28px] font-bold leading-tight text-ink">Biznesingiz uchun sayt — telefoningizdan</h1>
          <input value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-6 h-12 w-full rounded-xl border border-line px-3" />
          <Button className="mt-4 w-full" size="lg" onClick={() => setStep(1)}>Davom etish</Button>
          <Button className="mt-2 w-full" size="lg" variant="secondary" onClick={() => setStep(1)}>Telegram orqali kirish</Button>
        </div>
      ) : null}
      {step === 1 ? (
        <div className="pt-6">
          <h1 className="text-2xl font-bold">Kodni kiriting</h1>
          <p className="text-sm text-muted">+998 {phone} raqamiga yuborildi</p>
          <input value={code} onChange={(event) => setCode(event.target.value)} maxLength={6} className="mt-4 h-14 w-full rounded-xl border border-line text-center text-2xl tracking-[0.4em]" />
          <Button className="mt-4 w-full" size="lg" disabled={code.length < 5} onClick={() => setStep(2)}>Tasdiqlash</Button>
          <p className="mt-3 text-center text-sm text-muted">Qayta yuborish (0:45)</p>
        </div>
      ) : null}
      {step === 2 ? (
        <div className="pt-6">
          <h1 className="text-2xl font-bold">Ismingizni kiriting</h1>
          <input value={name} onChange={(event) => setName(event.target.value)} className="mt-4 h-12 w-full rounded-xl border border-line px-3" placeholder="Aziza" />
          <Button className="mt-4 w-full" size="lg" onClick={() => router.push("/m/boshlash")}>Boshlash</Button>
        </div>
      ) : null}
    </Shell>
  );
}

function StartFlow() {
  const { onboarding, patchOnboarding, addSite } = useApp();
  const router = useRouter();
  const step = onboarding.step;
  return (
    <Shell>
      <div className="text-sm text-muted">{step} / 3</div>
      {step === 1 ? (
        <>
          <h1 className="mt-2 text-2xl font-bold">Qaysi sohada?</h1>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {["kiyim", "atir", "kafe", "klinika", "salon", "boshqa"].map((id) => (
              <button key={id} onClick={() => patchOnboarding({ niche: id as "kiyim" })} className={`rounded-2xl border p-4 text-left ${onboarding.niche === id ? "border-primary bg-primary-soft" : "border-line bg-white"}`}>{id}</button>
            ))}
          </div>
          <Button className="mt-4 w-full" size="lg" onClick={() => patchOnboarding({ step: 2 })}>Davom etish</Button>
        </>
      ) : null}
      {step === 2 ? (
        <>
          <button onClick={() => router.push("/m/ovoz")} className="mt-3 w-full rounded-2xl bg-primary-soft p-4 text-left text-sm font-medium text-primary">Gapirib to&apos;ldirish — tezroq</button>
          <input value={onboarding.name} onChange={(event) => patchOnboarding({ name: event.target.value })} placeholder="Biznes nomi" className="mt-3 h-12 w-full rounded-xl border px-3" />
          <input value={onboarding.about} onChange={(event) => patchOnboarding({ about: event.target.value })} placeholder="Nima sotasiz" className="mt-2 h-12 w-full rounded-xl border px-3" />
          <Button className="mt-4 w-full" size="lg" onClick={() => patchOnboarding({ step: 3 })}>Davom etish</Button>
        </>
      ) : null}
      {step === 3 ? (
        <>
          <h1 className="text-2xl font-bold">Uslubni tanlang</h1>
          <img src={photos.woman} alt="" className="mt-3 h-48 w-full rounded-2xl object-cover" />
          <Button className="mt-4 w-full" size="lg" onClick={() => { addSite(onboarding.niche ?? "kiyim", onboarding.name || "Yangi"); router.push("/m/sayt"); }}>Saytni yaratish</Button>
        </>
      ) : null}
    </Shell>
  );
}

function Orders() {
  const { orders, setOrderStatus } = useApp();
  const [id, setId] = useState<string | null>(null);
  const current = orders.find((order) => order.id === id);
  return (
    <Shell tab="/m/buyurtmalar">
      <h1 className="text-2xl font-bold">Buyurtmalar</h1>
      {orders.map((order) => (
        <button key={order.id} onClick={() => setId(order.id)} className="mt-2 w-full rounded-2xl border-l-4 border-primary bg-white p-3 text-left shadow-sm">
          <div className="flex justify-between text-sm"><span>#{order.number} · {order.customer}</span><b>{som(order.total)}</b></div>
          <div className="text-xs text-muted">{order.status} · {order.time}</div>
        </button>
      ))}
      {current ? (
        <Sheet title={`Buyurtma #${current.number}`}>
          <p className="text-sm">{current.customer} · {current.phone}</p>
          <p className="text-sm text-muted">{current.address}</p>
          <Button className="mt-3 w-full" onClick={() => { setOrderStatus(current.id, "jarayonda"); setId(null); }}>Qabul qilish</Button>
          <button className="mt-2 w-full text-sm text-danger" onClick={() => { setOrderStatus(current.id, "bekor"); setId(null); }}>Bekor qilish</button>
        </Sheet>
      ) : null}
    </Shell>
  );
}

function SiteEditor() {
  const { sections, selectSection, selectedSectionId, toggleSection, moveSection } = useApp();
  const [sheet, setSheet] = useState(false);
  return (
    <Shell tab="/m/sayt">
      <div className="mb-2 flex items-center justify-between">
        <div className="font-semibold">ModaUZ</div>
        <Link href="/studio/chop-etish" className="rounded-lg bg-primary px-3 py-1.5 text-xs text-white">Chop etish</Link>
      </div>
      <button onClick={() => setSheet(true)} className="w-full overflow-hidden rounded-xl border-2 border-primary">
        <img src={photos.woman} alt="" className="h-40 w-full object-cover" />
      </button>
      <div className="mt-2 text-center text-xs text-primary">Tanlangan: {selectedSectionId ?? "hero"}</div>
      {sheet ? (
        <Sheet title="Bo'limlar">
          {sections.map((section) => (
            <div key={section.id} className="flex items-center gap-2 border-b py-3 text-sm">
              <button className="flex-1 text-left" onClick={() => selectSection(section.id)}>{section.label}</button>
              <button onClick={() => moveSection(section.id, -1)}>↑</button>
              <button onClick={() => moveSection(section.id, 1)}>↓</button>
              <button onClick={() => toggleSection(section.id)}>{section.hidden ? "Ko'rsat" : "Yashir"}</button>
            </div>
          ))}
          <Link href="/studio/bolim" className="mt-3 block text-center text-sm text-primary">+ Bo&apos;lim qo&apos;shish</Link>
        </Sheet>
      ) : null}
    </Shell>
  );
}

function Products() {
  const { products, toggleProduct } = useApp();
  return (
    <Shell tab="/m/mahsulotlar">
      <h1 className="text-2xl font-bold">Mahsulotlar ({products.length})</h1>
      {products.map((product) => (
        <div key={product.id} className="mt-2 flex items-center gap-3 rounded-2xl bg-white p-2">
          <img src={product.image} alt="" className="size-14 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">{product.name}</div>
            <div className="text-xs">{som(product.price)} · {product.stock} dona</div>
          </div>
          <Switch checked={product.active} onChange={() => toggleProduct(product.id)} />
        </div>
      ))}
      <Link href="/m/mahsulot" className="fixed bottom-24 right-6 grid size-14 place-items-center rounded-full bg-primary text-2xl text-white shadow-lg">+</Link>
    </Shell>
  );
}

function AddProduct() {
  const { upsertProduct, newId, toast } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [price, setPrice] = useState(350000);
  const [step, setStep] = useState(1);
  return (
    <Shell>
      <div className="text-sm text-muted">{step}/3</div>
      {step === 1 ? <img src={photos.dress} alt="" className="mt-3 h-64 w-full rounded-2xl object-cover" /> : null}
      {step === 2 ? (
        <>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nomi" className="mt-3 h-12 w-full rounded-xl border px-3" />
          <input type="number" value={price} onChange={(event) => setPrice(Number(event.target.value))} className="mt-2 h-12 w-full rounded-xl border px-3" />
        </>
      ) : null}
      {step === 3 ? <p className="mt-4 text-sm">O&apos;lchamlar: S M L. Saytda {som(price)} ko&apos;rinadi.</p> : null}
      <Button className="mt-4 w-full" size="lg" onClick={() => {
        if (step < 3) setStep(step + 1);
        else {
          upsertProduct({ id: newId("p"), name: name || "Yangi mahsulot", sku: "MD-M", category: "Ko'ylaklar", price, stock: 1, active: true, image: photos.dress, description: "", sizes: ["M"], colors: ["Qora"] });
          toast("success", "Saqlandi");
          router.push("/m/mahsulotlar");
        }
      }}>{step === 3 ? "Saqlash" : "Davom etish"}</Button>
    </Shell>
  );
}

function Customers() {
  const { customers } = useApp();
  return (
    <Shell tab="/m/yana">
      <h1 className="text-2xl font-bold">Mijozlar ({customers.length})</h1>
      {customers.map((customer) => (
        <div key={customer.id} className="mt-2 rounded-2xl bg-white p-3 text-sm">
          <div className="font-medium">{customer.name}</div>
          <div className="text-muted">{customer.phone} · {som(customer.spent)}</div>
        </div>
      ))}
    </Shell>
  );
}

function Stats() {
  return (
    <Shell tab="/m/yana">
      <h1 className="text-2xl font-bold">Statistika</h1>
      <div className="mt-3 rounded-2xl bg-white p-4">
        <div className="text-sm text-muted">Daromad</div>
        <div className="text-2xl font-bold">{som(12450000)}</div>
        <div className="text-xs text-success">+18%</div>
      </div>
    </Shell>
  );
}

function Publish() {
  const { slug, publish, toast } = useApp();
  const router = useRouter();
  return (
    <Shell tab="/m/sayt">
      <h1 className="text-2xl font-bold">Chop etish</h1>
      <div className="mt-3 rounded-2xl bg-white p-4 text-sm">{slug}.saytstudio.uz <span className="text-success">Bo&apos;sh ✓</span></div>
      <Button className="mt-4 w-full" size="lg" onClick={() => { publish(slug); toast("success", "Chop etildi"); router.push("/chop-etildi"); }}>Chop etish</Button>
    </Shell>
  );
}

function Help() {
  const [text, setText] = useState("");
  const [items, setItems] = useState<string[]>(["Mahsulot qo'shish uchun + tugmasini bosing."]);
  return (
    <Shell>
      <h1 className="text-2xl font-bold">Yordamchi · Onlayn</h1>
      {items.map((item) => <div key={item} className="mt-2 rounded-2xl bg-white p-3 text-sm">{item}</div>)}
      <form className="mt-3 flex gap-2" onSubmit={(event) => { event.preventDefault(); if (!text) return; setItems((curr) => [...curr, text, "Tushunarli. Shu yerga o'tkazaman."]); setText(""); }}>
        <input value={text} onChange={(event) => setText(event.target.value)} className="h-12 flex-1 rounded-xl border px-3" placeholder="Yozing..." />
        <Button type="submit">OK</Button>
      </form>
    </Shell>
  );
}

function More() {
  const links = [
    ["/m/mijozlar", "Mijozlar"],
    ["/m/statistika", "Analitika"],
    ["/m/aksiya", "Aksiyalar"],
    ["/studio/sozlamalar", "Sozlamalar"],
    ["/studio/domen", "Domen"],
    ["/m/chop", "Tarif va to'lov"],
    ["/m/yordam", "Yordam markazi"],
    ["/kirish", "Chiqish"],
  ];
  return (
    <Shell tab="/m/yana">
      <h1 className="text-2xl font-bold">Yana</h1>
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="mt-2 block rounded-2xl bg-white px-4 py-4 text-sm font-medium">{label}</Link>
      ))}
    </Shell>
  );
}

function States() {
  return (
    <Shell tab="/m/mahsulotlar">
      <h1 className="text-2xl font-bold">Hali mahsulot yo&apos;q</h1>
      <p className="mt-2 text-sm text-muted">Birinchi mahsulotni 1 daqiqada qo&apos;shing.</p>
      <Link href="/m/mahsulot"><Button className="mt-4 w-full" size="lg">Kamera bilan qo&apos;shish</Button></Link>
    </Shell>
  );
}

function PublicBoard() {
  return (
    <Board>
      <Phone caption="Bosh sahifa"><iframe title="Bosh" src="/" className="h-full w-full" /></Phone>
      <Phone caption="Shablonlar"><iframe title="Shablon" src="/shablonlar" className="h-full w-full" /></Phone>
      <Phone caption="Tariflar"><iframe title="Tarif" src="/tariflar" className="h-full w-full" /></Phone>
    </Board>
  );
}

function Sites() {
  const { sites } = useApp();
  return (
    <Shell>
      <h1 className="text-2xl font-bold">Saytlarim</h1>
      {sites.map((site) => (
        <Link key={site.id} href="/m/sayt" className="mt-2 block rounded-2xl bg-white p-3">
          <div className="font-medium">{site.name}</div>
          <div className="text-xs text-primary">{site.slug}.saytstudio.uz</div>
        </Link>
      ))}
    </Shell>
  );
}

function Colors() {
  const { style, patchStyle } = useApp();
  return (
    <Shell tab="/m/sayt">
      <h1 className="text-2xl font-bold">Ranglar</h1>
      <div className="mt-2 text-sm text-success">Yaxshi o&apos;qiladi ✓</div>
      <input value={style.primary} onChange={(event) => patchStyle({ primary: event.target.value })} className="mt-3 h-12 w-full rounded-xl border px-3 font-mono" />
      <img src={photos.woman} alt="" className="mt-3 h-40 w-full rounded-2xl object-cover" />
    </Shell>
  );
}

function Promos() {
  const { promos, togglePromo } = useApp();
  return (
    <Shell tab="/m/yana">
      <h1 className="text-2xl font-bold">Promo-kodlar</h1>
      {promos.map((promo) => (
        <div key={promo.id} className="mt-2 rounded-2xl bg-white p-3">
          <div className="flex items-center justify-between"><b>{promo.code}</b><Switch checked={promo.active} onChange={() => togglePromo(promo.id)} /></div>
          <div className="text-sm text-muted">{promo.used}/{promo.limit} · −{promo.value}%</div>
        </div>
      ))}
    </Shell>
  );
}

function Voice() {
  const [on, setOn] = useState(false);
  return (
    <Shell>
      <h1 className="text-2xl font-bold">Gapirib sayt yarating</h1>
      <p className="mt-2 text-sm">Savol 1 / 14. Biznesingiz nomi nima?</p>
      <button onClick={() => setOn(!on)} className="mx-auto mt-8 grid size-24 place-items-center rounded-full bg-primary text-white">{on ? "..." : "Mic"}</button>
      <p className="mt-2 text-center text-sm">{on ? "Tinglayapman..." : "Bosib turing"}</p>
    </Shell>
  );
}

function Missing({ slug }: { slug: string }) {
  return <Shell><h1 className="text-xl font-bold">{slug}</h1><Link href="/m" className="text-primary">Bosh sahifa</Link></Shell>;
}
