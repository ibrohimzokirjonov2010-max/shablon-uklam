"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bell, Box, Camera, Check, ChevronDown, CirclePlay, CircleQuestionMark, Coins, Crop, ExternalLink, EyeOff, Globe, House, Image as ImageIcon, ImageDown, Info, LayoutGrid, MapPin, Menu, MessageCircleQuestionMark, Mic, MoonStar, Move, Package, PanelBottom, Palette, Pencil, Percent, Phone, Plus, PlusCircle, RotateCw, Scissors, Search, Share2, ShoppingCart, SquarePlus, Star, Store, Tag, Trash2, Type, User, Users, WandSparkles, X, Zap, ChartNoAxesColumn, Sparkles, Grip } from "lucide-react";
import Link from "next/link";
import { Arrow, Bar, Btn, BrandTop, Dots, Find, Foot, In, Keypad, OkDot, Round, Scr, Seg, Sheet, ShopHead, ShopHero, ShopTop, Tabs, Thumb, Tile, Title, Toggle, Veil, card, ph, som, type IconType } from "./phone-kit";
import { DressIcon, PerfumeIcon, TeeIcon, TelegramIcon } from "./icons";
import { LogoMark } from "./logo";
import { useApp } from "@/lib/data/store";
import type { NicheId } from "@/lib/data/types";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------ 52 kirish */

export function LoginWelcome() {
  const router = useRouter();
  const { patchAuth } = useApp();
  const [phone, setPhone] = useState("");
  const [bad, setBad] = useState(false);
  function next() {
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 0 && digits.length !== 9) return setBad(true);
    patchAuth({ phone: phone || "90 123 45 67", codeSent: true });
    router.push("/m/p/52/2");
  }
  return (
    <Scr>
      <div className="phone-top flex min-h-0 flex-1 flex-col px-[20px]">
        <div className="mt-[20px] flex shrink-0 items-center justify-center gap-[11px] text-[23px] font-semibold tracking-[-0.04em]"><LogoMark size={44} />Sayt Studio</div>
        <h1 className="mt-[22px] shrink-0 text-center text-[32px] font-bold leading-[1.15] tracking-[-0.05em]">Biznesingiz uchun<br />sayt — telefoningizdan</h1>
        <p className="mt-[11px] shrink-0 text-center text-[16px] leading-[1.45] text-[#46506c]">Oson, tez va professional sayt yarating,<br />boshqaring va sotuv oling.</p>
        <img src="/design/shop-scene.png" alt="" className="mx-auto mt-[8px] min-h-0 w-[364px] flex-1 object-contain" />
        <label className={cn("mt-[10px] flex h-[54px] shrink-0 items-center rounded-[13px] border bg-white", bad ? "border-[#e0202c]" : "border-[#d5dff0]")}>
          <span className="flex h-full items-center gap-[12px] border-r border-[#dfe6f3] px-[20px] text-[17px] font-semibold">+998<ChevronDown className="size-[17px]" strokeWidth={2.2} /></span>
          <input value={phone} inputMode="tel" onChange={(event) => { setPhone(event.target.value); setBad(false); }} placeholder="90 123 45 67" aria-label="Telefon raqam" className="min-w-0 flex-1 bg-transparent px-[13px] text-[16.500px] outline-none placeholder:text-[#6b7693]" />
        </label>
        {bad ? <p className="mt-[4px] text-[12.500px] text-[#e0202c]">9 xonali raqam kiriting: 90 123 45 67</p> : null}
        <Btn onClick={next} after={ArrowRight} className="mt-[17px]">Davom etish</Btn>
        <Btn href="/m/p/52/2" look="line" icon={TelegramIcon} className="mb-[46px] mt-[17px] !text-[#0b1233] [&_svg]:text-[#1c84ee]" size={16}>Telegram orqali kirish</Btn>
      </div>
    </Scr>
  );
}

export function LoginCode() {
  const router = useRouter();
  const { toast } = useApp();
  const [code, setCode] = useState("48261");
  function press(key: string) {
    if (key === "x") return setCode(code.slice(0, -1));
    const next = (code + key).slice(0, 6);
    setCode(next);
    if (next.length === 6) router.push("/m/p/52/3");
  }
  return (
    <Scr>
      <div className="phone-top px-[19px]"><Round href="/m/p/52/1" label="Orqaga" className="mt-[4px]"><ArrowLeft className="size-[21px]" strokeWidth={2.2} /></Round></div>
      <div className="mt-[4px] flex shrink-0 items-center justify-center gap-[11px] text-[23px] font-semibold tracking-[-0.04em]"><LogoMark size={43} />Sayt Studio</div>
      <h1 className="mt-[36px] text-center text-[32.500px] font-bold tracking-[-0.045em]">Kodni kiriting</h1>
      <p className="mt-[9px] text-center text-[16.500px] text-[#46506c]">+998 91 *** 45 67 raqamiga yuborildi</p>
      <div className="mx-[19px] mt-[42px] flex justify-between" aria-label="SMS kod">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} className={cn("grid h-[63px] w-[51px] place-items-center rounded-[12px] border bg-white text-[25px] font-semibold", index === code.length ? "border-[1.800px] border-[#1769ff]" : "border-[#d5dff0]")}>
            {code[index] ?? (index === code.length ? <span className="h-[27px] w-[2px] animate-pulse bg-[#1769ff]" /> : "")}
          </span>
        ))}
      </div>
      <button type="button" onClick={() => toast("success", "Kod qayta yuborildi")} className="mx-auto mt-[52px] flex items-center gap-[10px] text-[17px] text-[#0a5cf0]"><RotateCw className="size-[19px]" strokeWidth={2.1} />Qayta yuborish (0:45)</button>
      <Keypad onKey={press} h={50} />
    </Scr>
  );
}

export function LoginName() {
  const router = useRouter();
  const { patchAccount } = useApp();
  const [name, setName] = useState("Ibrohim");
  const [tg, setTg] = useState(true);
  return (
    <Scr>
      <div className="phone-top px-[19px]"><Round href="/m/p/52/2" label="Orqaga" className="mt-[4px]"><ArrowLeft className="size-[21px]" strokeWidth={2.2} /></Round></div>
      <div className="mt-[4px] flex shrink-0 items-center justify-center gap-[11px] text-[23px] font-semibold tracking-[-0.04em]"><LogoMark size={43} />Sayt Studio</div>
      <div className="flex flex-1 flex-col px-[20px]">
        <h1 className="mt-[40px] text-center text-[32.500px] font-bold tracking-[-0.045em]">Ismingizni kiriting</h1>
        <p className="mt-[8px] text-center text-[16.500px] leading-[1.5] text-[#46506c]">Ilovada sizga qulay bo‘lishi uchun<br />ismingizni yozing.</p>
        <label className="mt-[26px] flex h-[61px] items-center gap-[19px] rounded-[13px] border-[1.600px] border-[#1769ff] bg-white px-[23px]">
          <User className="size-[25px]" strokeWidth={1.9} />
          <input value={name} onChange={(event) => setName(event.target.value)} aria-label="Ism" className="min-w-0 flex-1 bg-transparent text-[18.500px] font-medium outline-none" />
        </label>
        <div className={cn(card, "mt-[40px] flex h-[72px] items-center gap-[14px] px-[13px]")}>
          <span className="grid size-[46px] place-items-center rounded-full bg-[#e6f1ff] text-[#1c84ee]"><TelegramIcon className="size-[25px]" /></span>
          <span className="flex-1 text-[16px] font-semibold leading-[1.4]">Telegram’ga<br />bildirishnoma olish</span>
          <Toggle on={tg} onChange={setTg} label="Telegram bildirishnoma" w={56} />
        </div>
        <p className="mt-[15px] px-[4px] text-[15px] leading-[1.45] text-[#46506c]">Buyurtmalar, yangi xabarlar va muhim<br />yangiliklar haqida Telegram’da xabar beramiz.</p>
        <Btn onClick={() => { patchAccount({ name: name || "Ibrohim" }); router.push("/m/p/53/1"); }} after={Check} h={56} size={18.5} className="mb-[68px] mt-auto">Boshlash</Btn>
      </div>
    </Scr>
  );
}

