"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  ChevronRight,
  Package,
  Percent,
  Search,
  Send,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  User,
  X,
} from "lucide-react";
import { Logo } from "./logo";
import { OwnerTabs } from "./owner-tabs";
import { StatusBar } from "./device";
import { photos } from "@/lib/data/seed";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import {
  AboutSheet,
  ActionsSheet,
  AddCategory,
  AddPlace,
  AddVariant,
  BuildingPhone,
  BulkProducts,
  ConfirmSheet,
  ContactSheet,
  DesignSheet,
  DidntHear,
  DragHint,
  DragState,
  FaqSheet,
  FooterSheet,
  GallerySheet,
  HeaderSheet,
  HiddenState,
  IconPicker,
  ImageSheet,
  LinkPicker,
  MediaPhone,
  MicPermission,
  NoteSheet,
  OfflinePhone,
  PageSettingsPhone,
  PagesPhone,
  PromoSheet,
  SectionsSheet,
  SettingsRows,
  SourcesPhone,
  SwipeProduct,
  TopProducts,
  TouchStates,
  VoiceAction,
  VoiceConfirmPhone,
  VoiceDone,
  VoiceListen,
  BillingPhone,
  VoiceProductPhone,
  OrdersList,
  OrderDetail,
  OrderStatusSheet,
  MorePhone,
  ProductsPhone,
  PublishPhone,
  StatsPhone,
  CustomersPhone,
  CustomerProfile,
  HeroSheet,
  ColorsPhone,
  ColorWheel,
  FontPhone,
  VoicePhone,
  HelpPhone,
  NotifyPhone,
  EmptyProducts,
  DomainPhone,
  SuccessPhone,
  SiteListPhone,
  CameraPhone,
  ProductInfoPhone,
  ProductSizesPhone,
  PublicHomePhone,
  PublicTemplatesPhone,
  PublicPricingPhone,
  PreviewPhone,
  ProductsSectionSheet,
  FeaturesSheet,
  ProfilePhone,
  TeamPhone,
  Editor31,
  Sections31,
  Text31,
  Orders32,
  Order32,
  Lock32,
  Voice50a,
  Voice50b,
  Voice50c,
  Promos81,
  PromoForm81,
  PromoShare81,
  extraCaption,
} from "./phones-more";

export { extraCaption };

function ShopArt() {
  return (
    <div className="relative mx-auto my-1 h-[230px] w-[300px]">
      <div className="absolute left-[78px] top-6 h-[190px] w-[128px] -rotate-[18deg] overflow-hidden rounded-[26px] border-[7px] border-[#0f172a] bg-white shadow-2xl">
        <div className="bg-[#e8f1ff] px-2 pt-2 text-center text-[8px] font-semibold text-primary">sizningdo&apos;kon.uz</div>
        <div className="relative mx-2 mt-1 h-8 bg-[#0060FF]">
          <div className="absolute -bottom-2 left-0 right-0 flex justify-around">
            {Array.from({ length: 5 }).map((_, index) => <span key={index} className="size-3 rounded-full bg-[#0060FF]" />)}
          </div>
        </div>
        <div className="mx-3 mt-4 rounded-lg bg-[#f4f7fb] py-2 text-center text-[28px] leading-none">👟</div>
        <div className="mx-3 mt-1 h-2 rounded bg-slate-200" />
      </div>
      <span className="absolute left-1 top-16 grid size-12 place-items-center rounded-2xl bg-white shadow-lg"><ShoppingBag className="size-6 text-primary" /></span>
      <span className="absolute right-2 top-8 grid size-12 place-items-center rounded-2xl bg-white shadow-lg text-primary"><BarChart3 className="size-6" /></span>
      <span className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-2xl bg-white shadow-lg"><Store className="size-6 text-primary" /></span>
    </div>
  );
}

