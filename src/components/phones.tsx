"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  Check,
  ChevronRight,
  Copy,
  Package,
  Percent,
  Phone,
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
} from "./phones-more";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";

function ShopArt() {
  return (
    <div className="relative mx-auto my-2 h-[188px] w-[250px]">
      <div className="absolute left-1/2 top-6 h-[150px] w-[92px] -translate-x-1/2 -rotate-12 overflow-hidden rounded-[22px] border-[5px] border-slate-900 bg-white shadow-xl">
        <div className="h-4 bg-slate-100" />
        <img src={photos.dress} alt="" className="h-[78px] w-full object-cover" />
        <div className="px-1.5 pt-1 text-[8px] font-bold leading-tight">Yangi kolleksiya</div>
        <div className="mx-1.5 mt-1 h-2 w-10 rounded-full bg-primary" />
      </div>
      <span className="absolute left-1 top-14 grid size-10 place-items-center rounded-2xl bg-white shadow-md"><ShoppingBag className="size-4 text-primary" /></span>
      <span className="absolute right-2 top-8 grid size-10 place-items-center rounded-2xl bg-white shadow-md text-primary"><BarChart3 className="size-4" /></span>
      <span className="absolute bottom-4 right-6 grid size-10 place-items-center rounded-2xl bg-white shadow-md"><Store className="size-4 text-primary" /></span>
      <span className="absolute right-8 top-0 rounded-full bg-white px-2 py-0.5 text-[10px] shadow">sizningdo&apos;kon.uz</span>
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
      <Link href="/m/p/52/1" className="absolute left-4 top-12 text-lg">‹</Link>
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
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-1.5 bg-[#d8dde6] px-1.5 pb-5 pt-2">
        {[
          ["1", ""], ["2", "ABC"], ["3", "DEF"],
          ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
          ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
          ["", ""], ["0", ""], ["x", ""],
        ].map(([key, letters]) => (
          <button key={key || letters || "blank"} onClick={() => key && press(key)} className="h-[46px] rounded-xl bg-white text-center shadow-sm">
            <span className="block text-[18px] font-medium leading-none">{key === "x" ? "⌫" : key}</span>
            {letters ? <span className="text-[8px] tracking-widest text-muted">{letters}</span> : null}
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
      <Link href="/m/p/52/2" className="absolute left-4 top-12 text-lg">‹</Link>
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
        <button
          onClick={() => { patchAccount({ name: name || "Ibrohim" }); router.push("/m/p/53/1"); }}
          className="mt-8 flex h-12 w-full items-center justify-center rounded-xl bg-primary font-semibold text-white"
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

const mobileOrders = [
  { id: "10456", name: "Aziza Rahimova", items: "2 ta mahsulot", total: 780000, pay: "Click", status: "Yangi", time: "14:25", tone: "blue" },
  { id: "10455", name: "Sardor Ismoilov", items: "1 ta mahsulot", total: 1250000, pay: "Payme", status: "Yangi", time: "13:47", tone: "blue" },
  { id: "10454", name: "Kamola To'xtayeva", items: "3 ta mahsulot", total: 1050000, pay: "Click", status: "Jarayonda", time: "12:31", tone: "orange" },
  { id: "10453", name: "Dilshoda Karimova", items: "1 ta mahsulot", total: 650000, pay: "Uzum Pay", status: "Jarayonda", time: "11:20", tone: "orange" },
];

export function OrdersList() {
  return (
    <div className="relative h-full bg-[#f6f8fb]">
      <StatusBar />
      <div className="flex items-center justify-between px-4 text-sm">
        <span>‹</span><b>ModaUZ</b><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-700">Sayt ishlayapti ✓</span><Bell className="size-4" />
      </div>
      <div className="px-4 pb-24">
        <div className="mt-3 flex items-center gap-2">
          <h1 className="text-[26px] font-bold">Buyurtmalar</h1>
          <span className="grid size-6 place-items-center rounded-full bg-red-500 text-xs font-bold text-white">4</span>
          <span className="ml-auto flex gap-2 text-muted"><Search className="size-5" /><SlidersHorizontal className="size-5" /></span>
        </div>
        <div className="mt-3 flex gap-2 overflow-auto text-sm">
          {[["Yangi", "4", true], ["Jarayonda", "6", false], ["Yo'lda", "3", false], ["Yakunlangan", "", false]].map(([label, count, on]) => (
            <span key={String(label)} className={`whitespace-nowrap rounded-full px-3 py-1.5 ${on ? "bg-primary text-white" : "bg-white text-body"}`}>{label} {count}</span>
          ))}
        </div>
        {mobileOrders.map((order) => (
          <Link key={order.id} href="/m/p/61/2" className="mt-2 flex gap-3 rounded-2xl border-l-4 border-primary bg-white p-3 shadow-sm">
            <img src={order.id === "10456" ? photos.dress : order.id === "10453" ? photos.bag : photos.hoodie} alt="" className="size-14 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <div className="flex justify-between text-xs text-muted"><span>#{order.id}</span><span>{order.time}</span></div>
              <div className="font-semibold">{order.name}</div>
              <div className="text-xs text-muted">{order.items}</div>
              <div className="font-bold">{som(order.total)}</div>
              <div className="text-[11px] text-primary">{order.pay}</div>
            </div>
            <span className={`h-fit rounded-full px-2 py-0.5 text-[11px] ${order.tone === "blue" ? "bg-primary-soft text-primary" : "bg-amber-50 text-amber-700"}`}>{order.status}</span>
          </Link>
        ))}
      </div>
      <OwnerTabs active="orders" badge={4} />
    </div>
  );
}

export function OrderDetail() {
  const { setOrderStatus, toast } = useApp();
  return (
    <div className="relative h-full bg-white">
      <StatusBar />
      <div className="flex items-center justify-between px-4">
        <Link href="/m/p/61/1">‹</Link>
        <b>Buyurtma #10456</b>
        <span>···</span>
      </div>
      <div className="px-4 pb-28">
        <div className="mt-4 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-primary-soft font-semibold text-primary">AR</span>
          <div>
            <div className="font-semibold">Aziza Rahimova</div>
            <div className="text-sm text-muted">+998 91 234 56 78</div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a href="tel:+998912345678" className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-white"><Phone className="size-4" /> Qo&apos;ng&apos;iroq</a>
          <button onClick={() => toast("info", "Telegram ochildi")} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-soft text-sm font-semibold text-primary"><Send className="size-4" /> Telegram</button>
        </div>
        <h2 className="mt-4 text-sm font-semibold">Buyurtma tarkibi (2 ta)</h2>
        {[
          ["Ko'ylak Elegant", "O'lcham: M · Rang: Bordo", 450000, photos.dress],
          ["Sumka Classic", "Rang: Krem", 330000, photos.bag],
        ].map(([name, meta, price, image]) => (
          <div key={String(name)} className="mt-2 flex gap-3">
            <img src={String(image)} alt="" className="size-14 rounded-xl object-cover" />
            <div className="flex-1">
              <div className="font-medium">{name}</div>
              <div className="text-xs text-muted">{meta}</div>
              <div className="text-sm font-semibold">{som(Number(price))}</div>
            </div>
            <span className="text-xs text-muted">1 dona</span>
          </div>
        ))}
        <div className="mt-4 text-sm">
          <div className="font-medium">Yetkazib berish manzili</div>
          <p className="text-muted">Toshkent sh., Yunusobod tumani, Amir Temur ko&apos;chasi, 12-uy</p>
        </div>
        <div className="mt-3 flex justify-between text-sm"><span>To&apos;lov usuli</span><b>Click</b></div>
        <div className="mt-2 flex justify-between text-lg font-bold"><span>Jami summa</span><span>{som(780000)}</span></div>
        <button onClick={() => { setOrderStatus("o1", "jarayonda"); toast("success", "Qabul qilindi"); }} className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white"><Check className="size-4" /> Qabul qilish</button>
        <Link href="/m/p/61/3" className="mt-2 block text-center text-sm font-semibold text-danger">Bekor qilish</Link>
      </div>
    </div>
  );
}

export function OrderStatusSheet() {
  const { setOrderStatus, toast } = useApp();
  const [step, setStep] = useState(1);
  const [sms, setSms] = useState(true);
  const steps = ["Yangi", "Tayyorlanmoqda", "Yo'lda", "Yetkazildi"];
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <div className="opacity-30"><OrderDetail /></div>
      <div className="absolute inset-x-0 bottom-0 z-30 rounded-t-[24px] bg-white p-4">
        <div className="flex items-center justify-between font-semibold">Holatni o&apos;zgartirish <Link href="/m/p/61/2"><X className="size-4" /></Link></div>
        <p className="text-xs text-muted">Buyurtmaning joriy holatini yangilang.</p>
        <div className="mt-3 space-y-3">
          {steps.map((label, index) => (
            <button key={label} onClick={() => setStep(index)} className="flex w-full items-center gap-3 text-left">
              <span className={`grid size-6 place-items-center rounded-full border-2 ${index <= step ? "border-primary bg-primary text-white" : "border-slate-300"}`}>{index < step ? "✓" : ""}</span>
              <span>
                <span className="block text-sm font-medium">{label}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span>Mijozga SMS/Telegram xabar yuborish</span>
          <button onClick={() => setSms(!sms)} className={`h-6 w-10 rounded-full ${sms ? "bg-primary" : "bg-slate-200"}`}><span className={`block size-5 rounded-full bg-white ${sms ? "translate-x-4" : "translate-x-0.5"}`} /></button>
        </div>
        <button onClick={() => { setOrderStatus("o1", step === 0 ? "yangi" : step === 3 ? "yakunlangan" : "jarayonda"); toast("success", "Holat saqlandi"); }} className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Saqlash ✓</button>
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

export function MorePhone() {
  const groups = [
    ["Biznes", [["/m/p/62/1", "Mijozlar"], ["/m/p/63/1", "Analitika"], ["/m/aksiya", "Aksiyalar"]]],
    ["Sayt", [["/studio/sozlamalar", "Sozlamalar"], ["/m/p/64/3", "Domen"], ["/studio/sozlamalar", "Tillar"]]],
    ["Akkaunt", [["/studio/tarif", "Tarif va to'lov"], ["/studio/akkaunt", "Jamoa"], ["/m/p/66/3", "Bildirishnomalar"]]],
    ["Yordam", [["/m/p/65/1", "Yordam markazi"], ["/m/yordam", "Operator bilan aloqa"]]],
  ] as const;
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <div className="px-4 pb-24">
        <h1 className="text-2xl font-bold">Yana</h1>
        {groups.map(([title, links]) => (
          <div key={title} className="mt-3">
            <div className="rounded-t-xl bg-primary-soft px-3 py-1 text-xs font-medium text-primary">{title}</div>
            <div className="overflow-hidden rounded-b-xl bg-white">
              {links.map(([href, label]) => (
                <Link key={label} href={href} className="flex items-center justify-between border-b border-line px-3 py-3 text-sm">
                  {label} <ChevronRight className="size-4 text-muted" />
                </Link>
              ))}
            </div>
          </div>
        ))}
        <Link href="/kirish" className="mt-3 block rounded-xl border border-red-200 py-3 text-center text-sm font-medium text-danger">Chiqish</Link>
      </div>
      <OwnerTabs active="more" />
    </div>
  );
}

export function ProductsPhone() {
  const { products, toggleProduct } = useApp();
  return (
    <div className="relative h-full bg-[#f6f8fb]">
      <StatusBar />
      <div className="px-4 pb-24">
        <h1 className="text-2xl font-bold">Mahsulotlar ({products.length})</h1>
        <div className="mt-2 flex h-11 items-center gap-2 rounded-xl bg-white px-3 text-sm text-muted"><Search className="size-4" /> Qidirish</div>
        {products.map((product) => (
          <div key={product.id} className="mt-2 flex items-center gap-3 rounded-2xl bg-white p-2">
            <img src={product.image} alt="" className="size-14 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium">{product.name}</div>
              <div className="text-sm font-semibold">{som(product.price)}</div>
              <div className="text-xs text-muted">{product.stock} dona</div>
            </div>
            <button onClick={() => toggleProduct(product.id)} className={`h-6 w-10 rounded-full ${product.active ? "bg-primary" : "bg-slate-200"}`}>
              <span className={`block size-5 rounded-full bg-white ${product.active ? "translate-x-4" : "translate-x-0.5"}`} />
            </button>
          </div>
        ))}
      </div>
      <Link href="/m/p/60/1" className="absolute bottom-24 right-4 grid size-14 place-items-center rounded-full bg-primary text-2xl text-white shadow-lg">+</Link>
      <OwnerTabs active="products" />
    </div>
  );
}

export function PublishPhone() {
  const { slug, publish, toast } = useApp();
  return (
    <div className="relative h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-2xl font-bold">Chop etish</h1>
      <div className="mt-4 flex h-12 items-center rounded-xl border px-3 text-sm">
        <b className="flex-1">{slug}</b>
        <span className="text-muted">.saytstudio.uz</span>
        <span className="ml-2 text-success">Bo&apos;sh ✓</span>
      </div>
      {["Logo", "Telefon", "Mahsulotlar 12"].map((item) => (
        <div key={item} className="mt-2 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-3 text-sm"><Check className="size-4 text-success" /> {item}</div>
      ))}
      <div className="mt-2 flex items-center justify-between rounded-xl bg-amber-50 px-3 py-3 text-sm">Ish vaqti <Link href="/studio/sozlamalar" className="text-amber-700">Qo&apos;shish</Link></div>
      <button onClick={() => { publish(slug); toast("success", "Chop etildi"); }} className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Chop etish</button>
      <OwnerTabs active="site" />
    </div>
  );
}

export function StatsPhone() {
  return (
    <div className="relative h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-2xl font-bold">Statistika</h1>
      <div className="mt-2 inline-flex rounded-full bg-white p-1 text-sm">
        <span className="rounded-full px-3 py-1">Bugun</span>
        <span className="rounded-full bg-primary px-3 py-1 text-white">7 kun</span>
        <span className="rounded-full px-3 py-1">30 kun</span>
      </div>
      <div className="mt-3 rounded-2xl bg-white p-4">
        <div className="text-sm text-muted">Daromad</div>
        <div className="text-2xl font-bold">{som(12450000)} <span className="text-sm text-success">+18%</span></div>
        <svg viewBox="0 0 300 80" className="mt-2 h-20 w-full"><polyline fill="none" stroke="#0060FF" strokeWidth="3" points="0,60 40,50 80,55 120,30 160,34 200,20 240,24 300,10" /></svg>
      </div>
      <OwnerTabs active="more" />
    </div>
  );
}

export function CustomersPhone() {
  const { customers } = useApp();
  return (
    <div className="relative h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-2xl font-bold">Mijozlar ({customers.length})</h1>
      {customers.map((customer) => (
        <Link key={customer.id} href="/m/p/62/2" className="mt-2 flex items-center gap-3 rounded-2xl bg-white p-3">
          <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">{customer.name.slice(0, 2)}</span>
          <span className="flex-1">
            <span className="block font-medium">{customer.name}</span>
            <span className="text-xs text-muted">{customer.phone} · {som(customer.spent)}</span>
          </span>
          <ChevronRight className="size-4 text-muted" />
        </Link>
      ))}
      <OwnerTabs active="more" />
    </div>
  );
}

export function CustomerProfile() {
  const customer = { name: "Aziza Rahimova", phone: "+998 90 123 45 67", spent: 2400000, orders: 5 };
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <Link href="/m/p/62/1">‹</Link>
      <div className="mt-2 text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-primary text-lg font-bold text-white">AR</div>
        <h1 className="mt-2 text-xl font-bold">{customer.name}</h1>
        <div className="text-sm text-muted">{customer.phone} <Copy className="inline size-3" /></div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-xl bg-slate-50 p-2"><b>{customer.orders}</b><div className="text-xs text-muted">Buyurtma</div></div>
        <div className="rounded-xl bg-slate-50 p-2"><b>{som(customer.spent, false)}</b><div className="text-xs text-muted">so&apos;m</div></div>
        <div className="rounded-xl bg-slate-50 p-2"><b>28</b><div className="text-xs text-muted">kun</div></div>
      </div>
    </div>
  );
}

export function EditorPhone() {
  return (
    <div className="relative h-full bg-[#f6f8fb]">
      <StatusBar />
      <div className="flex items-center gap-2 px-3 text-[12px]">
        <Link href="/m" aria-label="Orqaga">‹</Link>
        <b className="flex-1 text-center">ModaUZ</b>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">Saqlandi ✓</span>
        <Link href="/m/p/64/1" className="rounded-lg bg-primary px-2 py-1 text-[11px] font-semibold text-white">Chop etish</Link>
      </div>
      <div className="mx-3 mt-2 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="flex items-center gap-2 border-b px-2 py-1.5 text-[11px]">
          <b>ModaUZ</b>
          <Search className="ml-auto size-3.5 text-muted" />
          <ShoppingBag className="size-3.5 text-muted" />
          <span className="text-muted">☰</span>
        </div>
        <div className="relative">
          <img src={photos.woman} alt="" className="h-36 w-full object-cover" />
          <div className="absolute inset-x-3 bottom-3 text-white">
            <div className="text-[15px] font-bold leading-tight">Zamonaviy ayollar kiyimlari</div>
            <span className="mt-1 inline-flex rounded-full bg-primary px-2 py-0.5 text-[10px]">Katalogni ko&apos;rish</span>
          </div>
        </div>
        <div className="px-2 py-2">
          <div className="mb-1 flex items-center justify-between text-[11px] font-semibold"><span>Ommabop mahsulotlar</span><span className="text-primary">Barchasini ko&apos;rish</span></div>
          <div className="grid grid-cols-2 gap-2">
            {[
              ["Qora kechki ko'ylak", "790 000 so'm", photos.dress],
              ["Hoodie Classic", "520 000 so'm", photos.hoodie],
            ].map(([name, price, image]) => (
              <div key={name} className="overflow-hidden rounded-lg border border-line">
                <img src={image} alt="" className="h-16 w-full object-cover" />
                <div className="p-1 text-[10px]"><div className="truncate font-medium">{name}</div><div className="text-muted">{price}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative mx-3 mt-2 rounded-xl border-2 border-primary p-1">
        <div className="absolute -top-2 left-3 rounded bg-primary px-1.5 text-[10px] text-white">Mahsulotlar</div>
        <div className="h-8" />
      </div>
      <div className="mx-auto mt-2 flex w-fit items-center gap-3 rounded-full bg-white px-3 py-2 text-[11px] font-medium shadow-md">
        <Link href="/m/p/56/1">Tahrirlash</Link>
        <span>Yuqoriga</span>
        <span>Pastga</span>
        <span>Yashirish</span>
      </div>
      <OwnerTabs active="site" />
    </div>
  );
}

export function HeroSheet() {
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <img src={photos.woman} alt="" className="mx-4 mt-2 h-28 w-[calc(100%-2rem)] rounded-xl object-cover" />
      <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white p-4">
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-200" />
        <div className="font-semibold">Bosh qism</div>
        <div className="mt-2 inline-flex rounded-lg bg-slate-100 p-1 text-sm"><span className="rounded-md bg-primary px-3 py-1 text-white">Kontent</span><span className="px-3 py-1">Dizayn</span></div>
        <label className="mt-3 block text-xs">Sarlavha<input defaultValue="Zamonaviy kiyimlar to'plami" className="mt-1 h-11 w-full rounded-xl border px-3 text-sm" /></label>
        <label className="mt-2 block text-xs">Matn<textarea defaultValue="Ayollar va erkaklar uchun sifatli kiyimlar" className="mt-1 w-full rounded-xl border p-2 text-sm" /></label>
        <label className="mt-2 block text-xs">Tugma matni<input defaultValue="Katalogni ko'rish" className="mt-1 h-11 w-full rounded-xl border px-3 text-sm" /></label>
      </div>
    </div>
  );
}

export function ColorsPhone() {
  const { style, patchStyle } = useApp();
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <img src={photos.woman} alt="" className="mx-4 h-40 w-[calc(100%-2rem)] rounded-xl object-cover" />
      <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white p-4">
        <div className="text-sm font-medium text-success">Yaxshi o&apos;qiladi ✓</div>
        <div className="mt-3 flex gap-2 overflow-auto">
          {[["Ko'k biznes", "#0060FF"], ["Bordo moda", "#7A1F3D"], ["Qora va oltin", "#C6A15B"], ["Yashil", "#1F7A4D"], ["Olovrang", "#E85D04"]].map(([name, color]) => (
            <button key={name} onClick={() => patchStyle({ primary: color })} className={`w-28 shrink-0 rounded-xl border p-2 text-left text-xs ${style.primary === color ? "border-primary" : "border-line"}`}>
              <span className="mb-1 block h-6 rounded" style={{ background: color }} />
              {name}
            </button>
          ))}
        </div>
        <Link href="/m/p/58/2" className="mt-3 block text-sm text-primary">O&apos;z rangingiz →</Link>
      </div>
    </div>
  );
}

export function ColorWheel() {
  const { style, patchStyle } = useApp();
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">O&apos;z rangingiz</h1>
      <div className="mx-auto mt-4 size-48 rounded-full" style={{ background: `conic-gradient(red, yellow, lime, cyan, blue, magenta, red)` }} />
      <input value={style.primary} onChange={(e) => patchStyle({ primary: e.target.value })} className="mt-4 h-11 w-full rounded-xl border px-3 font-mono" />
      <Link href="/m/sayt" className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Qo&apos;llash ✓</Link>
    </div>
  );
}

export function FontPhone() {
  const { style, patchStyle } = useApp();
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Shrift</h1>
      {(["Inter", "Montserrat", "Playfair", "Manrope"] as const).map((font) => (
        <button key={font} onClick={() => patchStyle({ font })} className={`mt-2 w-full rounded-2xl border p-3 text-left ${style.font === font ? "border-primary" : "border-line"}`}>
          <div className="text-lg">Aa Moda Uz</div>
          <div className="text-xs text-muted">{font}</div>
        </button>
      ))}
    </div>
  );
}

export function VoicePhone() {
  const [on, setOn] = useState(false);
  return (
    <div className="h-full bg-white px-5 text-center">
      <StatusBar />
      <div className="text-sm text-muted">1 / 14</div>
      <h1 className="mt-2 text-2xl font-bold">Gapirib sayt yarating</h1>
      <div className="mx-auto mt-4 max-w-xs rounded-2xl bg-slate-50 p-3 text-left text-sm">Assalomu alaykum! Biznesingiz nomi nima?</div>
      <button onClick={() => setOn(!on)} className="mx-auto mt-8 grid size-24 place-items-center rounded-full bg-primary text-white">{on ? "•" : "Mic"}</button>
      <p className="mt-2 text-sm">{on ? "Tinglayapman..." : "Bosib turing va gapiring"}</p>
      <Link href="/m/p/52/3" className="mt-4 block text-sm text-muted">Yozib javob berish</Link>
    </div>
  );
}

export function HelpPhone() {
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState(["1. Mahsulotlar bo'limini oching. 2. + ni bosing. 3. Rasm va narxni kiriting."]);
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      <div className="border-b px-4 py-2 font-semibold">Yordamchi · Onlayn</div>
      <div className="flex-1 space-y-2 p-4 text-sm">
        {msgs.map((m) => <div key={m} className="rounded-2xl bg-slate-50 p-3">{m}</div>)}
        <Link href="/m/p/59/1" className="inline-flex rounded-lg bg-primary px-3 py-2 text-white">Mahsulotlarga o&apos;tish</Link>
      </div>
      <form className="flex gap-2 border-t p-3" onSubmit={(e) => { e.preventDefault(); if (!text) return; setMsgs((c) => [...c, text]); setText(""); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} className="h-11 flex-1 rounded-xl border px-3" placeholder="Yozing..." />
        <button className="h-11 rounded-xl bg-primary px-3 text-white">OK</button>
      </form>
    </div>
  );
}

export function NotifyPhone() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(true);
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-2xl font-bold">Bildirishnomalar</h1>
      {["Yangi buyurtma", "Mahsulot tugadi", "Kunlik hisobot (21:00)", "Telegram'ga ham yuborish"].map((label, index) => (
        <div key={label} className="mt-2 flex items-center justify-between rounded-2xl bg-white px-3 py-3 text-sm">
          {label}
          <button type="button" onClick={() => (index === 0 ? setA(!a) : setB(!b))} className={`h-6 w-10 rounded-full ${(index === 0 ? a : b) ? "bg-primary" : "bg-slate-200"}`}>
            <span className={`block size-5 rounded-full bg-white ${(index === 0 ? a : b) ? "translate-x-4" : "translate-x-0.5"}`} />
          </button>
        </div>
      ))}
      <Link href="/kabinet/telegram" className="mt-3 block rounded-2xl bg-primary-soft p-4 text-sm font-semibold text-primary">Telegramni ulash</Link>
    </div>
  );
}

export function EmptyProducts() {
  return (
    <div className="relative h-full bg-white px-6 text-center">
      <StatusBar />
      <div className="mx-auto mt-16 grid size-24 place-items-center rounded-3xl bg-primary-soft text-3xl">📦</div>
      <h1 className="mt-4 text-2xl font-bold">Hali mahsulot yo&apos;q</h1>
      <p className="mt-1 text-sm text-muted">Birinchi mahsulotni 1 daqiqada qo&apos;shing.</p>
      <Link href="/m/p/60/1" className="mt-6 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Kamera bilan qo&apos;shish</Link>
      <Link href="/m/p/77/1" className="mt-2 flex h-12 items-center justify-center rounded-xl bg-primary-soft font-semibold text-primary">Gapirib qo&apos;shish</Link>
      <OwnerTabs active="products" />
    </div>
  );
}

export function DomainPhone() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-2xl font-bold">O&apos;z domeningiz</h1>
      <div className="mt-3 flex h-12 items-center rounded-xl border px-3">modauz.uz</div>
      <ol className="mt-4 space-y-2 text-sm">
        <li>1. Domen sotuvchisi paneliga kiring</li>
        <li>2. A yozuvi: 76.76.21.21 <button className="text-primary">Nusxa</button></li>
        <li>3. CNAME www → cname.saytstudio.uz <button className="text-primary">Nusxa</button></li>
      </ol>
      <div className="mt-3 rounded-xl bg-primary-soft p-3 text-sm text-primary">Tekshirilmoqda...</div>
      <div className="mt-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">https avtomatik ulanadi</div>
    </div>
  );
}

export function SuccessPhone() {
  return (
    <div className="h-full bg-white px-5 text-center">
      <StatusBar />
      <div className="mx-auto mt-8 grid size-16 place-items-center rounded-full bg-emerald-50 text-2xl text-success">✓</div>
      <h1 className="mt-3 text-2xl font-bold">Saytingiz internetda!</h1>
      <div className="mt-3 rounded-full bg-slate-50 px-3 py-2 text-sm">moda-uz.saytstudio.uz</div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link href="/s/moda-uz" className="flex h-11 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-white">Ochish</Link>
        <span className="flex h-11 items-center justify-center rounded-xl bg-primary-soft text-sm font-semibold text-primary">Ulashish</span>
      </div>
    </div>
  );
}

export function SiteListPhone() {
  const { sites } = useApp();
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <div className="flex items-center justify-between"><Logo size={28} compact /><Bell className="size-4" /></div>
      <h1 className="mt-3 text-2xl font-bold">Saytlarim</h1>
      {sites.map((site) => (
        <Link key={site.id} href="/m/p/55/1" className="mt-2 block rounded-2xl bg-white p-3">
          <div className="font-semibold">{site.name}</div>
          <div className="text-xs text-primary">{site.slug}.saytstudio.uz</div>
          <span className={`text-[11px] ${site.status === "published" ? "text-success" : "text-amber-600"}`}>{site.status === "published" ? "Chop etilgan" : "Qoralama"}</span>
        </Link>
      ))}
      <Link href="/m/p/53/1" className="mt-3 block rounded-2xl border border-dashed py-6 text-center text-sm">+ Yangi sayt</Link>
    </div>
  );
}

export function CameraPhone() {
  return (
    <div className="h-full bg-black text-white">
      <StatusBar light />
      <div className="px-4 text-sm">1 / 3 · Rasm</div>
      <img src={photos.dress} alt="" className="mt-3 h-72 w-full object-cover" />
      <p className="px-4 py-2 text-center text-xs">Yorug&apos; joyda, oq fon ustida suratga oling</p>
      <div className="mt-4 flex justify-center"><span className="grid size-16 place-items-center rounded-full border-4 border-white">●</span></div>
      <Link href="/m/p/60/2" className="mx-4 mt-4 flex h-11 items-center justify-center rounded-xl bg-white font-semibold text-ink">Davom etish</Link>
    </div>
  );
}

export function ProductInfoPhone() {
  const [name, setName] = useState("Qora kechki ko'ylak");
  const [price, setPrice] = useState("350000");
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="text-sm text-muted">2 / 3 · Ma&apos;lumot</div>
      <input value={name} onChange={(e) => setName(e.target.value)} className="mt-3 h-12 w-full rounded-xl border px-3" />
      <input value={price} onChange={(e) => setPrice(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-primary px-3" />
      <div className="mt-3 rounded-xl bg-primary-soft p-3 text-sm text-primary">AI tavsif yozdi — yumshoq mato, klassik siluet.</div>
      <Link href="/m/p/60/3" className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Davom etish</Link>
    </div>
  );
}

export function ProductSizesPhone() {
  const { upsertProduct, newId, toast } = useApp();
  const [size, setSize] = useState("L");
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="text-sm text-muted">3 / 3 · O&apos;lcham va rang</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {["XS", "S", "M", "L", "XL", "XXL"].map((item) => (
          <button key={item} onClick={() => setSize(item)} className={`h-9 rounded-full px-3 text-sm ${size === item ? "bg-primary text-white" : "bg-slate-100"}`}>{item}</button>
        ))}
      </div>
      <button
        onClick={() => {
          upsertProduct({ id: newId("p"), name: "Qora kechki ko'ylak", sku: "MD-M", category: "Ko'ylaklar", price: 350000, stock: 4, active: true, image: photos.dress, description: "", sizes: [size], colors: ["Bordo"] });
          toast("success", "Mahsulot saqlandi");
        }}
        className="mt-6 h-12 w-full rounded-xl bg-primary font-semibold text-white"
      >
        Saqlash ✓
      </button>
    </div>
  );
}

export function PublicHomePhone() {
  return (
    <div className="h-full bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center justify-between px-4"><Logo size={26} compact /><span>☰</span></div>
      <div className="px-4">
        <h1 className="mt-4 text-[28px] font-bold leading-tight">Biznesingiz uchun sayt — <span className="text-primary">10 daqiqada</span></h1>
        <Link href="/boshlash" className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Bepul boshlash</Link>
        <Link href="/shablonlar" className="mt-2 flex h-12 items-center justify-center rounded-xl border bg-white font-semibold">Shablonlarni ko&apos;rish</Link>
      </div>
    </div>
  );
}

export function PublicTemplatesPhone() {
  return (
    <div className="h-full bg-[#f7f9fc] px-4">
      <StatusBar />
      <h1 className="text-2xl font-bold">Shablonlar</h1>
      {[["Moda Store", photos.woman], ["Aroma Shop", photos.perfume], ["CoffeeLab", photos.coffee], ["DentaCare", photos.doctor]].map(([name, image]) => (
        <div key={String(name)} className="mt-3 overflow-hidden rounded-2xl bg-white shadow-sm">
          <img src={String(image)} alt="" className="h-28 w-full object-cover" />
          <div className="flex items-center justify-between p-3 text-sm">
            <b>{name}</b>
            <Link href="/boshlash" className="rounded-lg bg-primary px-3 py-1 text-white">Tanlash</Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PublicPricingPhone() {
  return (
    <div className="h-full bg-[#f7f9fc] px-4">
      <StatusBar />
      <h1 className="text-2xl font-bold">Tariflar</h1>
      {[
        ["Start", "89 000"],
        ["Biznes", "720 000"],
        ["Pro", "1 490 000"],
      ].map(([name, price], index) => (
        <div key={name} className={`mt-3 rounded-2xl bg-white p-4 ${index === 1 ? "border-2 border-primary" : ""}`}>
          <div className="font-semibold">{name} {index === 1 ? <span className="text-xs text-primary">Ommabop</span> : null}</div>
          <div className="text-xl font-bold">{price} so&apos;m / oy</div>
        </div>
      ))}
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
  "69": { "1": SiteListPhone, "2": BuildingPhone, "3": EditorPhone },
  "70": { "1": PagesPhone, "2": PageSettingsPhone, "3": MediaPhone },
  "72": { "1": HeaderSheet, "2": HeaderSheet, "3": HeaderSheet },
  "73": { "1": AboutSheet, "2": GallerySheet, "3": FaqSheet },
  "74": { "1": ContactSheet, "2": PromoSheet, "3": FooterSheet },
  "75": { "1": TouchStates, "2": DragState, "3": HiddenState },
  "76": { "1": ActionsSheet, "2": IconPicker, "3": LinkPicker },
  "77": { "1": VoicePhone, "2": VoiceConfirmPhone, "3": VoiceProductPhone },
  "71": { "1": BillingPhone, "2": BillingPhone, "3": BillingPhone },
  "78": { "1": MicPermission, "2": DidntHear, "3": VoiceDone },
};

export const boardCaptions: Record<string, [string, string, string]> = {
  "52": ["1. Xush kelibsiz (kirish)", "2. SMS kodni tasdiqlash", "3. Ism va bildirishnomalar"],
  "53": ["1. Qaysi sohada?", "2. Biznesingiz haqida", "3. Uslubni tanlang"],
  "54": ["1. Bosh sahifa (yuqori qism)", "2. Bosh sahifa (davomi)", "3. Bildirishnomalar"],
  "55": ["1. Sayt ko'rinishi", "2. Bo'limlar", "3. Sudrash"],
  "61": ["1. Buyurtmalar ro'yxati", "2. Buyurtma tafsilotlari", "3. Holatni o'zgartirish"],
  "64": ["1. Chop etish", "2. Saytingiz internetda", "3. O'z domeningiz"],
  "56": ["1. Kontent", "2. Dizayn", "3. Rasmni almashtirish"],
  "57": ["1. Kategoriyalar", "2. Variant", "3. Joy"],
  "58": ["1. Ranglar", "2. O'z rangingiz", "3. Shrift"],
  "59": ["1. Ro'yxat", "2. Surish", "3. Ko'p tanlash"],
  "60": ["1. Rasm", "2. Ma'lumot", "3. O'lcham"],
  "62": ["1. Mijozlar", "2. Profil", "3. Eslatma"],
  "63": ["1. Statistika", "2. Eng ko'p sotilgan", "3. Manbalar"],
  "65": ["1. Chat", "2. Ovoz", "3. Amal"],
  "66": ["1. Yana", "2. Sozlamalar", "3. Bildirishnomalar"],
  "67": ["1. Bo'sh", "2. Tasdiq", "3. Internet yo'q"],
  "68": ["1. Bosh sahifa", "2. Shablonlar", "3. Tariflar"],
  "69": ["1. Saytlarim", "2. Tayyorlanmoqda", "3. Ko'rish"],
  "70": ["1. Sahifalar", "2. Sozlama", "3. Rasmlar"],
  "72": ["1. Sarlavha", "2. Mahsulotlar", "3. Afzalliklar"],
  "73": ["1. Biz haqimizda", "2. Galereya", "3. Savol-javob"],
  "74": ["1. Aloqa", "2. Aksiya", "3. Pastki qism"],
  "75": ["1. Bosilganda", "2. Sudrash", "3. Yashirilgan"],
  "76": ["1. Amallar", "2. Ikonka", "3. Havola"],
  "77": ["1. Boshlash", "2. Tasdiq", "3. Mahsulot"],
  "71": ["1. Tarif", "2. To'lov", "3. Tarix"],
  "78": ["1. Ruxsat", "2. Eshitilmadi", "3. Tugadi"],
};