/* ---------------------------------------------------------- 53 boshlash */

function Steps({ step }: { step: 1 | 2 | 3 }) {
  return <div className="mx-[30px] mt-[8px] flex shrink-0 items-center gap-[16px] text-[17px] font-semibold"><span className="whitespace-nowrap">{step} / 3</span><Bar value={[29, 61, 100][step - 1]} h={12} className="flex-1" /></div>;
}

export function BurgerIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round"><path d="M3.500 10.500C3.500 6 7.200 3.500 12 3.500s8.500 2.500 8.500 7zM2.500 13.500c1.600 0 1.600 1.500 3.200 1.500s1.600-1.500 3.200-1.500 1.600 1.500 3.200 1.500 1.600-1.500 3.200-1.500 1.600 1.500 3.200 1.500 1.400-1.500 3-1.500M3.500 17.500h17a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3zM9 7h.01M13 6.500h.01M15.500 8.500h.01" /></svg>;
}

const niches: { id: NicheId; label: string; icon: IconType }[] = [
  { id: "kiyim", label: "Kiyim", icon: TeeIcon },
  { id: "atir", label: "Atir", icon: PerfumeIcon },
  { id: "kafe", label: "Kafe /\nFast-food", icon: BurgerIcon },
  { id: "klinika", label: "Klinika", icon: SquarePlus },
  { id: "salon", label: "Salon", icon: Scissors },
  { id: "boshqa", label: "Boshqa", icon: LayoutGrid },
];

export function NichePhone() {
  const { patchOnboarding } = useApp();
  const [niche, setNiche] = useState<NicheId>("kiyim");
  return (
    <Scr>
      <BrandTop back="/m/p/52/3" center size={19} />
      <Steps step={1} />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[19px]">
        <Title size={29} className="mt-[22px] px-[12px]" sub={<span className="text-[16.500px] leading-[1.5]">Saytingizni sohangizga mos ravishda<br />tayyorlaymiz.</span>}>Qaysi sohada?</Title>
        <div className="mt-[14px] grid grid-cols-2 gap-[13px]">
          {niches.map(({ id, label, icon: Icon }) => {
            const on = niche === id;
            return (
              <button key={id} type="button" aria-pressed={on} onClick={() => setNiche(id)} className={cn("relative flex h-[125px] flex-col items-center justify-center gap-[10px] rounded-[14px] border text-[17.500px] font-semibold leading-[1.28]", on ? "border-[1.600px] border-[#2a6fff] bg-[#e7f0ff]" : "border-[#dde5f3] bg-white shadow-[0_3px_10px_rgba(40,80,170,0.07)]")}>
                <Icon className={cn("size-[46px]", on ? "text-[#0a5cf0]" : "text-[#1b2443]")} strokeWidth={1.5} />
                <span className="whitespace-pre-line">{label}</span>
                {on ? <OkDot size={26} tone="#0a63ff" className="absolute right-[11px] top-[11px]" /> : null}
              </button>
            );
          })}
        </div>
      </div>
      <Foot className="px-[19px] pb-[48px]"><Btn href="/m/p/53/2" onClick={() => patchOnboarding({ niche, step: 2 })} after={ArrowRight}>Davom etish</Btn></Foot>
    </Scr>
  );
}

export function BusinessPhone() {
  const { patchOnboarding, toast } = useApp();
  const [form, setForm] = useState({ name: "ModaUZ", about: "Zamonaviy ayollar va erkaklar kiyimlari.", phone: "+998 91 123 45 67" });
  const [logo, setLogo] = useState("");
  return (
    <Scr>
      <BrandTop back="/m/p/53/1" center size={19} />
      <Steps step={2} />
      <div className="scroll flex min-h-0 flex-1 flex-col gap-[11px] px-[25px]">
        <Title size={27} className="mt-[16px] px-[8px]" sub="Saytingiz uchun asosiy ma’lumotlarni kiriting.">Biznesingiz haqida</Title>
        <Link href="/m/p/77/1" className="-mx-[6px] flex h-[85px] shrink-0 items-center gap-[14px] rounded-[14px] bg-[linear-gradient(120deg,#e2edff,#eef4ff)] px-[14px]">
          <span className="grid size-[48px] place-items-center rounded-full bg-[#cfe1ff] text-[#0a5cf0]"><Mic className="size-[28px]" strokeWidth={2} /></span>
          <span className="flex-1"><b className="block text-[16.500px] font-semibold text-[#0a52e0]">Gapirib to‘ldirish — tezroq</b><span className="mt-[4px] block text-[13px] leading-[1.4] text-[#36415f]">Ma’lumotlarni ovoz orqali ayting,<br />biz avtomatik to‘ldiramiz.</span></span>
          <ArrowRight className="size-[22px] text-[#0a5cf0]" strokeWidth={2.1} />
        </Link>
        <In label="Biznes nomi" icon={Store} value={form.name} onChange={(name) => setForm({ ...form, name })} h={45} size={16} />
        <In label="Nima sotasiz (1 gap)" icon={Tag} value={form.about} onChange={(about) => setForm({ ...form, about })} h={45} size={14.5} />
        <In label="Telefon" icon={Phone} value={form.phone} mode="tel" onChange={(phone) => setForm({ ...form, phone })} h={45} size={16} />
        <div>
          <span className="mb-[7px] block text-[13.500px] font-semibold">Logo <span className="font-normal text-[#46506c]">(ixtiyoriy)</span></span>
          <div className="flex gap-[13px]">
            <label className="flex h-[104px] flex-1 cursor-pointer flex-col items-center justify-center rounded-[13px] border border-dashed border-[#7aa7ff] bg-[#f5f9ff]">
              <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; if (file.size > 5e6) return toast("error", "Rasm 5 MB dan katta"); setLogo(URL.createObjectURL(file)); }} />
              <Camera className="size-[33px] text-[#0a5cf0]" strokeWidth={1.8} />
              <span className="mt-[4px] text-[16px] font-semibold">Logo yuklash</span><span className="text-[12.500px] text-[#46506c]">PNG, JPG (maks. 5 MB)</span>
            </label>
            <span className="grid h-[104px] w-[125px] place-items-center rounded-[13px] border border-[#e0e9f9] bg-[#edf3fe] text-[#a9c4f5]">{logo ? <img src={logo} alt="Logo" className="max-h-[88px] max-w-[108px] object-contain" /> : <Store className="size-[68px]" strokeWidth={1.3} fill="#d3e2fc" />}</span>
          </div>
        </div>
      </div>
      <Foot className="px-[19px] pb-[48px]"><Btn href="/m/p/53/3" onClick={() => patchOnboarding({ ...form, step: 3 })} after={ArrowRight}>Davom etish</Btn></Foot>
    </Scr>
  );
}

const accents = ["#0a63ff", "#22a9b8", "#7a5cf0", "#e98bbd", "#21365f"];