export function LoginWelcome() {
  const router = useRouter();
  const { patchAuth } = useApp();
  const [phone, setPhone] = useState("90 123 45 67");
  return (
    <div className="relative flex h-full h-full flex-col bg-white">
      <StatusBar />
      <div className="flex flex-1 flex-col px-5 pb-6">
        <div className="mt-2 flex justify-center"><Logo size={36} /></div>
        <h1 className="mt-5 text-center text-[26px] font-bold leading-tight tracking-tight text-ink">
          Biznesingiz uchun sayt — telefoningizdan
        </h1>
        <p className="mt-2 text-center text-sm text-muted">Oson, tez va professional sayt yarating, boshqaring va sotuv oling.</p>
        <ShopArt />
        <div className="mt-auto flex h-12 overflow-hidden rounded-xl border border-line bg-white">
          <button type="button" className="flex items-center gap-1 border-r border-line px-3 text-sm font-medium">+998 <span className="text-[10px] text-muted">▾</span></button>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 text-sm outline-none" />
        </div>
        <button
          onClick={() => { patchAuth({ phone, codeSent: true }); router.push("/m/p/52/2"); }}
          className="mt-3 flex h-12 items-center justify-center rounded-xl bg-primary text-[15px] font-semibold text-white"
        >
          Davom etish →
        </button>
        <button onClick={() => router.push("/m/p/52/2")} className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl border border-line text-sm font-medium">
          <Send className="size-4 text-sky-500" /> Telegram orqali kirish
        </button>
      </div>
    </div>
  );
}

