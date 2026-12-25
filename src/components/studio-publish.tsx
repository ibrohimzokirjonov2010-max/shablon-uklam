"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Copy,
  ExternalLink,
  Eye,
  Footprints,
  Globe,
  GripHorizontal,
  Headphones,
  Heart,
  Home,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  Lightbulb,
  Link2,
  LoaderCircle,
  Menu,
  Monitor,
  MoreHorizontal,
  Package,
  Palette,
  Paperclip,
  Phone,
  PlayCircle,
  Plus,
  Printer,
  Rocket,
  Search,
  ShoppingCart,
  Smartphone,
  Tablet,
  Trash2,
  User,
  Watch,
  X,
  type LucideIcon,
} from "lucide-react";
import { BagIcon, CapIcon, DressIcon, HangerIcon, TeeIcon, TelegramIcon } from "./icons";
import { Logo } from "./logo";
import { ClassicFrame, field } from "./studio-canvas";
import { publishSite } from "@/lib/online";
import { SITE_HOST, useSite, useWords } from "@/lib/own";
import { cleanPhone } from "@/lib/phone";
import { Storefront } from "./storefront";
import { useApp } from "@/lib/data/store";
import { DNS } from "@/lib/format";
import { cn } from "@/lib/cn";

type IconType = React.ComponentType<{ className?: string; strokeWidth?: number }>;

/* ------------------------------------------------- the site behind 22–24 */

const shelves: [string, IconType][] = [
  ["Erkaklar kiyimi", TeeIcon],
  ["Ayollar kiyimi", DressIcon],
  ["Poyabzallar", Footprints],
  ["Aksessuarlar", BagIcon],
  ["Bosh kiyimlar", CapIcon],
  ["Soatlar", Watch],
];

function LiveSite({ active }: { active?: boolean }) {
  const { toast, own, sections, style, products } = useApp();
  if (own) return <div className="h-full overflow-hidden bg-white shadow-[0_3px_16px_rgba(20,50,120,.07)]"><Storefront site={{ sections, style, products }} /></div>;
  return (
    <div className="h-full overflow-hidden bg-white tracking-[-0.04em] text-ink shadow-[0_3px_16px_rgba(20,50,120,.07)]">
      <div className="flex h-[59px] items-center pl-[30px] pr-[18px]">
        <span className="flex items-center gap-[7px] text-[19px] font-bold tracking-[-0.05em]"><HangerIcon className="h-[27px] w-[33px]" /> ModaUZ</span>
        <nav className="ml-auto hidden gap-[19px] text-[12.5px] font-medium sm:flex">{["Bosh sahifa", "Katalog", "Aksiyalar", "Biz haqimizda", "Aloqa"].map((item, index) => <span key={item} className={cn("pb-[6px] pt-[8px]", index === 0 && "border-b-[1.5px] border-primary text-primary")}>{item}</span>)}</nav>
        <span className="ml-auto flex items-center gap-[18px]"><Search className="size-[18px]" strokeWidth={1.7} /><Heart className="size-[18px]" strokeWidth={1.7} /><span className="relative"><ShoppingCart className="size-[19px]" strokeWidth={1.7} /><span className="absolute -right-[7px] -top-[8px] grid size-[15px] place-items-center rounded-full bg-primary text-[9px] text-white">2</span></span></span>
      </div>
      <div className="relative mt-[25px] h-[295px] border-[1.5px] border-primary">
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((place) => <span key={place} className={cn("absolute z-20 size-[9px] rounded-full border-[1.5px] border-primary bg-white", place)} />)}
        <span className="absolute -top-[21px] left-[4px] z-20 rounded-t-[7px] rounded-br-[7px] bg-primary px-[14px] py-[4px] text-[12px] font-medium text-white">Hero bo&apos;limi</span>
        {active ? <div className="absolute -top-[17px] left-1/2 z-20 flex h-[31px] -translate-x-1/2 items-center gap-[13px] rounded-[8px] bg-white px-[11px] text-ink shadow-[0_5px_18px_rgba(20,50,120,.16)]"><GripHorizontal className="size-[16px] text-primary" /><button type="button" aria-label="Nusxa" onClick={() => toast("success", "Bo'lim nusxalandi")}><Copy className="size-[15px]" /></button><button type="button" aria-label="O'chirish" onClick={() => toast("error", "Bosh qism majburiy bo'lim, uni o'chirib bo'lmaydi")}><Trash2 className="size-[15px]" /></button></div> : null}
        <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(105deg,#e6effe_20%,#d3e3fd_75%)]">
          <img src="/design/st/pair.jpg" alt="" className="absolute bottom-0 right-0 h-full w-[49%] object-cover object-top" style={{ maskImage: "linear-gradient(to right, transparent, black 12%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 12%)" }} />
        </div>
        <span className="absolute left-[5px] top-[130px] z-10 grid size-[30px] place-items-center rounded-full bg-white shadow"><ChevronLeft className="size-[17px]" /></span>
        <span className="absolute right-[4px] top-[130px] z-10 grid size-[30px] place-items-center rounded-full bg-white shadow"><ChevronRight className="size-[17px]" /></span>
        <div className="relative pl-[47px] pt-[40px]">
          <div className="flex items-center gap-[8px] text-[14px] font-medium text-[#0a3fd0]"><span className="h-[1.5px] w-[20px] bg-primary" /> Yangi kolleksiya</div>
          <div className="mt-[11px] text-[35px] font-bold leading-[1.12] tracking-[-0.055em]">Zamonaviy<br />kiyimlar to&apos;plami</div>
          <p className="mt-[8px] text-[14px] leading-[1.35] text-[#33416b]">Ayollar va erkaklar uchun sifatli,<br />zamonaviy va qulay kiyimlar.</p>
          <div className="mt-[17px] flex gap-[13px] text-[12.5px] font-medium"><span className="flex h-[33px] items-center gap-[8px] rounded-[8px] bg-primary px-[17px] text-white">Katalogni ko&apos;rish <ArrowRight className="size-[14px]" /></span><span className="flex h-[33px] items-center gap-[8px] rounded-[8px] border border-[#b8cdf6] bg-white px-[12px]"><PlayCircle className="size-[19px] text-primary" strokeWidth={1.6} /> Kolleksiyani ko&apos;rish</span></div>
          <div className="mt-[22px] flex gap-[8px]">{["bg-primary", "bg-[#a9bbe0]", "bg-[#a9bbe0]"].map((tone, index) => <span key={index} className={cn("size-[9px] rounded-full", tone)} />)}</div>
        </div>
      </div>
      <div className="mt-[19px] grid grid-cols-6 gap-[10px] px-[9px]">
        {shelves.map(([name, Icon]) => <div key={name} className="flex h-[83px] flex-col items-center justify-center gap-[4px] rounded-[9px] text-center shadow-[0_2px_10px_rgba(20,50,120,.08)]"><Icon className="size-[31px] text-primary" strokeWidth={1.5} /><span className="max-w-[62px] text-[12px] font-medium leading-[1.2]">{name}</span></div>)}
      </div>
      <div className="mt-[26px] flex items-center justify-between px-[16px]"><b className="text-[20px] tracking-[-0.05em]">Mashhur mahsulotlar</b><span className="flex items-center gap-[8px] text-[13px] font-medium text-[#0a3fd0]">Barchasi <ArrowRight className="size-[15px]" /></span></div>
      <div className="mt-[19px] grid grid-cols-4 gap-[10px] px-[16px]">
        {["man", "woman", "hood", "shoes"].map((name) => <div key={name} className="relative overflow-hidden rounded-t-[8px] bg-[#f0f0f2]"><img src={`/design/st/${name}.jpg`} alt="" className="block w-full" /><Heart className="absolute right-[9px] top-[8px] size-[18px]" strokeWidth={1.7} /></div>)}
      </div>
    </div>
  );
}