export function TemplatePhone() {
  const { addSite, patchStyle, onboarding } = useApp();
  const [color, setColor] = useState(accents[0]);
  const [at, setAt] = useState(0);
  return (
    <Scr>
      <BrandTop back="/m/p/53/2" center size={19} />
      <Steps step={3} />
      <div className="flex min-h-0 flex-1 flex-col">
        <Title size={27} className="mt-[14px] px-[31px]" sub="Saytingizning dizayn uslubini va asosiy rangini belgilang.">Uslubni tanlang</Title>
        <div className="relative mt-[8px] h-[330px] shrink-0">
          <div className="absolute -left-[112px] top-[26px] h-[272px] w-[196px] overflow-hidden rounded-[14px] border border-[#dfe6f3] bg-white shadow-[0_6px_18px_rgba(30,60,130,0.12)]">
            <div className="flex h-[40px] items-center justify-end gap-[10px] px-[12px]"><Search className="size-[14px]" /><Menu className="size-[17px]" /></div>
            <img src={ph("peek")} alt="" className="h-[164px] w-full object-cover object-[center_20%]" />
            <div className="flex justify-end p-[10px]"><img src="/design/st/v-coat.jpg" alt="" className="h-[48px] w-[56px] rounded-[7px] object-cover" /></div>
          </div>
          <div className="absolute -right-[112px] top-[26px] h-[272px] w-[188px] overflow-hidden rounded-[14px] border border-[#dfe6f3] bg-[#2a1409] text-white shadow-[0_6px_18px_rgba(30,60,130,0.12)]">
            <div className="flex h-[38px] items-center gap-[6px] bg-white px-[9px] text-[12.500px] font-bold text-[#8a4a00]"><span className="grid size-[16px] place-items-center rounded-full bg-[#ffb400] text-[8px] text-white">☺</span>FoodUz</div>
            <img src={ph("burger")} alt="" className="h-[126px] w-[78px] object-cover object-[left_30%]" />
            <p className="mt-[2px] px-[13px] text-[15px] font-bold leading-[1.2]">Mazali<br />fast-food</p>
            <span className="ml-[12px] mt-[9px] block w-[110px] rounded-full bg-[#ffc21a] px-[14px] py-[5px] text-[9.500px] font-semibold leading-[1.2] text-[#5b3a00]">Buyurtma<br />berish</span>
          </div>
          <div className="absolute left-1/2 top-0 h-[326px] w-[194px] -translate-x-1/2 overflow-hidden rounded-[17px] border-2 bg-white p-[4px] shadow-[0_10px_26px_rgba(30,70,170,0.2)]" style={{ borderColor: color }}>
            <div className="flex h-[38px] items-center gap-[5px] px-[9px] text-[14px] font-semibold"><svg viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.500 8h15l1 12a1.800 1.800 0 0 1-1.800 2H5.300a1.800 1.800 0 0 1-1.800-2zM8 11V6a4 4 0 0 1 8 0v5" /></svg>ModaUZ<Search className="ml-auto size-[15px]" strokeWidth={2.2} /><Menu className="ml-[5px] size-[16px]" strokeWidth={2.2} /></div>
            <div className="relative h-[212px] overflow-hidden rounded-[9px] bg-[#23435f] text-white">
              <img src="/design/model-hero.jpg" alt="" className="h-[166px] w-full object-cover object-[34%_0]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgba(15,40,65,0.82)_66%)]" />
              <div className="absolute inset-x-0 bottom-0 p-[15px]"><p className="text-[19px] font-bold leading-[1.15]">Zamonaviy<br />kiyimlar</p><p className="mt-[6px] whitespace-nowrap text-[10.500px] tracking-[-0.03em]">Yangi kolleksiya endi do‘konda</p><span className="mx-auto mt-[9px] flex h-[27px] w-[122px] items-center justify-center gap-[6px] rounded-full bg-white text-[10.500px] font-semibold text-[#0b1233]">Katalogni ko‘rish →</span></div>
            </div>
            <div className="mt-[7px] grid grid-cols-3 gap-[4px] text-center text-[9px] font-semibold">{[["Ayollar", User], ["Erkaklar", TeeIcon], ["Aksessuarlar", DressIcon]].map(([label, Icon]) => { const Glyph = Icon as IconType; return <span key={String(label)} className="rounded-[7px] bg-[#f5f8fe] py-[6px]"><Glyph className="mx-auto mb-[5px] size-[17px]" strokeWidth={1.8} />{String(label)}</span>; })}</div>
          </div>
        </div>
        <div className="mt-[14px] flex shrink-0 justify-center gap-[8px]">{[0, 1, 2, 3].map((dot) => <button key={dot} type="button" aria-label={`Uslub ${dot + 1}`} onClick={() => setAt(dot)} className={cn("size-[11px] rounded-full", dot === at ? "bg-[#0a5cf0]" : "bg-[#cdd5e5]")} />)}</div>
        <p className="mt-[13px] px-[31px] text-[15.500px] font-semibold">Asosiy rang</p>
        <div className="mt-[11px] flex shrink-0 justify-center gap-[18px]">
          {accents.map((value) => <button key={value} type="button" aria-label={`Rang ${value}`} aria-pressed={color === value} onClick={() => setColor(value)} className="grid size-[43px] place-items-center rounded-full text-white" style={{ background: value, boxShadow: color === value ? `0 0 0 3px #fff, 0 0 0 5px ${value}` : "0 3px 8px rgba(30,60,130,.15)" }}>{color === value ? <Check className="size-[22px]" strokeWidth={2.5} /> : null}</button>)}
        </div>
      </div>
      <Foot className="px-[17px] pb-[48px]"><Btn href="/m/p/69/2" after={Sparkles} onClick={() => { patchStyle({ primary: color }); addSite(onboarding.niche ?? "kiyim", onboarding.name || "ModaUZ"); }}>Saytni yaratish</Btn></Foot>
    </Scr>
  );
}

/* --------------------------------------------------------- 54 bosh ekran */

function OrderTeaser({ id, name, price, time, image, className }: { id: string; name: string; price: number; time: string; image: string; className?: string }) {
  const { orders, setOrderStatus, toast } = useApp();
  const order = orders.find((item) => item.number === id);
  const [taken, setTaken] = useState(false);
  return (
    <div className={cn(card, "flex h-[78px] shrink-0 gap-[14px] p-[9px] pl-[12px]", className)}>
      <Thumb src={image} w={65} h={60} />
      <div className="min-w-0 flex-1 text-[14px] leading-[1.45]"><b className="block text-[15px] font-semibold">#{id}</b><span className="block truncate text-[#36415f]">{name}</span><b className="text-[15.500px]">{som(price)}</b></div>
      <div className="flex flex-col items-end justify-between"><span className="whitespace-nowrap text-[12.500px] text-[#46506c]">{time}</span><button type="button" disabled={taken} onClick={() => { if (order) setOrderStatus(order.id, "jarayonda"); setTaken(true); toast("success", `#${id} qabul qilindi`); }} className={cn("h-[30px] rounded-[9px] px-[14px] text-[13px] font-medium", taken ? "bg-[#dcf8e3] text-[#0c7a34]" : "bg-primary text-white")}>{taken ? "Qabul qilindi" : "Qabul qilish"}</button></div>
    </div>
  );
}