export function LoginCode() {
  const router = useRouter();
  const digits = ["4", "8", "2", "6", "1", ""];
  const [code, setCode] = useState(digits);
  function press(n: string) {
    const next = code.slice();
    const i = next.findIndex((d) => d === "");
    if (n === "x") {
      const last = [...next].reverse().findIndex((d) => d !== "");
      if (last >= 0) next[next.length - 1 - last] = "";
    } else if (i >= 0) next[i] = n;
    setCode(next);
    if (n !== "x" && i === 5) router.push("/m/p/52/3");
  }
  return (
    <div className="relative h-full bg-white">
      <StatusBar />
      <Link href="/m/p/52/1" className="absolute left-4 top-14 z-10 grid size-8 place-items-center text-xl text-ink" aria-label="Orqaga">‹</Link>
      <div className="px-6 pt-4 text-center">
        <div className="flex justify-center"><Logo size={34} wordmark={false} /></div>
        <h1 className="mt-4 text-[26px] font-bold text-ink">Kodni kiriting</h1>
        <p className="mt-1 text-sm text-muted">+998 91 *** 45 67 raqamiga yuborildi</p>
        <div className="mt-6 flex justify-center gap-2">
          {code.map((d, i) => (
            <span key={i} className={`grid h-12 w-10 place-items-center rounded-xl border text-lg font-semibold ${i === 5 ? "border-primary" : "border-line"}`}>{d || (i === 5 ? "|" : "")}</span>
          ))}
        </div>
        <p className="mt-4 text-sm text-primary">↻ Qayta yuborish (0:45)</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-1.5 bg-[#cfd6e0] px-1.5 pb-6 pt-2">
        {[
          ["1", ""], ["2", "ABC"], ["3", "DEF"],
          ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
          ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
          ["", ""], ["0", ""], ["x", ""],
        ].map(([key, letters]) => (
          <button key={`${key}-${letters}`} onClick={() => key && press(key)} className={`h-12 rounded-lg text-center shadow-sm ${key || letters ? "bg-white" : "bg-transparent shadow-none"}`}>
            <span className="block text-[20px] font-medium leading-none">{key === "x" ? "⌫" : key}</span>
            {letters ? <span className="mt-0.5 block text-[8px] font-semibold tracking-[0.14em] text-slate-500">{letters}</span> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

export function LoginName() {
  const router = useRouter();
  const { patchAccount } = useApp();
  const [name, setName] = useState("Ibrohim");
  const [tg, setTg] = useState(true);
  return (
    <div className="relative h-full bg-white">
      <StatusBar />
      <Link href="/m/p/52/2" className="absolute left-4 top-14 z-10 grid size-8 place-items-center text-xl text-ink" aria-label="Orqaga">‹</Link>
      <div className="px-6 pt-4">
        <div className="flex justify-center"><Logo size={34} wordmark={false} /></div>
        <h1 className="mt-4 text-center text-[26px] font-bold text-ink">Ismingizni kiriting</h1>
        <p className="mt-1 text-center text-sm text-muted">Ilovada sizga qulay bo&apos;lishi uchun ismingizni yozing.</p>
        <label className="mt-6 flex h-12 items-center gap-2 rounded-xl border border-primary px-3">
          <User className="size-4 text-muted" />
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full outline-none" />
        </label>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line p-3">
          <span className="grid size-10 place-items-center rounded-xl bg-sky-50 text-sky-500"><Send className="size-4" /></span>
          <div className="flex-1 text-sm">
            <div className="font-medium">Telegram&apos;ga bildirishnoma olish</div>
            <div className="text-xs text-muted">Buyurtmalar va yangiliklar haqida xabar beramiz.</div>
          </div>
          <button onClick={() => setTg(!tg)} className={`h-6 w-10 rounded-full ${tg ? "bg-primary" : "bg-slate-200"}`} aria-label="Telegram">
            <span className={`block size-5 rounded-full bg-white transition ${tg ? "translate-x-4" : "translate-x-0.5"}`} />
          </button>
        </div>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted">Buyurtmalar, yangi xabarlar va muhim yangiliklar haqida Telegram&apos;da xabar beramiz.</p>
        <button
          onClick={() => { patchAccount({ name: name || "Ibrohim" }); router.push("/m/p/53/1"); }}
          className="mt-16 flex h-12 w-full items-center justify-center rounded-xl bg-primary font-semibold text-white"
        >
          Boshlash ✓
        </button>
      </div>
    </div>
  );
}

export function HomeTop() {
  const { setOrderStatus } = useApp();
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <div className="flex items-center justify-between px-4">
        <Logo size={28} compact />
        <Link href="/m/p/54/3" className="grid size-9 place-items-center rounded-full bg-white shadow-sm"><Bell className="size-4" /></Link>
      </div>
      <div className="px-4 pb-24">
        <h1 className="mt-3 text-[26px] font-bold text-ink">Xayrli kun, Aziza 👋</h1>
        <p className="text-sm text-muted">Biznesingiz ajoyib rivojlanmoqda!</p>
        <div className="mt-3 flex gap-3 rounded-2xl bg-white p-3 shadow-sm">
          <img src={photos.woman} alt="" className="size-14 rounded-xl object-cover" />
          <div className="min-w-0 flex-1">
            <div className="font-semibold">ModaUZ</div>
            <div className="truncate text-xs text-primary">moda-uz.saytstudio.uz</div>
            <span className="text-[11px] font-medium text-success">● Ishlayapti</span>
          </div>
        </div>
        <div className="mt-2 flex gap-2">
          <Link href="/s/moda-uz" className="flex h-11 flex-1 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-white">Ochish</Link>
          <Link href="/studio/korish" className="flex h-11 flex-1 items-center justify-center rounded-xl bg-primary-soft text-sm font-semibold text-primary">Ulashish</Link>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            ["Bugungi buyurtmalar", "5"],
            ["Daromad bugun", som(2450000)],
            ["Tashriflar", "132"],
            ["Yangi mijozlar", "4"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-3 shadow-sm">
              <div className="text-[11px] text-muted">{label}</div>
              <div className="text-lg font-bold text-ink">{value}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <h2 className="font-semibold">Yangi buyurtmalar</h2>
          <Link href="/m/p/61/1" className="text-xs text-primary">Barchasini ko&apos;rish →</Link>
        </div>
        {[
          ["10456", "Qora kechki ko'ylak (M)", 780000, "5 daqiqa oldin", photos.dress],
          ["10455", "Hoodie Classic (L)", 520000, "12 daqiqa oldin", photos.hoodie],
        ].map(([id, name, price, time, image]) => (
          <div key={String(id)} className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-2 shadow-sm">
            <img src={String(image)} alt="" className="size-12 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <div className="text-xs text-muted">#{id} · {time}</div>
              <div className="truncate text-sm font-medium">{name}</div>
              <div className="text-sm font-bold">{som(Number(price))}</div>
            </div>
            <button onClick={() => setOrderStatus("o1", "jarayonda")} className="rounded-lg bg-primary px-2 py-2 text-[11px] font-semibold text-white">Qabul qilish</button>
          </div>
        ))}
      </div>
      <OwnerTabs active="home" />
    </div>
  );
}

export function HomeScroll() {
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <div className="flex items-center justify-between px-4"><Logo size={28} compact /><Bell className="size-4" /></div>
      <div className="px-4 pb-24">
        <div className="mt-3 rounded-2xl bg-white p-3 text-sm shadow-sm">#10455 · Hoodie Classic · {som(520000)}</div>
        <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-semibold">Saytni to&apos;liq qiling</div>
              <p className="text-xs text-muted">Saytingizni yanada ishonchli qiling.</p>
            </div>
            <div className="grid size-14 place-items-center rounded-full border-4 border-emerald-500 text-sm font-bold text-emerald-600">70%</div>
          </div>
          {[
            ["Logo", "Bajarildi"],
            ["Mahsulotlar", "8 / 10"],
            ["Domen ulash", ""],
            ["Telegram ulash", ""],
          ].map(([title, value]) => (
            <div key={title} className="mt-3 flex items-center gap-2 text-sm">
              <span className="grid size-8 place-items-center rounded-lg bg-slate-100"><Package className="size-4" /></span>
              <span className="flex-1">{title}</span>
              <span className="text-xs text-success">{value}</span>
              <ChevronRight className="size-4 text-muted" />
            </div>
          ))}
        </div>
        <h2 className="mt-4 font-semibold">Tezkor amallar</h2>
        <div className="mt-2 grid grid-cols-4 gap-2 text-center text-[11px]">
          {(
          [
            ["/m/p/60/1", "Mahsulot qo'shish", Package],
            ["/m/aksiya", "Aksiya", Percent],
            ["/m/p/58/1", "Rang", SlidersHorizontal],
            ["/m/p/65/1", "Yordam", Bell],
          ] as const
        ).map(([href, label, Icon]) => (
            <Link key={label} href={href} className="rounded-2xl bg-white p-3 shadow-sm">
              <Icon className="mx-auto size-5 text-primary" />
              <div className="mt-1">{label}</div>
            </Link>
          ))}
        </div>
      </div>
      <OwnerTabs active="home" />
    </div>
  );
}

export function HomeNotes() {
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <div className="opacity-40"><HomeTop /></div>
      <div className="absolute inset-x-0 bottom-0 z-30 rounded-t-[24px] bg-white p-4 shadow-lg">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />
        <div className="mb-3 flex items-center justify-between font-semibold">Bildirishnomalar <Link href="/m"><X className="size-4" /></Link></div>
        {[
          ["Yangi buyurtma #10456", "Qora kechki ko'ylak (M) · " + som(780000), "5 daqiqa oldin", "bg-primary-soft text-primary"],
          ["Mahsulot tugadi", "Hoodie Classic (L). Omborda qolmadi.", "15 daqiqa oldin", "bg-red-50 text-red-500"],
          ["Saytingiz 7 kunda 920 marta ko'rildi", "O'tgan haftaga nisbatan +24%", "1 soat oldin", "bg-emerald-50 text-emerald-600"],
        ].map(([title, text, time, tone]) => (
          <div key={title} className="mb-2 flex gap-3 rounded-2xl border border-line p-3">
            <span className={`grid size-10 place-items-center rounded-xl ${tone}`}><Bell className="size-4" /></span>
            <div>
              <div className="text-sm font-semibold">{title}</div>
              <div className="text-xs text-muted">{text}</div>
              <div className="text-[11px] text-muted">{time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NichePhone() {
  const { onboarding, patchOnboarding } = useApp();
  const items = [
    ["kiyim", "Kiyim"],
    ["atir", "Atir"],
    ["kafe", "Kafe / Fast-food"],
    ["klinika", "Klinika"],
    ["salon", "Salon"],
    ["boshqa", "Boshqa"],
  ] as const;
  return (
    <div className="relative h-full bg-white">
      <StatusBar />
      <div className="px-4">
        <div className="text-sm text-muted">1 / 3</div>
        <div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className="h-full w-1/3 rounded-full bg-primary" /></div>
        <h1 className="mt-4 text-2xl font-bold">Qaysi sohada?</h1>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {items.map(([id, label]) => (
            <button key={id} onClick={() => patchOnboarding({ niche: id })} className={`rounded-2xl border p-4 text-left text-sm font-medium ${onboarding.niche === id ? "border-primary bg-primary-soft" : "border-line"}`}>{label}</button>
          ))}
        </div>
        <Link href="/m/p/53/2" className="mt-6 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Davom etish</Link>
      </div>
    </div>
  );
}

export function BusinessPhone() {
  const { onboarding, patchOnboarding } = useApp();
  return (
    <div className="relative h-full bg-white px-4">
      <StatusBar />
      <div className="text-sm text-muted">2 / 3</div>
      <Link href="/m/p/77/1" className="mt-3 block rounded-2xl bg-primary-soft p-4 text-sm font-semibold text-primary">Gapirib to&apos;ldirish — tezroq</Link>
      <input value={onboarding.name} onChange={(e) => patchOnboarding({ name: e.target.value })} placeholder="Biznes nomi" className="mt-3 h-12 w-full rounded-xl border px-3" />
      <input value={onboarding.about} onChange={(e) => patchOnboarding({ about: e.target.value })} placeholder="Nima sotasiz (1 gap)" className="mt-2 h-12 w-full rounded-xl border px-3" />
      <input value={onboarding.phone} onChange={(e) => patchOnboarding({ phone: e.target.value })} placeholder="Telefon" className="mt-2 h-12 w-full rounded-xl border px-3" />
      <div className="mt-2 grid h-24 place-items-center rounded-xl border border-dashed text-sm text-muted">Logo · kamera</div>
      <Link href="/m/p/53/3" className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Davom etish</Link>
    </div>
  );
}

export function TemplatePhone() {
  const { addSite, onboarding } = useApp();
  return (
    <div className="relative h-full bg-white px-4">
      <StatusBar />
      <div className="text-sm text-muted">3 / 3</div>
      <h1 className="mt-2 text-2xl font-bold">Uslubni tanlang</h1>
      <img src={photos.woman} alt="" className="mt-3 h-56 w-full rounded-2xl object-cover" />
      <div className="mt-3 flex justify-center gap-2">{["#0060FF", "#14b8a6", "#7c3aed", "#dc2626", "#111"].map((color) => <span key={color} className="size-8 rounded-full" style={{ background: color }} />)}</div>
      <Link href="/m" onClick={() => addSite(onboarding.niche ?? "kiyim", onboarding.name || "ModaUZ")} className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Saytni yaratish</Link>
    </div>
  );
}

export function EditorPhone() {
  return (
    <div className="relative h-full bg-[#f4f6fb]">
      <StatusBar />
      <div className="flex items-center gap-1.5 px-2 text-[11px]">
        <Link href="/m" aria-label="Orqaga">‹</Link>
        <ShoppingBag className="size-3.5" />
        <b>ModaUZ</b>
        <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">Saqlandi ✓</span>
        <Link href="/m/p/64/1" className="ml-auto inline-flex items-center gap-1 rounded-lg bg-primary px-2 py-1 font-semibold text-white">Chop etish</Link>
      </div>
      <div className="mx-2 mt-2 rounded-2xl bg-white p-2 shadow-sm">
        <div className="flex items-center gap-2 text-[12px]">
          <ShoppingBag className="size-3.5" />
          <b>ModaUZ</b>
          <Search className="ml-auto size-3.5 text-muted" />
          <ShoppingBag className="size-3.5 text-muted" />
          <span className="text-muted">☰</span>
        </div>
        <div className="relative mt-2 overflow-hidden rounded-xl bg-[#12305a]">
          <img src="/design/model.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-1/2 object-cover object-top" />
          <div className="relative p-3 text-white">
            <div className="max-w-[55%] text-[16px] font-bold leading-tight">Zamonaviy ayollar kiyimlari</div>
            <div className="mt-1 max-w-[50%] text-[10px] text-white/80">Yangi kolleksiya endi do&apos;konda</div>
            <span className="mt-2 inline-flex rounded-full bg-white/15 px-2 py-1 text-[10px]">Katalogni ko&apos;rish →</span>
          </div>
        </div>
      </div>
      <div className="relative mx-2 mt-2 rounded-2xl border-2 border-primary bg-white p-2">
        <span className="absolute -top-2 left-3 rounded bg-primary px-1.5 text-[10px] text-white">Mahsulotlar</span>
        <div className="mb-1 mt-1 flex items-center justify-between text-[11px] font-semibold"><span>Ommabop mahsulotlar</span><span className="font-medium text-primary">Barchasini ko&apos;rish</span></div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ["Kechki ko'ylak", "780 000", photos.dress],
            ["Hoodie Classic", "520 000", photos.hoodie],
            ["Palto Elegant", "1 250 000", "/design/model.jpg"],
          ].map(([name, price, image]) => (
            <div key={name} className="overflow-hidden rounded-lg border border-line">
              <img src={image} alt="" className="h-14 w-full object-cover" />
              <div className="p-1 text-[9px] leading-tight"><div className="truncate font-medium">{name}</div><div className="text-muted">{price} so&apos;m</div></div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-2 flex w-fit items-center gap-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-medium shadow">
          <Link href="/m/p/56/1">Tahrirlash</Link>
          <span>Yuqoriga</span>
          <span>Pastga</span>
          <span>Yashirish</span>
        </div>
      </div>
      <OwnerTabs active="site" />
    </div>
  );
}

export const phoneMap: Record<string, Record<string, () => ReactNode>> = {
  "52": { "1": LoginWelcome, "2": LoginCode, "3": LoginName },
  "53": { "1": NichePhone, "2": BusinessPhone, "3": TemplatePhone },
  "54": { "1": HomeTop, "2": HomeScroll, "3": HomeNotes },
  "55": { "1": EditorPhone, "2": SectionsSheet, "3": DragHint },
  "56": { "1": HeroSheet, "2": DesignSheet, "3": ImageSheet },
  "57": { "1": AddCategory, "2": AddVariant, "3": AddPlace },
  "58": { "1": ColorsPhone, "2": ColorWheel, "3": FontPhone },
  "59": { "1": ProductsPhone, "2": SwipeProduct, "3": BulkProducts },
  "60": { "1": CameraPhone, "2": ProductInfoPhone, "3": ProductSizesPhone },
  "61": { "1": OrdersList, "2": OrderDetail, "3": OrderStatusSheet },
  "62": { "1": CustomersPhone, "2": CustomerProfile, "3": NoteSheet },
  "63": { "1": StatsPhone, "2": TopProducts, "3": SourcesPhone },
  "64": { "1": PublishPhone, "2": SuccessPhone, "3": DomainPhone },
  "65": { "1": HelpPhone, "2": VoiceListen, "3": VoiceAction },
  "66": { "1": MorePhone, "2": SettingsRows, "3": NotifyPhone },
  "67": { "1": EmptyProducts, "2": ConfirmSheet, "3": OfflinePhone },
  "68": { "1": PublicHomePhone, "2": PublicTemplatesPhone, "3": PublicPricingPhone },
  "31": { "1": Editor31, "2": Sections31, "3": Text31 },
  "32": { "1": Orders32, "2": Order32, "3": Lock32 },
  "50": { "1": Voice50a, "2": Voice50b, "3": Voice50c },
  "69": { "1": SiteListPhone, "2": BuildingPhone, "3": PreviewPhone },
  "70": { "1": PagesPhone, "2": PageSettingsPhone, "3": MediaPhone },
  "72": { "1": HeaderSheet, "2": ProductsSectionSheet, "3": FeaturesSheet },
  "73": { "1": AboutSheet, "2": GallerySheet, "3": FaqSheet },
  "74": { "1": ContactSheet, "2": PromoSheet, "3": FooterSheet },
  "75": { "1": TouchStates, "2": DragState, "3": HiddenState },
  "76": { "1": ActionsSheet, "2": IconPicker, "3": LinkPicker },
  "77": { "1": VoicePhone, "2": VoiceConfirmPhone, "3": VoiceProductPhone },
  "71": { "1": BillingPhone, "2": ProfilePhone, "3": TeamPhone },
  "78": { "1": MicPermission, "2": DidntHear, "3": VoiceDone },
  "81": { "1": Promos81, "2": PromoForm81, "3": PromoShare81 },
};

export const boardCaptions: Record<string, [string, string, string]> = {
  "52": ["1. Xush kelibsiz (kirish)", "2. SMS kodni tasdiqlash", "3. Ism va bildirishnomalar"],
  "53": ["1. Qaysi sohada?", "2. Biznesingiz haqida", "3. Uslubni tanlang"],
  "54": ["1. Bosh sahifa (yuqori qism)", "2. Bosh sahifa (davomi)", "3. Bildirishnomalar"],
  "55": ["1. Sayt ko'rinishi", "2. Bo'limlar", "3. Sudrash"],
  "31": ["", "", ""],
  "32": ["", "", ""],
  "50": ["", "", ""],
  "56": ["1. Bosh qism (Kontent)", "2. Bosh qism (Dizayn)", "3. Rasmni almashtirish"],
  "57": ["1. Bo'lim qo'shish (kategoriyalar)", "2. Aksiya banneri (dizayn tanlash)", "3. Qayerga qo'yish (joylashuv)"],
  "58": ["1. Ranglar (mavzu tanlash)", "2. O'z rangingiz (rang tanlash)", "3. Shrift (font tanlash)"],
  "59": ["1. Mahsulotlar ro'yxati", "2. Surish amallari (tezkor amallar)", "3. Guruhli tanlash (ommaviy amallar)"],
  "60": ["", "", ""],
  "61": ["1. Buyurtmalar ro'yxati", "2. Buyurtma tafsilotlari", "3. Holatni o'zgartirish"],
  "62": ["1. Mijozlar ro'yxati", "2. Mijoz profili", "3. Eslatma qo'shish"],
  "63": ["1. Umumiy statistika", "2. Eng ko'p sotilgan", "3. Mijozlar manbasi"],
  "64": ["1. Chop etish – tayyorlash", "2. Sayt chop etildi", "3. O'z domenini ulash"],
  "65": ["1. Chat va tezkor amallar", "2. Ovozli buyruq", "3. AI taklif va tez harakat"],
  "66": ["1. Yana – Asosiy menyu", "2. Sayt sozlamalari", "3. Bildirishnomalar"],
  "67": ["1. Bo'sh holat (Empty state)", "2. Tasdiq (Confirm)", "3. Internet yo'q (Offline)"],
  "68": ["", "", ""],
  "69": ["1. Saytlarim (My sites)", "2. Sayt tayyorlanmoqda (Building)", "3. Ko'rish rejimi (Preview)"],
  "70": ["1. Sahifalar (Pages)", "2. Sahifa sozlamalari (Page settings)", "3. Rasmlar (Images)"],
  "71": ["1. Tarif va to'lov (Billing)", "2. Profil (Profile)", "3. Jamoa (Team & Roles)"],
  "72": ["", "", ""],
  "73": ["", "", ""],
  "74": ["", "", ""],
  "75": ["", "", ""],
  "76": ["1. ... (Amallar menyusi)", "2. Ikonka tanlash", "3. Havola tanlash (+ Rang tanlash)"],
  "77": ["", "", ""],
  "78": ["", "", ""],
  "81": ["", "", ""],
};