function Behind({ children, dim, wide }: { children?: React.ReactNode; dim?: React.ReactNode; wide?: boolean }) {
  const { toast } = useApp();
  return (
    <ClassicFrame help active="/studio/ranglar" onSave={() => toast("success", "O'zgarishlar saqlandi")} dim={dim ? <div className="panel-scroll absolute inset-0 z-40 flex overflow-auto bg-[#43548f]/45 p-3 lg:p-0">{dim}</div> : null}>
      <div className="flex h-full gap-[16px] pl-3 pt-3 lg:pl-[16px] lg:pt-[14px]">
        <div className={cn("hidden min-w-0 md:block", wide ? "w-full max-w-[684px]" : "max-w-[684px] flex-1")}><LiveSite active={!dim} /></div>
        {children}
      </div>
    </ClassicFrame>
  );
}

/* ------------------------------------------------------------------ 21 */

const views: [("desktop" | "tablet" | "phone"), string, LucideIcon][] = [["desktop", "Kompyuter", Monitor], ["tablet", "Planshet", Tablet], ["phone", "Telefon", Smartphone]];

function PhoneShop() {
  const { products, toast } = useApp();
  const [liked, setLiked] = useState<string[]>([]);
  const [tab, setTab] = useState("Bosh sahifa");
  const goods = products.filter((product) => product.active).slice(0, 6);
  const tabs: [string, IconType][] = [["Bosh sahifa", Home], ["Katalog", LayoutGrid], ["Savat", BagIcon], ["Sevimlilar", Heart], ["Profil", User]];
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[39px] bg-white tracking-[-0.04em] text-ink">
      <div className="relative flex h-[40px] shrink-0 items-center justify-between px-[35px] pt-[3px] text-[12.5px] font-semibold">
        9:41 <span className="absolute left-1/2 top-[10px] h-[25px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
        <svg viewBox="0 0 54 12" className="h-[11px] w-[54px]" fill="currentColor"><path d="M0 8h2.5v4H0zM4 6h2.5v6H4zM8 3.5h2.5V12H8zM12 1h2.5v11H12zM26 2.2c2 0 3.9.8 5.3 2.1l1.2-1.3A9.5 9.5 0 0 0 26 .5 9.5 9.5 0 0 0 19.5 3l1.2 1.3A7.7 7.7 0 0 1 26 2.2zm0 3.7c1.1 0 2 .4 2.8 1l1.2-1.2a6 6 0 0 0-8 0L23.2 7c.8-.7 1.7-1.1 2.8-1.1zm0 3.6-1.7 1.2L26 12l1.7-1.3z" /><rect x="37" y="1" width="15" height="10" rx="3" /><rect x="52.5" y="4" width="1.5" height="4" rx=".7" /></svg>
      </div>
      <div className="panel-scroll min-h-0 flex-1 overflow-auto">
        <div className="flex h-[46px] items-center px-[15px]"><Menu className="size-[21px]" /><span className="ml-auto flex items-center gap-[6px] pl-[26px] text-[17.5px] font-bold tracking-[-0.05em]"><BagIcon className="size-[23px] text-primary" /> ModaUZ</span><Search className="ml-auto size-[19px]" /><span className="relative ml-[15px]"><ShoppingCart className="size-[19px]" /><span className="absolute -right-[6px] -top-[7px] grid size-[13px] place-items-center rounded-full bg-primary text-[8.5px] text-white">2</span></span></div>
        <div className="relative h-[220px] overflow-hidden bg-[linear-gradient(100deg,#eaf1fe_30%,#cfe0fc)]">
          <img src="/design/st/pair-navy.jpg" alt="" className="absolute bottom-0 right-0 h-full w-[61%] object-cover object-top" style={{ maskImage: "linear-gradient(to right, transparent, black 16%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 16%)" }} />
          <div className="relative pl-[15px] pt-[23px]">
            <div className="flex items-center gap-[6px] text-[9.5px] font-semibold tracking-[.03em] text-[#0a3fd0]"><span className="h-[1.5px] w-[16px] bg-primary" /> YANGI KOLLEKSIYA</div>
            <div className="mt-[7px] text-[24px] font-bold leading-[1.08] tracking-[-0.055em]">Zamonaviy<br />kiyimlar<br />to&apos;plami</div>
            <p className="mt-[8px] text-[12px] leading-[1.3] text-[#33416b]">Sifat, uslub va qulaylik<br />bir joyda.</p>
            <span className="mt-[13px] inline-flex h-[29px] items-center gap-[6px] rounded-[7px] bg-primary px-[12px] text-[10.5px] font-medium text-white">Katalogni ko&apos;rish <ArrowRight className="size-[12px]" /></span>
          </div>
        </div>
        <div className="flex justify-center gap-[7px] py-[11px]">{["bg-primary", "bg-[#cfd6e6]", "bg-[#cfd6e6]"].map((tone, index) => <span key={index} className={cn("size-[7px] rounded-full", tone)} />)}</div>
        <div className="grid grid-cols-5 gap-[9px] px-[11px] text-center text-[9.5px] font-medium leading-[1.2]">
          {shelves.slice(0, 5).map(([name, Icon], index) => <div key={name}><span className="grid h-[36px] place-items-center rounded-[9px] bg-[#eaf1fe]">{index === 4 ? <Watch className="size-[21px] text-primary" strokeWidth={1.7} /> : <Icon className="size-[22px]" strokeWidth={1.6} />}</span><span className="mt-[5px] block">{index === 3 ? "Sumkalar" : index === 4 ? "Aksessuarlar" : name}</span></div>)}
        </div>
        <div className="mt-[25px] flex items-center justify-between px-[11px]"><b className="text-[14px]">Eng ommabop mahsulotlar</b><span className="flex items-center gap-[5px] text-[10.5px] font-medium text-[#0a3fd0]">Barchasini ko&apos;rish <ArrowRight className="size-[12px]" /></span></div>
        <div className="mt-[15px] grid grid-cols-2 gap-[11px] px-[11px] pb-4">
          {goods.map((product, index) => (
            <div key={product.id}>
              <div className="relative h-[146px] overflow-hidden rounded-[8px] bg-[#f0f0f2]"><img src={index === 0 ? "/design/st/man2.jpg" : index === 1 ? "/design/st/woman2.jpg" : product.image} alt="" className={cn("w-full object-cover", index > 1 && "h-full")} /><button type="button" aria-label="Yoqtirish" onClick={() => setLiked(liked.includes(product.id) ? liked.filter((id) => id !== product.id) : [...liked, product.id])} className="absolute right-[7px] top-[7px]"><Heart className={cn("size-[17px]", liked.includes(product.id) && "fill-[#e11d2e] text-[#e11d2e]")} /></button></div>
              <div className="mt-[6px] truncate text-[11px] font-medium">{product.name}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative grid h-[76px] shrink-0 grid-cols-5 bg-white pt-[10px] text-center text-[9.5px] font-medium shadow-[0_-3px_12px_rgba(20,50,120,.06)]">
        {tabs.map(([name, Icon]) => <button key={name} type="button" onClick={() => { setTab(name); if (name !== "Bosh sahifa") toast("info", `${name}: to'liq ko'rinishi saytning o'zida ochiladi`); }} className={cn("relative flex flex-col items-center gap-[3px]", tab === name && "text-primary")}><Icon className={cn("size-[21px]", tab === name && name === "Bosh sahifa" && "fill-primary")} strokeWidth={1.7} />{name === "Savat" ? <span className="absolute right-[15px] top-[-4px] grid size-[13px] place-items-center rounded-full bg-primary text-[8.5px] text-white">2</span> : null}{name}</button>)}
        <span className="absolute bottom-[8px] left-1/2 h-[4px] w-[117px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function QrFrame({ value }: { value: string }) {
  return (
    <div className="relative grid size-[166px] place-items-center">
      {["left-0 top-0 border-l-2 border-t-2 rounded-tl-[8px]", "right-0 top-0 border-r-2 border-t-2 rounded-tr-[8px]", "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-[8px]", "bottom-0 right-0 border-b-2 border-r-2 rounded-br-[8px]"].map((place) => <span key={place} className={cn("absolute size-[27px] border-primary", place)} />)}
      <QRCodeSVG value={value} size={138} fgColor="#0a0a0a" />
    </div>
  );
}

export function PreviewScreen() {
  const { slug, own } = useApp();
  const [device, setDevice] = useState<(typeof views)[number][0]>("phone");
  const { link: address } = useSite();
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[linear-gradient(160deg,#edf2ff,#e2ebfe)]">
      <svg viewBox="0 0 1400 723" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden><path d="M0 520C60 390 190 345 320 350c170 8 290 80 520 45 260-40 470-80 540-395h20v723H0z" fill="#d9e5fd" opacity=".75" /></svg>
      <header className="relative z-10 flex h-[60px] shrink-0 items-center gap-3 bg-[#232a3b] px-3 text-white sm:px-[25px]">
        <Link href="/kabinet" aria-label="Kabinet"><Logo tone="light" size={32} /></Link>
        <span className="mx-[9px] hidden h-[28px] w-px bg-white/25 md:block" />
        <span className="hidden items-center gap-[10px] text-[15px] font-medium tracking-[-0.03em] md:flex"><Eye className="size-[21px]" strokeWidth={1.7} /> Ko&apos;rish rejimi</span>
        <div className="mx-auto flex rounded-[10px] bg-white/8 p-px text-[14.5px] font-medium tracking-[-0.03em] lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          {views.map(([id, label, Icon]) => <button key={id} type="button" aria-label={label} onClick={() => setDevice(id)} className={cn("flex h-[35px] items-center gap-[9px] rounded-[10px] px-[12px] sm:px-[19px]", device === id && "bg-[#dfeaff] text-[#0a3fd0]")}><Icon className="size-[20px]" strokeWidth={1.7} /> <span className="hidden sm:inline">{label}</span></button>)}
        </div>
        <div className="ml-auto flex gap-[12px] text-[14.5px] font-medium tracking-[-0.03em] sm:gap-[20px]">
          <Link href="/studio" className="flex h-[38px] items-center gap-[12px] rounded-[9px] border border-white/25 px-[12px] sm:px-[17px]"><ArrowLeft className="size-[19px]" /> <span className="hidden lg:inline">Tahrirga qaytish</span></Link>
          <Link href="/studio/chop-etish" className="flex h-[38px] items-center gap-[10px] rounded-[9px] bg-primary px-[12px] sm:px-[17px]"><Printer className="size-[20px]" strokeWidth={1.7} /> <span className="hidden lg:inline">Chop etish</span></Link>
        </div>
      </header>
      {device === "phone" ? (
        <div className="relative flex flex-1 flex-wrap items-start justify-center gap-6 px-4 pb-4 pt-[12px] lg:block">
          <div className="relative h-[651px] w-[350px] rounded-[51px] bg-[linear-gradient(90deg,#8b8e95,#3a3d44_3%,#4a4d55_97%,#9a9da5)] p-[3px] shadow-[0_22px_50px_rgba(30,60,130,.28)] lg:mx-auto">
            <div className="h-full rounded-[48px] bg-black p-[9px]">{own ? <iframe title="Sayt telefonda" src={`/s/${slug}`} className="block size-full rounded-[39px] border-0 bg-white" /> : <PhoneShop />}</div>
          </div>
          <div className="flex w-[246px] flex-col items-center rounded-[18px] bg-white px-[20px] pb-[16px] pt-[17px] shadow-[0_18px_44px_rgba(40,80,170,.14)] lg:absolute lg:left-[calc(50%+259px)] lg:top-[172px]">
            <div className="flex items-center gap-[12px] text-[15.5px] font-bold tracking-[-0.045em] text-ink"><Smartphone className="size-[23px] text-primary" strokeWidth={1.7} /> Telefoningizda oching</div>
            <div className="mt-[21px]"><QrFrame value={`https://${address}`} /></div>
            <div className="mt-[19px] flex h-[39px] w-full items-center justify-center gap-[10px] rounded-[10px] bg-[#f0f4fd] text-[14px] font-medium tracking-[-0.03em] text-ink"><Link2 className="size-[18px]" /> {address}</div>
          </div>
        </div>
      ) : (
        <div className="relative flex flex-1 justify-center p-4">
          <div className={cn("w-full overflow-hidden rounded-[16px] bg-white shadow-[0_22px_50px_rgba(30,60,130,.2)]", device === "tablet" ? "max-w-[720px] border-[10px] border-black" : "max-w-[1180px]")}><iframe title="Sayt ko'rinishi" src={`/s/${slug || "moda-uz"}`} className="block h-[calc(100vh/var(--ui)-92px)] w-full" /></div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ 22 */

type Message = { from: "bot" | "user"; text: string; time: string; link?: [string, string] };

const answers: { test: RegExp; text: string; link?: [string, string] }[] = [
  { test: /domen|manzil|https/i, text: "Domen ulash oynasida domeningizni yozing va ikkita DNS yozuvini qo'shing. Odatda 5–30 daqiqada ulanadi.", link: ["Domen ulash", "/studio/domen"] },
  { test: /rang|shrift|uslub|dizayn/i, text: "Dizayn bo'limida palitra, shrift va burchak shaklini tanlaysiz — sayt darhol yangilanadi.", link: ["Ranglarni ochish", "/studio/ranglar"] },
  { test: /buyurtma/i, text: "Yangi buyurtmalar Buyurtmalar bo'limida. \"Qabul qilish\" tugmasi holatini \"Jarayonda\"ga o'tkazadi.", link: ["Buyurtmalarni ochish", "/studio/buyurtmalar"] },
  { test: /tarif|to'lov|tolov|narx/i, text: "Joriy tarif, limitlar va to'lov usuli To'lov va tarif bo'limida.", link: ["Tarifni ko'rish", "/studio/tarif"] },
  { test: /chop|internet|e'lon/i, text: "Chop etish oynasida bepul manzilni tanlang, tekshiruvdan o'ting va tugmani bosing.", link: ["Chop etish", "/studio/chop-etish"] },
  { test: /mahsulot|tovar/i, text: "Mahsulotlar bo'limida \"+ Mahsulot qo'shish\" tugmasini bosing, rasm, nom va narxni kiriting, keyin \"Saqlash\".", link: ["Mahsulotlar bo'limiga o'tish", "/studio/mahsulotlar"] },
];

function Bot({ size }: { size: number }) {
  return <img src="/design/st/robot.jpg" alt="" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />;
}

export function HelpScreen() {
  const { toast } = useApp();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [menu, setMenu] = useState(false);
  const ask = (question: string) => {
    const value = question.trim();
    if (!value) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const answer = answers.find((item) => item.test.test(value));
    setMessages((list) => [...list, { from: "user", text: value, time }, { from: "bot", text: answer?.text ?? "Bu savolga tayyor javobim yo'q. Operator bilan gaplashing, jonli odam yordam beradi.", time, link: answer?.link ?? ["Operatorga yozish", "/yordam#murojaat"] }]);
    setText("");
  };
  const bubble = "rounded-[13px] border border-line/60 bg-white text-[13px] leading-[1.4] shadow-[0_2px_10px_rgba(20,50,120,.05)]";
  const quick: [string, LucideIcon, () => void][] = [
    ["Mahsulot qo'shish", ShoppingCart, () => router.push("/studio/mahsulot")],
    ["Rangni o'zgartirish", Palette, () => router.push("/studio/ranglar")],
    ["Domen ulash", Globe, () => router.push("/studio/domen")],
    ["Operator bilan gaplashish", Headphones, () => router.push("/yordam#murojaat")],
  ];
  return (
    <Behind>
      <aside className="mb-[16px] mr-3 flex w-full shrink-0 flex-col overflow-hidden rounded-[14px] border border-line/50 bg-white tracking-[-0.035em] text-ink shadow-[0_5px_24px_rgba(20,50,120,.1)] lg:-mt-[6px] lg:mr-[3px] lg:w-[392px]">
        <div className="relative flex items-center gap-[17px] border-b border-line/50 px-[22px] pb-[8px] pt-[14px]">
          <Bot size={64} />
          <div className="flex-1"><div className="text-[17px] font-bold leading-tight">Yordamchi</div><div className="mt-[3px] flex items-center gap-[7px] text-[12px] text-[#0a8a3a]"><span className="size-[8px] rounded-full bg-[#0ea348]" /> Onlayn</div><div className="mt-[2px] text-[13px] text-body">Sayt va biznes bo&apos;yicha maslahat</div></div>
          <button type="button" aria-label="Menyu" onClick={() => setMenu(!menu)} className="self-start"><MoreHorizontal className="size-[20px]" /></button>
          <Link href="/studio" aria-label="Yopish" className="self-start"><X className="size-[20px]" strokeWidth={1.7} /></Link>
          {menu ? <button type="button" onClick={() => { setMessages([]); setMenu(false); toast("info", "Suhbat tozalandi"); }} className="absolute right-[44px] top-[40px] z-10 rounded-[9px] border border-line bg-white px-3 py-2 text-[12.5px] shadow-lg">Suhbatni tozalash</button> : null}
        </div>
        <div className="panel-scroll min-h-0 flex-1 space-y-[14px] overflow-auto px-[15px] py-[12px]">
          <div className="ml-auto w-[267px] rounded-[13px] bg-[#dbe7ff] px-[15px] pb-[6px] pt-[10px] text-[13.5px]">Mahsulotlarni qanday qo&apos;shaman?<span className="mt-[1px] flex items-center justify-end gap-[5px] text-[11px] text-body">14:24 <CheckCheck className="size-[14px] text-primary" /></span></div>
          <div className="flex gap-[9px]"><Bot size={32} />
            <div className={cn(bubble, "flex-1 px-[12px] pb-[6px] pt-[9px]")}>
              Mahsulot qo&apos;shish juda oson:
              <ol className="mt-[6px] space-y-[5px] text-[12.5px]">
                {[<>Chap menyudan <b>“Mahsulotlar”</b> bo&apos;limiga o&apos;ting.</>, <>Yuqori o&apos;ngdagi <b>“+ Mahsulot qo&apos;shish”</b> tugmasini bosing.</>, <>Mahsulot nomi, rasm, narx va boshqa ma&apos;lumotlarni to&apos;ldirib, <b>“Saqlash”</b> ni bosing.</>].map((line, index) => <li key={index} className="flex gap-[7px]"><span className="mt-[1px] grid size-[17px] shrink-0 place-items-center rounded-full bg-primary text-[10.5px] text-white">{index + 1}</span><span className="leading-[1.3]">{line}</span></li>)}
              </ol>
              <Link href="/studio/mahsulotlar" className="mt-[9px] flex h-[33px] w-[262px] items-center justify-center gap-[10px] rounded-[8px] bg-primary text-[13px] font-medium text-white"><ShoppingCart className="size-[18px]" strokeWidth={1.7} /> Mahsulotlar bo&apos;limiga o&apos;tish <ArrowRight className="size-[15px]" /></Link>
              <div className="mt-[1px] text-right text-[11px] text-body">14:24</div>
            </div>
          </div>
          <div className="flex gap-[9px]"><Bot size={32} />
            <div className={cn(bubble, "relative flex-1 bg-[linear-gradient(100deg,#eafaf0,#f7fdf9)] px-[14px] pb-[5px] pt-[12px] text-[12.5px]")}>
              <div className="flex gap-[8px] pr-[64px]"><Lightbulb className="size-[18px] shrink-0 text-[#0a8a3a]" strokeWidth={1.7} /><span><b>Maslahat:</b> Bosh qismga aksiya banneri qo&apos;shsangiz, mijozlar e&apos;tiborini tortadi.</span></div>
              <img src="/design/st/idea.jpg" alt="" className="absolute right-[8px] top-[7px] w-[58px] mix-blend-multiply" />
              <Link href="/studio/aksiya" className="mt-[10px] inline-flex h-[32px] items-center gap-[8px] rounded-full border border-primary/70 bg-white px-[23px] text-[13px] font-medium text-[#0a3fd0]"><Plus className="size-[16px]" /> Qo&apos;shish</Link>
              <span className="float-right mt-[25px] text-[11px] text-body">14:25</span>
            </div>
          </div>
          {messages.map((message, index) =>
            message.from === "user" ? (
              <div key={index} className="ml-auto w-fit max-w-[267px] rounded-[13px] bg-[#dbe7ff] px-[15px] pb-[6px] pt-[10px] text-[13px]">{message.text}<span className="mt-[1px] block text-right text-[11px] text-body">{message.time}</span></div>
            ) : (
              <div key={index} className="flex gap-[9px]"><Bot size={32} /><div className={cn(bubble, "flex-1 px-[12px] pb-[6px] pt-[9px]")}>{message.text}{message.link ? <Link href={message.link[1]} className="mt-[8px] flex h-[31px] w-fit items-center gap-[8px] rounded-[8px] bg-primary px-4 text-[12.5px] font-medium text-white">{message.link[0]} <ArrowRight className="size-[14px]" /></Link> : null}<div className="text-right text-[11px] text-body">{message.time}</div></div></div>
            ),
          )}
        </div>
        <div className="flex flex-wrap gap-[9px] px-[15px] pb-[16px]">
          {quick.map(([label, Icon, action]) => <button key={label} type="button" onClick={action} className="flex h-[35px] flex-auto items-center justify-center gap-[9px] rounded-[12px] border border-line/60 px-[10px] text-[13px] font-medium shadow-[0_2px_8px_rgba(20,50,120,.05)]"><Icon className="size-[18px] text-primary" strokeWidth={1.7} /> {label}</button>)}
        </div>
        <form onSubmit={(event) => { event.preventDefault(); ask(text); }} className="flex gap-[8px] border-t border-line/50 px-[15px] pb-[19px] pt-[14px]">
          <label className="grid size-[40px] shrink-0 cursor-pointer place-items-center rounded-[10px] bg-[#f3f6fd]"><Paperclip className="size-[18px]" strokeWidth={1.7} /><input type="file" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) toast("info", `${file.name}: fayl yuborish hali ulanmagan`); }} /></label>
          <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Savolingizni yozing..." className={cn(field, "h-[40px] min-w-0 flex-1")} />
          <button type="submit" aria-label="Yuborish" className="grid size-[40px] shrink-0 place-items-center rounded-[9px] bg-primary text-white"><TelegramIcon className="size-[21px]" /></button>
        </form>
      </aside>
    </Behind>
  );
}

/* ------------------------------------------------------------------ 23 */

export function PublishScreen() {
  const app = useApp();
  const { slug, products, sections, publish, hold, toast, own } = app;
  const site = useSite();
  const words = useWords();
  const router = useRouter();
  const [working, setWorking] = useState(false);
  const run = async () => {
    const good = value.replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (!own) { publish(value); toast("success", "Sayt chop etildi"); router.push("/chop-etildi"); return; }
    if (good.length < 3) { toast("error", "Manzil kamida 3 ta harf yoki raqam bo'lsin"); return; }
    setWorking(true);
    const result = await publishSite(app, good, site.name);
    setWorking(false);
    if (result.state === "band") { toast("error", "Bu manzil band, boshqasini yozing"); return; }
    if (result.state === "big") { toast("error", "Rasmlar juda ko'p: bir nechtasini o'chirib qayta bosing"); return; }
    if (result.state === "newer") { toast("error", "Boshqa qurilmada yangiroq nusxa bor. Boshqaruv panelini oching va qaysi biri qolishini tanlang"); return; }
    if (result.state === "pay") { hold(good, result.wait); router.push("/boshlash/tolov"); return; }
    if (!("token" in result)) { toast("error", "Chop etilmadi. Internetni tekshirib qayta bosing"); return; }
    publish(good, { online: result.state === "online", token: result.token });
    router.push("/chop-etildi");
  };
  const [value, setValue] = useState(slug || "moda-uz");
  const busy = ["admin", "www", "api", "saytstudio"].includes(value);
  const short = value.length < 3;
  const header = sections.find((section) => section.type === "header")?.data ?? {};
  const checks: [string, LucideIcon, boolean][] = [
    [header.logoImage ? "Logo bor" : "Logo yo'q: sayt nomi yoziladi", ImageIcon, Boolean(header.logoImage)],
    ["Telefon raqam bor", Phone, own ? Boolean(cleanPhone(header.phone)) : Boolean(header.phone)],
    [`${words.goods}: ${products.filter((product) => product.active).length}`, Package, products.some((product) => product.active)],
    ["Telefon versiyasi (mobil) tayyor", Smartphone, true],
  ];
  return (
    <Behind
      wide
      dim={
        <section role="dialog" aria-modal aria-label="Saytni chop etish" className="m-auto w-full max-w-[826px] rounded-[16px] bg-white p-4 tracking-[-0.035em] text-ink shadow-[0_24px_70px_rgba(20,40,110,.3)] sm:p-[18px_22px_18px_24px] lg:ml-[calc(50%-271px)] lg:mt-[73px]">
          <div className="flex items-start gap-[21px] pl-[3px]">
            <span className="grid size-[62px] shrink-0 place-items-center rounded-[13px] bg-[linear-gradient(145deg,#2f86ff,#0051f5)] text-white"><Rocket className="size-[37px]" strokeWidth={1.4} /></span>
            <div className="flex-1"><h1 className="text-[24px] font-bold leading-[1.15] tracking-[-0.05em]">Saytni chop etish</h1><p className="mt-[3px] text-[15.5px] text-body">Saytingizni internetda ommaga oching.</p></div>
            <Link href="/studio" aria-label="Yopish" className="mt-[6px]"><X className="size-[24px]" strokeWidth={1.5} /></Link>
          </div>
          <div className="mx-auto mt-[11px] flex max-w-[545px] items-start justify-between text-[14.5px]">
            {["Manzil", "Tekshiruv", "Chop etish"].map((step, index) => <span key={step} className="contents">{index ? <span className="mx-[12px] mt-[19px] h-[1.5px] flex-1 bg-[#cbd3ea]" /> : null}<span className={cn("flex w-[76px] flex-col items-center gap-[5px] whitespace-nowrap", index === 0 ? "font-semibold text-[#0a3fd0]" : "text-body")}><span className={cn("grid size-[38px] place-items-center rounded-full text-[15px]", index === 0 ? "bg-primary font-medium text-white ring-2 ring-[#bcd3ff]" : "border border-[#d5ddf0] bg-[#f6f8fe] text-ink")}>{index + 1}</span>{step}</span></span>)}
          </div>
          <div className="mt-[20px] grid gap-[18px] md:grid-cols-[304px_1fr]">
            <img src="/design/st/launch.png" alt="" className="hidden w-[304px] mix-blend-multiply md:block" />
            <div className="border-line/70 md:border-l md:pl-[20px]">
              <label htmlFor="site-address" className="flex items-center gap-[9px] text-[14px] font-semibold">{own ? "Sayt manzili" : "Bepul manzil (subdomen)"} <span title="Sayt shu manzilda ochiladi. Keyin o'z domeningizni ulashingiz mumkin."><Info className="size-[17px]" strokeWidth={1.6} /></span></label>
              <div className="mt-[7px] flex items-center gap-[15px]">
                <div className="flex h-[38px] min-w-0 flex-1 overflow-hidden rounded-[9px] border border-[#c9d5ee] focus-within:border-primary"><input id="site-address" value={value} onChange={(event) => setValue(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40))} className="min-w-0 flex-1 px-[15px] text-[15px] font-medium outline-none" /><span className="grid place-items-center bg-[#eff3fc] order-first px-[14px] text-[14.5px] text-body" hidden={!own}>{SITE_HOST}/s/</span>{own ? null : <span className="grid place-items-center bg-[#eff3fc] px-[14px] text-[14.5px] text-body">.saytstudio.uz</span>}</div>
                <span className={cn("flex h-[28px] items-center gap-[5px] whitespace-nowrap rounded-[7px] px-[11px] text-[13.5px] font-medium", busy || short ? "bg-[#ffe3e5] text-[#b3142a]" : "bg-[#dcf7e5] text-[#0a7a38]")}>{busy ? "Band" : short ? "Qisqa" : "Bo'sh"} {busy || short ? <X className="size-[15px]" /> : <Check className="size-[16px]" />}</span>
              </div>
              <div className="mt-[16px] rounded-[12px] border border-[#d7e0f3] bg-[#fbfcff] p-[8px_18px_4px_17px] text-[13.5px]">
                <div className="flex items-center gap-[15px]"><ClipboardList className="size-[33px] text-primary" strokeWidth={1.5} /><div><div className="text-[14.5px] font-bold leading-tight">Chop etishdan oldin tekshiruv</div><div className="text-[12.5px] text-body">Saytingiz to&apos;liq va to&apos;g&apos;ri sozlanganini tekshiring.</div></div></div>
                <div className="mt-[5px] divide-y divide-line/60">
                  {checks.map(([label, Icon, good]) => <div key={label} className="flex h-[31.8px] items-center gap-[16px]"><span className={cn("grid size-[19px] place-items-center rounded-full text-white", good ? "bg-[#0a8f35]" : "bg-[#e11d2e]")}>{good ? <Check className="size-[12px]" strokeWidth={3} /> : <X className="size-[12px]" strokeWidth={3} />}</span><Icon className="size-[20px]" strokeWidth={1.5} /> <span className="flex-1 font-medium">{label}</span>{good ? <Check className="size-[19px] text-[#0a8f35]" /> : null}</div>)}
                  {own ? null : <div className="flex h-[33px] items-center gap-[19px]"><AlertCircle className="size-[21px] fill-[#ff9a0a] text-white" /><span className="flex-1 font-medium">SEO tavsifi yo&apos;q — qo&apos;shish tavsiya etiladi</span><Link href="/studio/sozlamalar" className="flex items-center gap-[7px] whitespace-nowrap font-medium text-[#0a3fd0]">Qo&apos;shish <ArrowRight className="size-[17px]" /></Link></div>}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-[22px] flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-[17px]">
            <Link href="/studio/domen" className="flex items-center gap-[11px] text-[14.5px] font-medium text-[#0a3fd0]"><Globe className="size-[24px]" strokeWidth={1.6} /> O&apos;z domeningiz bormi? Ulash <ArrowRight className="size-[17px]" /></Link>
            <button type="button" disabled={busy || short || working} onClick={run} className="flex h-[46px] w-full items-center justify-center gap-[12px] rounded-[10px] bg-primary text-[17px] font-medium text-white disabled:opacity-50 sm:w-[334px]"><Rocket className="size-[24px]" strokeWidth={1.5} /> {working ? "Chop etilmoqda..." : "Chop etish"}</button>
          </div>
        </section>
      }
    />
  );
}

/* ------------------------------------------------------------------ 24 */

export function DomainScreen() {
  return <Behind wide dim={<div className="m-auto w-full max-w-[907px] lg:ml-[calc(50%-333px)] lg:mt-[66px]"><DomainCard /></div>} />;
}

function Step({ index, title, text, children }: { index: number; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[17px]">
      <span className="grid size-[31px] shrink-0 place-items-center rounded-full bg-[linear-gradient(145deg,#3f86ff,#0a57f5)] text-[15px] text-white">{index}</span>
      <div className="min-w-0 flex-1"><div className="text-[16px] font-bold leading-tight tracking-[-0.05em]">{title}</div><p className="mt-[3px] text-[12.5px] leading-[1.4] text-body">{text}</p></div>
      {children}
    </div>
  );
}

export function DomainCard() {
  const { domain, domainStatus, setDomain, toast } = useApp();
  const copy = (value: string) => { navigator.clipboard.writeText(value); toast("success", "Nusxa olindi"); };
  const valid = /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(domain.trim());
  const box = "rounded-[12px] border border-line/70 shadow-[0_2px_10px_rgba(20,50,120,.04)]";
  return (
    <section role="dialog" aria-label="Domen ulash" className="w-full rounded-[16px] bg-white p-4 tracking-[-0.035em] text-ink shadow-[0_24px_70px_rgba(20,40,110,.3)] sm:p-[15px_19px_20px_25px]">
      <div className="flex items-start gap-[17px]">
        <span className="grid size-[58px] shrink-0 place-items-center rounded-[12px] bg-[linear-gradient(145deg,#2f86ff,#0051f5)] text-white"><Globe className="size-[36px]" strokeWidth={1.3} /></span>
        <div className="flex-1"><h1 className="text-[22px] font-bold leading-tight tracking-[-0.05em]">O&apos;z domeningizni ulash</h1><p className="mt-[2px] text-[14.5px] text-body">Saytingizni o&apos;z domeningiz (masalan, modauz.uz) bilan ishlating.</p></div>
        <Link href="/studio" aria-label="Yopish" className="mr-[4px] mt-[6px]"><X className="size-[23px]" strokeWidth={1.5} /></Link>
      </div>
      <div className="mt-[14px] grid gap-[15px] lg:grid-cols-[1fr_247px]">
        <div>
          <label htmlFor="own-domain" className="block text-[13.5px] font-semibold">Domeningiz</label>
          <div className="mr-[12px] mt-[6px] flex gap-[12px]">
            <span className="flex h-[41px] min-w-0 flex-1 items-center gap-[11px] rounded-[9px] border border-[#c9d5ee] px-[15px] focus-within:border-primary"><Link2 className="size-[18px] shrink-0" /><input id="own-domain" value={domain} onChange={(event) => setDomain(event.target.value, "idle")} placeholder="modauz.uz" className="w-full min-w-0 bg-transparent text-[15.5px] font-medium outline-none" /></span>
            <button type="button" onClick={() => { if (!valid) { toast("error", "Domenni to'g'ri yozing, masalan modauz.uz"); return; } setDomain(domain.trim(), "pending"); toast("info", "DNS tekshirilmoqda"); }} className="h-[41px] rounded-[9px] bg-primary px-[27px] text-[15px] font-medium text-white">Tekshirish</button>
          </div>
          <div className={cn(box, "mt-[20px] p-[11px_29px_11px_16px]")}><Step index={1} title="Domen sotuvchisi paneliga kiring" text="Domeningizni ro'yxatdan o'tkazgan provayder (masalan, Uzum Domains, Reg.uz, Nic.uz va boshqalar) paneliga kiring."><a href="https://cctld.uz" target="_blank" rel="noreferrer" aria-label="UZ domenlari ro'yxati" className="text-primary"><ExternalLink className="size-[20px]" strokeWidth={1.7} /></a></Step></div>
          <div className={cn(box, "mt-[10px] p-[12px_24px_16px_16px]")}>
            <Step index={2} title="Quyidagi yozuvlarni qo'shing" text="Domeningiz DNS sozlamalariga quyidagi yozuvlarni kiriting:" />
            <div className="mt-[11px] overflow-hidden rounded-[9px] border border-[#d7e0f3] text-[14px]">
              <div className="grid h-[33px] grid-cols-[108px_1fr_1.9fr_40px] items-center bg-[#eaf0fc] pl-[24px] text-[12.5px] font-semibold"><span>Turi</span><span>Nomi</span><span>Qiymati</span></div>
              {[["A", "@", DNS.aRecord], ["CNAME", "www", DNS.cnameValue]].map(([type, name, record]) => <div key={type} className="grid h-[41px] grid-cols-[108px_1fr_1.9fr_40px] items-center border-t border-[#d7e0f3] pl-[24px] font-medium"><span><span className="inline-grid h-[25px] min-w-[49px] place-items-center rounded-[6px] bg-[#e0e9fb] px-[12px] text-[12.5px] font-semibold">{type}</span></span><span>{name}</span><span className="truncate">{record}</span><button type="button" aria-label="Nusxa" onClick={() => copy(record)} className="text-primary"><Copy className="size-[17px]" /></button></div>)}
            </div>
          </div>
          <div className={cn(box, "mt-[19px] p-[13px_12px_14px_16px]")}><Step index={3} title="Tekshirish" text="Yozuvlarni qo'shib bo'lgach, ulanishni tekshiramiz."><span className="hidden h-[39px] items-center gap-[12px] whitespace-nowrap rounded-full border border-[#dbe3f5] px-[11px] text-[12px] font-medium tracking-[-0.045em] sm:flex">{domainStatus === "pending" ? <LoaderCircle className="size-[22px] animate-spin text-primary" /> : <LoaderCircle className="size-[22px] text-primary" />}{domainStatus === "pending" ? "Kutilmoqda... (odatda 5–30 daqiqa)" : "Hali tekshirilmagan"}</span></Step></div>
        </div>
        <aside className={cn(box, "bg-[linear-gradient(180deg,#edf3ff,#fbfcff_45%)] p-[17px_10px_16px] lg:mt-[4px]")}>
          <svg viewBox="0 0 120 120" className="mx-auto size-[112px]" aria-hidden><defs><linearGradient id="ssl" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4f97ff" /><stop offset="1" stopColor="#1f62ee" /></linearGradient></defs><path d="M60 6 14 22v34c0 28 18 46 46 58 28-12 46-30 46-58V22z" fill="url(#ssl)" /><path d="M60 17 24 29v27c0 22 14 36 36 46 22-10 36-24 36-46V29z" fill="#dbe9ff" /><path d="M48 54v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#2f6ff0" strokeWidth="6" /><rect x="41" y="53" width="38" height="31" rx="6" fill="#2766ec" /><path d="M60 62a4 4 0 0 1 2 7.5V75h-4v-5.5a4 4 0 0 1 2-7.5z" fill="#fff" /><circle cx="97" cy="95" r="20" fill="#0aa02f" /><path d="m88 95 7 7 12-13" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div className="mt-[15px] px-[10px] text-[20.5px] font-bold leading-[1.22] tracking-[-0.055em]">SSL (https)<br />avtomatik ulanadi</div>
          <p className="mt-[10px] px-[10px] text-[13px] leading-[1.46] text-body">Domen muvaffaqiyatli ulangandan so&apos;ng, saytning xavfsiz (https) versiyasi avtomatik ravishda faollashadi.</p>
          <ul className="mt-[14px] space-y-[10px] rounded-[11px] bg-[#e5f9ec] p-[13px_12px] text-[12px] font-medium">{["Xavfsiz ulanish (https)", "Avtomatik sertifikat", "Qo'shimcha sozlama shart emas"].map((item) => <li key={item} className="flex items-center gap-[11px]"><CheckCircle2 className="size-[17px] shrink-0 fill-[#0a8f35] text-white" /> {item}</li>)}</ul>
        </aside>
      </div>
    </section>
  );
}