export function HomeTop({ dim }: { dim?: boolean }) {
  const { account, toast } = useApp();
  const name = account.name.split(" ")[0] || "Aziza";
  const stats: [string, string, IconType][] = [["Bugungi\nbuyurtmalar", "5", ShoppingCart], ["Daromad bugun", "2 450 000 so‘m", Coins], ["Tashriflar", "132", ChartNoAxesColumn], ["Yangi mijozlar", "4", Users]];
  function share() {
    const url = "https://moda-uz.saytstudio.uz";
    if (navigator.share) navigator.share({ title: "ModaUZ", url }).catch(() => undefined);
    else navigator.clipboard.writeText(url).then(() => toast("success", "Havola nusxalandi"), () => toast("info", url));
  }
  return (
    <Scr dim={dim} className="bg-[#f8faff]">
      <div className="phone-top flex h-[54px] shrink-0 items-center px-[20px] pt-[2px]"><LogoMark size={34} /><span className="ml-[10px] text-[19px] font-semibold tracking-[-0.04em]">Sayt Studio</span><Round href="/m/p/54/3" label="Bildirishnomalar" className="relative ml-auto"><Bell className="size-[22px]" strokeWidth={2} /><span className="absolute right-[5px] top-[4px] size-[9px] rounded-full bg-[#0a63ff]" /></Round></div>
      <div className="scroll flex min-h-0 flex-1 flex-col px-[15px]">
        <h1 className="mt-[8px] shrink-0 px-[4px] text-[26px] font-bold tracking-[-0.05em]">Xayrli kun, {name} 👋</h1>
        <p className="mt-[2px] shrink-0 px-[4px] text-[15.500px] text-[#46506c]">Biznesingiz ajoyib rivojlanmoqda!</p>
        <div className={cn(card, "mt-[10px] shrink-0 p-[11px] pb-[10px]")}>
          <div className="flex gap-[12px]">
            <div className="relative h-[78px] w-[142px] shrink-0 overflow-hidden rounded-[10px]"><img src="/design/hero-clean.jpg" alt="" className="h-full w-full object-cover object-[88%_0]" /><b className="absolute bottom-[11px] left-[9px] text-[14.500px] text-white">ModaUZ</b></div>
            <div className="min-w-0 pt-[3px]"><Link href="/s/moda-uz" className="flex items-center gap-[8px] whitespace-nowrap text-[14.500px] font-semibold">moda-uz.saytstudio.uz<ExternalLink className="size-[16px] shrink-0 text-[#0a5cf0]" strokeWidth={2.1} /></Link><span className="mt-[9px] inline-flex h-[28px] items-center gap-[8px] rounded-[9px] bg-[#dcf8e3] px-[10px] text-[14px] font-medium text-[#0c7a34]"><span className="size-[10px] rounded-full bg-[#12a53b]" />Ishlayapti</span></div>
          </div>
          <div className="mt-[10px] flex gap-[10px]"><Btn href="/s/moda-uz" after={ExternalLink} h={36} size={15} iconSize={17}>Ochish</Btn><Btn onClick={share} look="pale" icon={Share2} h={36} size={15} iconSize={17} className="!border-[#b9d0fb]">Ulashish</Btn></div>
        </div>
        <div className="mt-[12px] grid shrink-0 grid-cols-2 gap-[9px]">
          {stats.map(([label, value, Icon], index) => <div key={label} className={cn(card, "flex gap-[15px] px-[14px] py-[10px]", index < 2 ? "h-[86px]" : "h-[68px]")}><Icon className="mt-[4px] size-[28px] shrink-0 text-[#0a5cf0]" strokeWidth={2} /><div className="min-w-0"><span className="block whitespace-pre-line text-[13.500px] leading-[1.25] text-[#1d2745]">{label}</span><b className="block text-[20px] leading-[1.15] tracking-[-0.045em]">{value}</b></div></div>)}
        </div>
        <div className="mt-[14px] flex shrink-0 items-center justify-between px-[4px]"><h2 className="text-[19px] font-bold tracking-[-0.045em]">Yangi buyurtmalar</h2><Link href="/m/p/61/1" className="flex items-center gap-[5px] text-[13.500px] text-[#0a5cf0]">Barchasini ko‘rish<ArrowRight className="size-[15px]" /></Link></div>
        <OrderTeaser id="10456" name="Qora kechki ko‘ylak (M)" price={780000} time="5 daqiqa oldin" image={ph("h-dress")} className="mt-[10px]" />
        <OrderTeaser id="10455" name="Hoodie Classic (L)" price={520000} time="12 daqiqa oldin" image={ph("h-hood")} className="mb-[12px] mt-[7px]" />
      </div>
      <Tabs active="home" box />
    </Scr>
  );
}

export function HomeScroll() {
  const items: { label: string; text?: string; icon: IconType; href: string; tag?: React.ReactNode }[] = [
    { label: "Logo", icon: ImageIcon, href: "/m/p/72/1", tag: <span className="inline-flex h-[27px] items-center gap-[6px] rounded-[9px] bg-[#dcf8e3] px-[11px] text-[13.500px] font-medium text-[#0c7a34]"><Check className="size-[14px]" strokeWidth={2.6} />Bajarildi</span> },
    { label: "Mahsulotlar", icon: Box, href: "/m/p/59/1", tag: <span className="inline-flex h-[27px] items-center rounded-[9px] bg-[#e3eeff] px-[12px] text-[14px] font-medium text-[#0a52d6]">8 / 10</span> },
    { label: "Domen ulash", text: "o‘z domeningizni ulang (masalan, moda.uz)", icon: Globe, href: "/m/p/64/3" },
    { label: "Telegram ulash", text: "Buyurtmalarni Telegram’da qabul qiling", icon: TelegramIcon, href: "/m/p/66/3" },
  ];
  const quick: [string, IconType, string][] = [["Mahsulot\nqo‘shish", PlusCircle, "/m/p/60/1"], ["Aksiya", Percent, "/m/p/81/1"], ["Rang", Palette, "/m/p/58/1"], ["Yordam", CircleQuestionMark, "/m/p/65/1"]];
  return (
    <Scr className="bg-[#f8faff]">
      <div className="phone-top flex h-[54px] shrink-0 items-center px-[20px] pt-[2px]"><LogoMark size={34} /><span className="ml-[10px] text-[19px] font-semibold tracking-[-0.04em]">Sayt Studio</span><Round href="/m/p/54/3" label="Bildirishnomalar" className="relative ml-auto"><Bell className="size-[22px]" strokeWidth={2} /><span className="absolute right-[5px] top-[4px] size-[9px] rounded-full bg-[#0a63ff]" /></Round></div>
      <div className="scroll flex min-h-0 flex-1 flex-col px-[15px]">
        <OrderTeaser id="10455" name="Hoodie Classic (L)" price={520000} time="12 daqiqa oldin" image={ph("h-hood")} className="mt-[3px] !h-[88px] items-center" />
        <div className={cn(card, "mt-[18px] shrink-0 px-[15px] pb-[4px] pt-[14px]")}>
          <div className="flex items-start justify-between pb-[10px]"><div><h2 className="text-[21px] font-bold tracking-[-0.045em]">Saytni to‘liq qiling</h2><p className="mt-[5px] text-[14.500px] leading-[1.35] text-[#46506c]">Saytingizni yanada ishonchli va<br />samarali qiling.</p></div>
            <svg viewBox="0 0 84 84" className="-mt-[2px] size-[84px]" role="img" aria-label="70 foiz tayyor"><circle cx="42" cy="42" r="35.500" fill="none" stroke="#dfe6f3" strokeWidth="10" /><circle cx="42" cy="42" r="35.500" fill="none" stroke="#12a594" strokeWidth="10" strokeDasharray="156 224" transform="rotate(-90 42 42)" /><text x="42" y="49" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0b1233">70%</text></svg>
          </div>
          {items.map(({ label, text, icon: Icon, href, tag }) => <Link key={label} href={href} className="flex items-center gap-[16px] border-t border-[#e6ecf7]" style={{ minHeight: text ? 59 : 47 }}><Icon className={cn("size-[25px] shrink-0", label === "Telegram ulash" ? "text-[#1c84ee]" : "text-[#0b1233]")} strokeWidth={1.9} /><span className="min-w-0 flex-1 whitespace-nowrap text-[15.500px] font-semibold">{label}{text ? <span className="block text-[12.500px] font-normal text-[#46506c]">{text}</span> : null}</span>{tag}<Arrow /></Link>)}
        </div>
        <h2 className="mt-[17px] text-[19px] font-bold tracking-[-0.045em]">Tezkor amallar</h2>
        <div className="mt-[10px] grid shrink-0 grid-cols-4 gap-[9px]">{quick.map(([label, Icon, href]) => <Link key={label} href={href} className={cn(card, "flex h-[96px] flex-col items-center pt-[15px] text-center text-[13.500px] font-medium leading-[1.3]")}><Icon className="mb-[10px] size-[30px] shrink-0 text-[#0a5cf0]" strokeWidth={1.8} /><span className="whitespace-pre-line">{label}</span></Link>)}</div>
      </div>
      <Tabs active="home" box />
    </Scr>
  );
}

export function HomeNotes() {
  const [read, setRead] = useState<number[]>([]);
  const notes: { title: string; text: string; strong?: string; more?: string; time: string; icon: IconType; tone: "blue" | "red" | "green"; unread?: boolean; href: string }[] = [
    { title: "Yangi buyurtma #10456", text: "Qora kechki ko‘ylak (M)", strong: "780 000 so‘m", time: "5 daqiqa oldin", icon: ShoppingCart, tone: "blue", unread: true, href: "/m/p/61/2" },
    { title: "Mahsulot tugadi", text: "Hoodie Classic (L)", more: "Omborda qolmadi. Zaxirani to‘ldiring.", time: "15 daqiqa oldin", icon: Box, tone: "red", unread: true, href: "/m/p/59/1" },
    { title: "Saytingiz 7 kunda 920 marta ko‘rildi", text: "O‘tgan haftaga nisbatan +24%", time: "1 soat oldin", icon: ChartNoAxesColumn, tone: "green", href: "/m/p/63/1" },
  ];
  return (
    <div className="relative h-full">
      <HomeTop dim />
      <Veil />
      <section className="phone absolute inset-x-0 bottom-0 z-40 flex flex-col rounded-t-[26px] bg-[#fbfcff]" style={{ top: 262 }}>
        <span className="mx-auto mt-[13px] h-[5px] w-[44px] rounded-full bg-[#a3acc2]" aria-hidden />
        <div className="mt-[13px] flex items-center justify-between px-[18px]"><h2 className="text-[24px] font-bold tracking-[-0.045em]">Bildirishnomalar</h2><Round href="/m" label="Yopish"><X className="size-[20px]" strokeWidth={2.3} /></Round></div>
        <div className="scroll mt-[14px] flex min-h-0 flex-1 flex-col gap-[10px] px-[10px]">
          {notes.map(({ title, text, strong, more, time, icon: Icon, tone, unread, href }, index) => (
            <Link key={title} href={href} className={cn(card, "relative flex min-h-[86px] shrink-0 gap-[17px] px-[14px] py-[11px]")}>
              <Tile icon={Icon} tone={tone} size={48} className="mt-[4px] !rounded-full" />
              <span className="min-w-0 flex-1 text-[13.500px] leading-[1.55] text-[#36415f]"><b className="block max-w-[190px] whitespace-nowrap text-[15.500px] font-semibold leading-[1.35] text-[#0b1233]" style={index === 2 ? { whiteSpace: "normal" } : undefined}>{title}</b>{text}{strong ? <b className="block text-[16px] font-semibold text-[#0b1233]">{strong}</b> : null}{more ? <span className="block">{more}</span> : null}</span>
              <span className="absolute right-[14px] text-[11.500px] text-[#46506c]" style={index === 0 ? { bottom: 14 } : { top: 36 }}>{time}</span>
              {unread && !read.includes(index) ? <span className="absolute right-[14px] top-[15px] size-[9px] rounded-full bg-[#0a63ff]" /> : null}
            </Link>
          ))}
          <button type="button" onClick={() => setRead([0, 1, 2])} className={cn(card, "mt-[14px] flex h-[47px] shrink-0 items-center justify-center gap-[14px] !rounded-[14px] text-[15.500px] font-medium text-[#0a3cae]")}><Bell className="size-[22px]" strokeWidth={2} />Barcha bildirishnomalarni ko‘rish<ArrowRight className="size-[21px]" /></button>
        </div>
        <Tabs active="home" box />
        <span className="fake-bar absolute bottom-[9px] left-1/2 h-[5px] w-[144px] -translate-x-1/2 rounded-full bg-black" />
      </section>
    </div>
  );
}

/* ------------------------------------------------------- 55 sayt muharriri */

export function EditorPhone() {
  const { toast } = useApp();
  const [hidden, setHidden] = useState(false);
  const [first, setFirst] = useState(false);
  const goods: [string, string, string][] = [["Kechki ko‘ylak", "780 000", ph("h-kdress")], ["Hoodie Classic", "520 000", ph("p-hood")], ["Palto Elegant", "1 250 000", ph("h-palto")]];
  const acts: [string, IconType, () => void][] = [["Yuqoriga", ArrowUp, () => setFirst(true)], ["Pastga", ArrowDown, () => setFirst(false)], [hidden ? "Ko‘rsatish" : "Yashirish", EyeOff, () => { setHidden(!hidden); toast("info", hidden ? "Bo‘lim yana ko‘rinadi" : "Bo‘lim yashirildi"); }]];
  return (
    <Scr className="bg-[#f6f9ff]">
      <ShopTop back="/m" publish />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[7px] pb-[20px] pt-[12px]">
        <div className={cn("px-[11px]", first && "order-2 mt-[14px]")}><div className="rounded-[12px] bg-white shadow-[0_3px_12px_rgba(40,80,170,0.09)]"><ShopHead h={50} /><ShopHero className="rounded-[10px]" /></div><Dots className="mt-[17px]" /></div>
        <div className={cn("relative mt-[26px] shrink-0 rounded-[14px] border-2 border-[#1769ff] bg-white px-[11px] pb-[12px] pt-[21px]", hidden && "opacity-45")}>
          <span className="absolute -top-[15px] left-[8px] flex h-[28px] items-center gap-[6px] rounded-[8px] bg-[#0a63ff] px-[11px] text-[13px] font-medium text-white"><Package className="size-[15px]" />Mahsulotlar</span>
          <div className="flex items-center justify-between"><b className="text-[17px] tracking-[-0.04em]">Ommabop mahsulotlar</b><span className="text-[12.500px] text-[#0a5cf0]">Barchasini ko‘rish →</span></div>
          <div className="mt-[11px] grid grid-cols-3 gap-[10px]">{goods.map(([name, price, image]) => <div key={name} className={cn(card, "overflow-hidden !rounded-[10px]")}><img src={image} alt="" className="h-[81px] w-full object-cover" /><div className="whitespace-nowrap px-[4px] pb-[9px] pt-[8px] text-[13px] leading-[1.55]">{name}<b className="block text-[13px] font-semibold">{price} so‘m</b></div></div>)}</div>
        </div>
        <div className={cn(card, "relative z-10 mx-auto -mt-[8px] flex h-[70px] w-[340px] shrink-0 items-center rounded-[16px] text-[13px] font-medium")}>
          <Link href="/m/p/56/1" className="flex flex-1 flex-col items-center gap-[6px]"><Pencil className="size-[21px]" />Tahrirlash</Link>
          {acts.map(([label, Icon, run]) => <button key={label} type="button" onClick={run} className="flex flex-1 flex-col items-center gap-[6px] border-l border-[#e6ecf7]"><Icon className="size-[21px]" />{label}</button>)}
        </div>
      </div>
      <Tabs active="site" box />
    </Scr>
  );
}

const parts: [string, IconType][] = [["Sarlavha", Type], ["Bosh qism", House], ["Toifalar", LayoutGrid], ["Mahsulotlar", Box], ["Afzalliklar", Zap], ["Biz haqimizda", Info], ["Aloqa", Phone], ["Pastki qism", PanelBottom]];

function PartsScreen({ drag }: { drag?: boolean }) {
  const { toast } = useApp();
  const [off, setOff] = useState<string[]>([]);
  const [tip, setTip] = useState(true);
  const [order, setOrder] = useState(drag ? [0, 1, 3, 2, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6, 7]);
  const [held, setHeld] = useState<number | null>(drag ? 3 : null);
  function drop(target: number) {
    if (held === null || held === target) return;
    const rest = order.filter((id) => id !== held);
    const at = rest.indexOf(target);
    setOrder([...rest.slice(0, at), held, ...rest.slice(at)]);
    toast("success", "Tartib saqlandi");
  }
  return (
    <Scr className={drag ? "" : "bg-[#f6f9ff]"}>
      <ShopTop back="/m/p/55/1" publish />
      {drag ? null : <Veil />}
      <section className={cn("relative z-40 flex min-h-0 flex-1 flex-col rounded-t-[26px] px-[19px]", drag ? "mt-[2px]" : "mt-[8px] bg-[#fbfcff]")}>
        <span className="mx-auto mt-[10px] h-[5px] w-[46px] shrink-0 rounded-full bg-[#a3acc2]" />
        <div className="mt-[14px] flex shrink-0 items-start justify-between"><Title size={24} sub="Saytingizdagi bo‘limlarni boshqaring.">Bo‘limlar</Title><Round href="/m/p/55/1" label="Yopish"><X className="size-[21px]" strokeWidth={2.3} /></Round></div>
        {drag && tip ? <div className="mt-[10px] flex shrink-0 items-center gap-[14px] rounded-[12px] bg-[#e4eeff] px-[14px] py-[9px]"><span className="grid size-[38px] place-items-center rounded-full bg-[#cfe0ff] text-[#0a5cf0]"><Move className="size-[22px]" /></span><p className="flex-1 whitespace-nowrap text-[12px] leading-[1.45] text-[#36415f]"><b className="block text-[14.500px] font-semibold text-[#0b1233]">Ushlab turib suring</b>Bo‘lim tartibini o‘zgartirish uchun elementni<br />ushlab, yuqoriga yoki pastga suring.</p><button type="button" aria-label="Yopish" onClick={() => setTip(false)}><X className="size-[20px]" /></button></div> : null}
        <div className={cn("scroll flex min-h-0 flex-1 flex-col", drag ? "mt-[8px]" : "mt-[12px]")}>
          {order.map((id) => {
            const [label, Icon] = parts[id];
            const lift = drag && held === id;
            return (
              <div key={id} onPointerUp={() => drag && drop(id)} className={cn("relative flex shrink-0 items-center", lift ? "z-10 -mx-[2px] my-[3px] h-[50px] rounded-[12px] bg-white px-[12px] shadow-[0_8px_22px_rgba(25,55,130,0.24)]" : cn("border-b border-[#e9eef8] px-[2px] last:border-0", drag ? "h-[43.5px]" : "h-[51px]"))}>
                <span className="grid size-[38px] place-items-center rounded-[10px] bg-[#f0f5fe]"><Icon className="size-[20px]" strokeWidth={1.9} /></span>
                <span className="ml-[21px] flex-1 text-[16.500px] font-semibold">{label}</span>
                <button type="button" aria-label={`${label}: surish`} aria-pressed={held === id} onPointerDown={() => drag && setHeld(id)} className="mr-[38px] cursor-grab touch-none text-[#25304f]"><Grip className="size-[19px]" strokeWidth={2} /></button>
                <Toggle on={!off.includes(label)} onChange={() => setOff(off.includes(label) ? off.filter((item) => item !== label) : [...off, label])} label={label} w={41} />
                {lift ? <span className="absolute -bottom-[14px] left-0 right-0 h-[2px] bg-[#0a63ff]"><span className="absolute -left-[3px] -top-[3.500px] size-[9px] rounded-full bg-[#0a63ff]" /></span> : null}
              </div>
            );
          }).flatMap((row, index) => (drag && order[index] === held ? [row, <span key="gap" className="h-[18px] shrink-0" />] : [row]))}
        </div>
        <Btn href="/m/p/57/1" icon={Plus} h={48} size={17} className="mb-[14px] mt-[8px]">Bo‘lim qo‘shish</Btn>
      </section>
      <div className="relative z-40"><Tabs active="site" box /></div>
    </Scr>
  );
}

export const SectionsSheet = () => <PartsScreen />;
export const DragHint = () => <PartsScreen drag />;

/* ----------------------------------------------------------- 56 bosh qism */

function useHero() {
  const { sections, patchSection } = useApp();
  const hero = sections.find((section) => section.type === "hero");
  return { hero, patch: (data: Record<string, string>) => hero && patchSection(hero.id, data) };
}

function HeroEditor({ tab }: { tab: "kontent" | "dizayn" }) {
  const router = useRouter();
  const { style, patchStyle, toast } = useApp();
  const { patch } = useHero();
  const [form, setForm] = useState({ title: "Zamonaviy ayollar kiyimlari", text: "Yangi kolleksiya endi do‘konda", button: "Katalogni ko‘rish" });
  const [layout, setLayout] = useState(0);
  const [height, setHeight] = useState("mid");
  const change = (key: keyof typeof form, value: string) => { setForm({ ...form, [key]: value }); patch({ [key]: value }); };
  const dark = style.heroOverlay > 0;
  return (
    <Scr className="bg-[#f6f9ff]">
      <ShopTop back="/m/p/55/1" publish />
      <div className="mx-[19px] mt-[4px] shadow-[0_3px_12px_rgba(40,80,170,0.09)]"><ShopHead h={46} /><ShopHero h={200} title={form.title} text={form.text} button={form.button} /></div>
      <Sheet top={340} size={22} pad={20} title="Bosh qism" close="/m/p/55/1">
        <Seg className="mt-[8px]" h={36} value={tab} onChange={(id) => router.push(id === "kontent" ? "/m/p/56/1" : "/m/p/56/2")} items={[{ id: "kontent", label: "Kontent" }, { id: "dizayn", label: "Dizayn" }]} />
        {tab === "kontent" ? (
          <div className="scroll mt-[16px] flex min-h-0 flex-col gap-[12px] pb-[40px]">
            <In label="Sarlavha" h={39} value={form.title} onChange={(value) => change("title", value)} />
            <In label="Matn" h={39} value={form.text} onChange={(value) => change("text", value)} />
            <In label="Tugma matni" h={39} value={form.button} onChange={(value) => change("button", value)} />
            <div><span className="mb-[4px] block text-[13.500px] font-semibold">Rasm</span><div className="flex items-center gap-[10px]"><Thumb src="/design/hero-clean.jpg" w={106} h={70} r={10} className="object-[88%_0]" /><Btn href="/m/p/56/3" look="pale" icon={ImageIcon} h={44} size={14} iconSize={18} className="!gap-[8px] [&_svg]:text-[#0a5cf0]">Almashtirish</Btn><Btn look="pale" icon={Crop} h={44} size={14} iconSize={18} className="!w-[98px] shrink-0 !gap-[8px] [&_svg]:text-[#0a5cf0]" onClick={() => toast("info", "Rasmni kesish tez orada qo‘shiladi")}>Kesish</Btn></div></div>
          </div>
        ) : (
          <div className="scroll mt-[16px] flex min-h-0 flex-col pb-[40px]">
            <b className="text-[15px] font-semibold">Joylashuv (layout)</b>
            <div className="mt-[8px] grid grid-cols-2 gap-[10px]">
              {[0, 1, 2, 3].map((index) => (
                <button key={index} type="button" aria-label={`Joylashuv ${index + 1}`} aria-pressed={layout === index} onClick={() => setLayout(index)} className={cn("relative h-[74px] overflow-hidden rounded-[11px] border bg-[#f2f6fe]", layout === index ? "border-[1.800px] border-[#1769ff]" : "border-[#dfe7f5]")}>
                  <svg viewBox="0 0 170 74" className="size-full" aria-hidden>
                    {index === 2 ? <><rect x="12" y="13" width="66" height="48" rx="4" fill="#dbe7fd" /><path d="m14 60 22-24 14 14 12-10 14 20z" fill="#a9c5f8" /><path d="M90 20h60M90 33h66M90 46h40" stroke="#93a3cb" strokeWidth="5" strokeLinecap="round" /></> : index === 0 ? <><rect x="14" y="14" width="146" height="50" rx="4" fill="#dbe7fd" /><path d="M78 64 108 36l16 14 14-12 24 26z" fill="#a9c5f8" /><path d="M20 24h54M20 36h62M20 48h42" stroke="#7f93c4" strokeWidth="5" strokeLinecap="round" /></> : <><rect x="24" y={index === 1 ? 42 : 12} width="122" height={index === 1 ? 24 : 54} rx="3" fill="#dbe7fd" /><path d={index === 1 ? "m24 66 40-22 20 14 20-12 42 20z" : "m24 66 34-28 26 18 20-22 42 32z"} fill="#a9c5f8" /><path d={index === 1 ? "M50 14h70M42 26h86" : "M46 22h78M52 33h66"} stroke="#8b9cc8" strokeWidth="5" strokeLinecap="round" /></>}
                  </svg>
                  {layout === index ? <OkDot size={23} tone="#0a63ff" className="absolute right-[5px] top-[5px]" /> : null}
                </button>
              ))}
            </div>
            <b className="mt-[13px] text-[15px] font-semibold">Balandlik</b>
            <Seg className="mt-[7px] !bg-white" h={39} value={height} onChange={(id) => { setHeight(id); patchStyle({ heroHeight: id as "small" | "mid" | "screen" }); }} items={[{ id: "small", label: "Kichik" }, { id: "mid", label: "O‘rta" }, { id: "screen", label: "To‘liq" }]} />
            <div className={cn(card, "mt-[12px] flex h-[48px] shrink-0 items-center gap-[14px] px-[16px]")}><MoonStar className="size-[23px]" strokeWidth={1.9} /><span className="flex-1 text-[15px] font-medium">Rasm ustida qoraytirish</span><Toggle on={dark} onChange={(next) => patchStyle({ heroOverlay: next ? 35 : 0 })} label="Qoraytirish" w={49} /></div>
          </div>
        )}
      </Sheet>
    </Scr>
  );
}

export const HeroSheet = () => <HeroEditor tab="kontent" />;
export const DesignSheet = () => <HeroEditor tab="dizayn" />;

export function ImageSheet() {
  const router = useRouter();
  const { toast } = useApp();
  const pick = (event: React.ChangeEvent<HTMLInputElement>) => { if (event.target.files?.[0]) { toast("success", "Rasm almashtirildi"); router.push("/m/p/56/1"); } };
  const rows: { label: string; text: string; icon: IconType; file?: boolean; camera?: boolean; href?: string; run?: () => void }[] = [
    { label: "Kamera", text: "Hozir suratga olish", icon: Camera, file: true, camera: true },
    { label: "Galereya", text: "Telefoningizdan rasm tanlash", icon: ImageIcon, file: true },
    { label: "Bepul rasmlar", text: "Mualliflik huquqi yo‘q rasmlar", icon: ImageDown, href: "/m/p/70/3" },
    { label: "Fonni olib tashlash (AI)", text: "Rasm fonini avtomatik o‘chirish", icon: WandSparkles, run: () => toast("info", "AI fon o‘chirish tez orada ulanadi") },
  ];
  return (
    <div className="relative h-full">
      <Scr dim className="bg-[#f6f9ff]"><ShopTop back="/m/p/56/1" publish /><div className="mx-[19px] mt-[4px]"><ShopHead h={46} /><ShopHero h={200} /></div></Scr>
      <Veil />
      <Sheet top={313} title={<span className="text-[22px]">Rasmni almashtirish</span>} close="/m/p/56/1" pad={14} className="phone [&_h2]:pl-[5px]">
        <div className="mt-[15px] flex flex-col gap-[8px]">
          {rows.map(({ label, text, icon, file, camera, href, run }) => {
            const inner = <><Tile icon={icon} size={40} className="!rounded-full" /><span className="flex-1 text-left text-[13.500px] leading-[1.35] text-[#36415f]"><b className="block text-[16px] font-semibold text-[#0b1233]">{label}</b>{text}</span><Arrow /></>;
            const look = cn(card, "flex h-[55px] w-full cursor-pointer items-center gap-[19px] px-[14px]");
            if (file) return <label key={label} className={look}><input type="file" accept="image/*" capture={camera ? "environment" : undefined} className="sr-only" onChange={pick} />{inner}</label>;
            return href ? <Link key={label} href={href} className={look}>{inner}</Link> : <button key={label} type="button" onClick={run} className={look}>{inner}</button>;
          })}
          <button type="button" onClick={() => { toast("success", "Rasm o‘chirildi"); router.push("/m/p/56/1"); }} className="mt-[6px] flex h-[56px] items-center gap-[19px] rounded-[13px] bg-[#ffe4e6] px-[14px] text-left"><span className="grid size-[40px] place-items-center text-[#e0202c]"><Trash2 className="size-[25px]" strokeWidth={1.9} /></span><span className="text-[13.500px] leading-[1.35] text-[#36415f]"><b className="block text-[16px] font-semibold text-[#e0202c]">O‘chirish</b>Joriy rasmni butunlay o‘chirish</span></button>
        </div>
        <Btn href="/m/p/56/1" look="line" h={49} className="mt-[19px]">Bekor qilish</Btn>
      </Sheet>
      <span className="fake-bar absolute bottom-[9px] left-1/2 z-50 h-[5px] w-[144px] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}

/* ------------------------------------------------------ 57 bo'lim qo'shish */

const kinds: [string, string, IconType, string][] = [
  ["Aksiya banneri", "Chegirma va yangiliklar uchun", Tag, "promo"],
  ["Galereya", "Rasm va ishlaringiz ko‘rgazmasi", ImageIcon, "gallery"],
  ["Savol-javob (FAQ)", "Mijozlar tez-tez so‘raydigan savollar", MessageCircleQuestionMark, "faq"],
  ["Aloqa va xarita", "Manzil, telefon va xarita bilan", MapPin, "contact"],
  ["Mijozlar fikri", "Mijozlaringiz sharhlari va baholari", Star, "testimonials"],
  ["Video", "Tanishtiruv yoki reklama video", CirclePlay, "promo"],
];

export function AddCategory() {
  const [text, setText] = useState("");
  const [pick, setPick] = useState(0);
  const shown = kinds.map((item, index) => ({ item, index })).filter(({ item }) => `${item[0]} ${item[1]}`.toLowerCase().includes(text.toLowerCase()));
  return (
    <Scr>
      <span className="mx-auto mt-[12px] h-[5px] w-[46px] shrink-0 rounded-full bg-[#a3acc2]" />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[18px]">
        <Title size={27} className="mt-[15px]" sub={<span className="text-[16px]">Saytingizga yangi bo‘lim qo‘shing.</span>} right={<Round href="/m/p/55/2" label="Yopish"><X className="size-[21px]" strokeWidth={2.3} /></Round>}>Bo‘lim qo‘shish</Title>
        <Find value={text} onChange={setText} placeholder="Bo‘lim nomi yoki maqsadini qidiring..." h={48} size={15} className="mt-[17px]" />
        <div className="mt-[23px] flex flex-col gap-[11px]">
          {shown.map(({ item: [label, sub, Icon], index }) => (
            <Link key={label} href={index === 0 ? "/m/p/57/2" : "/m/p/57/3"} onPointerEnter={() => setPick(index)} className={cn("flex h-[77px] shrink-0 items-center gap-[22px] rounded-[13px] px-[17px]", pick === index ? "bg-[linear-gradient(100deg,#d3e3ff,#e6f0ff)]" : card)}><Icon className="size-[42px] shrink-0 text-[#0a4fd8]" strokeWidth={1.6} /><span className="min-w-0 flex-1 whitespace-nowrap text-[13.500px] leading-[1.6] text-[#36415f]"><b className="block text-[16.500px] font-semibold text-[#0b1233]">{label}</b>{sub}</span><Arrow /></Link>
          ))}
          {shown.length ? null : <p className="py-[30px] text-center text-[15px] text-[#5d6a89]">Bunday bo‘lim topilmadi</p>}
        </div>
      </div>
    </Scr>
  );
}

export function AddVariant() {
  const [pick, setPick] = useState(0);
  const items: { title: string; text: string; button: string; image?: string; look: string; tag?: string }[] = [
    { title: "Mavsumiy\nchegirmalar!", text: "Barcha kiyimlarga -30%", button: "Batafsil", look: "bg-[#12273f] text-white", tag: "-30%" },
    { title: "Yangi\nkolleksiya", text: "Endi do‘konda!", button: "Ko‘rish", image: ph("b-rack"), look: "bg-[#fbd9db]" },
    { title: "Maxsus aksiya", text: "2 ta mahsulot olsangiz\n3-chisi bepul!", button: "Batafsil", image: ph("b-gift"), look: "bg-[#dcf5e0]" },
    { title: "Chegirma\nhaftaligi", text: "Sevimli mahsulotlar arzonroq!", button: "Ko‘rish", image: ph("b-bags"), look: "bg-[#262728] text-white" },
  ];
  return (
    <Scr>
      <span className="mx-auto mt-[12px] h-[5px] w-[46px] shrink-0 rounded-full bg-[#a3acc2]" />
      <div className="scroll flex min-h-0 flex-1 flex-col px-[18px]">
        <div className="relative mt-[12px] flex h-[42px] shrink-0 items-center justify-center"><Round href="/m/p/57/1" label="Orqaga" className="!absolute left-0"><ArrowLeft className="size-[21px]" strokeWidth={2.2} /></Round><h1 className="text-[27px] font-bold tracking-[-0.045em]">Aksiya banneri</h1><Round href="/m/p/55/2" label="Yopish" className="!absolute right-0"><X className="size-[21px]" strokeWidth={2.3} /></Round></div>
        <p className="mt-[7px] shrink-0 text-center text-[15.500px] text-[#46506c]">Aksiya uchun mos dizaynni tanlang.</p>
        <div className="mt-[14px] flex flex-col gap-[13px] px-[2px] pb-[16px]">
          {items.map(({ title, text, button, image, look, tag }, index) => (
            <Link key={title} href="/m/p/57/3" onPointerEnter={() => setPick(index)} className={cn("relative block shrink-0 overflow-hidden rounded-[12px]", look, index ? "h-[133px]" : "h-[150px]", pick === index && "outline outline-[3px] outline-offset-[3px] outline-[#1769ff]")}>
              {image ? <img src={image} alt="" className="absolute right-0 top-0 h-full object-cover" style={{ maskImage: "linear-gradient(90deg,transparent,black 14%)", WebkitMaskImage: "linear-gradient(90deg,transparent,black 14%)" }} /> : <img src={ph("teal")} alt="" className="absolute right-[42px] top-0 h-full w-[124px] object-cover object-top" style={{ maskImage: "linear-gradient(90deg,transparent,black 24%,black 78%,transparent)", WebkitMaskImage: "linear-gradient(90deg,transparent,black 24%,black 78%,transparent)" }} />}
              <div className="absolute inset-y-0 left-[22px] flex flex-col justify-center"><b className="whitespace-pre-line text-[21px] leading-[1.22] tracking-[-0.04em]">{title}</b><span className="mt-[5px] whitespace-pre-line text-[13.500px] leading-[1.35]">{text}</span><span className="mt-[9px] flex h-[28px] w-fit items-center gap-[6px] rounded-full bg-white px-[14px] text-[12.500px] font-medium text-[#0b1233]">{button} →</span></div>
              {tag ? <span className="absolute bottom-[18px] right-[12px] -rotate-6 rounded-[20px] bg-[#0a6bff] px-[12px] py-[6px] text-[22px] font-bold text-white">{tag}</span> : null}
              {pick === index ? <OkDot size={31} tone="#0a63ff" className="absolute right-[8px] top-[9px] border-2 border-white" /> : null}
            </Link>
          ))}
        </div>
      </div>
    </Scr>
  );
}

export function AddPlace() {
  const router = useRouter();
  const { addSection, newId, sections, toast } = useApp();
  const [at, setAt] = useState(2);
  const rows: [string, IconType][] = [["Sarlavha", Type], ["Bosh qism", House], ["Mahsulotlar", Box], ["Toifalar", LayoutGrid], ["Afzalliklar", Zap], ["Biz haqimizda", Info], ["Aloqa", Phone], ["Pastki qism", PanelBottom]];
  function add() {
    const id = newId("s");
    addSection({ id, type: "promo", label: "Aksiya banneri", hidden: false, data: { title: "Mavsumiy chegirmalar!", text: "Barcha kiyimlarga -30%", button: "Batafsil" } }, sections[Math.min(at, sections.length) - 1]?.id);
    toast("success", "Bo‘lim qo‘shildi");
    router.push("/m/p/55/2");
  }
  const slot = <div key="slot" className="flex h-[52px] shrink-0 items-center gap-[12px] rounded-[10px] border-[1.500px] border-dashed border-[#2a74ff] bg-[#e8f1ff] px-[22px]"><span className="flex-1 border-t-2 border-dashed border-[#2a74ff]" /><span className="flex h-[35px] items-center gap-[8px] rounded-[10px] bg-[#0a63ff] px-[17px] text-[15px] font-medium text-white"><Plus className="size-[18px]" />Shu yerga</span><span className="flex-1 border-t-2 border-dashed border-[#2a74ff]" /></div>;
  return (
    <Scr>
      <span className="mx-auto mt-[12px] h-[5px] w-[46px] shrink-0 rounded-full bg-[#a3acc2]" />
      <div className="flex min-h-0 flex-1 flex-col px-[16px]">
        <div className="flex shrink-0 justify-between"><Round href="/m/p/57/2" label="Orqaga"><ArrowLeft className="size-[21px]" strokeWidth={2.2} /></Round><Round href="/m/p/55/2" label="Yopish" className="mt-[8px]"><X className="size-[21px]" strokeWidth={2.3} /></Round></div>
        <Title size={26} sub={<span className="text-[15.500px] leading-[1.4]">Yangi bo‘limni saytingizda qaysi joyga<br />joylashtirishni tanlang.</span>}>Qayerga qo‘yilsin?</Title>
        <div className="scroll mt-[15px] flex min-h-0 flex-col gap-[5px]">
          {rows.flatMap(([label, Icon], index) => {
            const row = <button key={label} type="button" onClick={() => setAt(index + 1)} className={cn(card, "flex h-[44px] shrink-0 items-center overflow-hidden pr-[16px] !shadow-[0_1px_5px_rgba(40,80,170,0.07)]")}><span className="grid h-full w-[56px] place-items-center bg-[#f0f5fe]"><Icon className="size-[21px]" strokeWidth={1.9} /></span><span className="ml-[15px] flex-1 text-left text-[16px] font-semibold">{label}</span><Grip className="size-[18px] text-[#25304f]" /></button>;
            return index === at ? [slot, row] : [row];
          })}
          {at === rows.length ? slot : null}
        </div>
        <Foot className="pb-[46px]"><Btn onClick={add} icon={Plus}>Qo‘shish</Btn></Foot>
      </div>
    </Scr>
  );
}
