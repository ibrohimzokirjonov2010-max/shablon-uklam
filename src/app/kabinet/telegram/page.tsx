"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronRight, CircleCheck, CreditCard, Database, EllipsisVertical, MapPin, Mic, Paperclip, Phone, Plus, ReceiptText, Settings, Store, UsersRound, X } from "lucide-react";
import { Mine, OwnTelegram } from "@/components/studio-own";
import { StoreShell } from "@/components/store-shell";
import { PhoneFrame, StatusBar } from "@/components/device";
import { BrandTop, HomeBar, Scr, Toggle, card } from "@/components/phone-kit";
import { BagIcon, TelegramIcon } from "@/components/icons";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const bot = "https://t.me/ModaUZ_buyurtma_bot?start=modauz";
const steps = [["tg-1", "Tugmani bosing —", "Telegram ochiladi"], ["tg-2", "Botda “Start” ni", "bosing"], ["tg-3", "Tayyor!", "Test xabar keladi"]];
const disc = "grid shrink-0 place-items-center bg-[linear-gradient(160deg,#25b0f5,#0a7fe6)] text-white";

function ChatPhone() {
  const { orders, setOrderStatus, toast } = useApp();
  const [state, setState] = useState("");
  const [lines, setLines] = useState<string[]>([]);
  const [text, setText] = useState("");
  function set(status: "jarayonda" | "bekor", label: string) {
    const order = orders.find((item) => item.number.endsWith("456"));
    if (order) setOrderStatus(order.id, status);
    setState(label);
    toast(status === "bekor" ? "info" : "success", label);
  }
  const row = "flex gap-[16px] border-b border-[#eaeff7] py-[8px] text-[15.800px] leading-[1.45] tracking-[-0.035em]";
  return (
    <div className="phone relative flex h-full flex-col bg-white">
      <StatusBar />
      <div className="flex h-[67px] shrink-0 items-center gap-[15px] border-b border-[#e3eaf6] px-[19px]"><ArrowLeft className="size-[27px] text-[#0a63ff]" /><span className="ml-[9px] grid size-[51px] place-items-center rounded-full bg-[linear-gradient(160deg,#1c8cff,#0a50e8)] text-white"><Store className="size-[28px]" strokeWidth={1.8} /></span><span className="flex-1 whitespace-nowrap text-[15.500px] leading-[1.35]"><b className="block text-[19px] font-semibold tracking-[-0.05em]">ModaUZ Buyurtmalar</b>bot</span><EllipsisVertical className="size-[25px] text-[#0a63ff]" strokeWidth={2.6} /></div>
      <div className="scroll flex min-h-0 flex-1 flex-col bg-[linear-gradient(170deg,#8fc09a,#b5d3a3_60%,#a5c79a)] px-[11px]">
        <span className="mx-auto mt-[20px] shrink-0 rounded-full bg-[#4c7658]/75 px-[14px] text-[15.500px] leading-[28px] text-white">Bugun</span>
        <div className="mt-[15px] shrink-0 rounded-[20px] rounded-bl-[6px] bg-white px-[14px] pb-[16px] pt-[8px]">
          <div className="flex items-center gap-[18px] border-b border-[#eaeff7] pb-[10px] pl-[4px]"><BagIcon className="size-[34px] text-[#0a3cdb]" strokeWidth={1.7} /><b className="flex-1 text-[19px] font-semibold tracking-[-0.05em]">Yangi buyurtma!</b><span className="text-[14.500px] text-[#46506c]">13:37</span></div>
          <div className="px-[6px] [&_svg]:mt-[1px] [&_svg]:size-[22px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8]">
            <div className={row}><ReceiptText /><span>Buyurtma №: <b className="font-semibold">#B-00456</b></span></div>
            <div className={row}><CalendarDays /><span><b className="font-medium">Sana:</b> 10.12.2026, 13:37</span></div>
            <div className={row}><CalendarDays /><span><b className="font-semibold">Mahsulotlar (2 ta):</b><br />•&nbsp; Qora kechki ko‘ylak (M) × 1<br />•&nbsp; Kurtka (L) × 1</span></div>
            <div className={cn(row, "items-center")}><Database /><span><b className="font-semibold">Jami:</b> <b className="text-[20px] text-[#0a52e8]">780 000 so‘m</b></span></div>
            <div className={row}><MapPin /><span className="whitespace-nowrap"><b className="font-semibold">Manzil:</b> Toshkent, Yunusobod tumani,<br />Ahmad Donish ko‘chasi, 12-uy</span></div>
            <div className={cn(row, "!border-0")}><CreditCard /><span><b className="font-semibold">To‘lov:</b> Naqd (yetkazib berishda)</span></div>
          </div>
          <div className="mt-[6px] flex flex-col gap-[10px] text-[19px] font-medium tracking-[-0.03em] [&>*]:flex [&>*]:h-[43px] [&>*]:items-center [&>*]:justify-center [&>*]:gap-[15px] [&>*]:rounded-[11px]">
            {state ? <span className={state.includes("bekor") ? "bg-[#ffe3e5] text-[#c8141f]" : "bg-[#dcf8e3] text-[#0c7a34]"}>{state}</span> : <button type="button" onClick={() => set("jarayonda", "Buyurtma qabul qilindi")} className="bg-[linear-gradient(180deg,#3fb04a,#2a9537)] text-white"><Check className="size-[25px]" />Qabul qilish</button>}
            <a href="tel:+998901234567" className="border border-[#c5d3ea] bg-[#f7faff]"><Phone className="size-[24px] text-[#0a3cdb]" strokeWidth={1.8} />Qo‘ng‘iroq</a>
            {state.includes("bekor") ? null : <button type="button" onClick={() => set("bekor", "Buyurtma bekor qilindi")} className="bg-[#ffdfe1] text-[#d0182a]"><X className="size-[25px]" />Bekor qilish</button>}
          </div>
        </div>
        {lines.map((line, index) => <p key={index} className="mb-[4px] ml-auto mt-[9px] max-w-[270px] shrink-0 rounded-[15px] rounded-br-[5px] bg-[#e3fbd0] px-[14px] py-[7px] text-[16px]">{line}</p>)}
      </div>
      <form onSubmit={(event) => { event.preventDefault(); if (text.trim()) setLines([...lines, text.trim()]); setText(""); }} className="flex h-[107px] shrink-0 items-start gap-[12px] bg-[#e9effb] px-[15px] pt-[9px]"><Paperclip className="mt-[10px] size-[27px]" strokeWidth={1.8} /><input value={text} onChange={(event) => setText(event.target.value)} placeholder="Xabar yozing..." aria-label="Xabar" className="h-[44px] min-w-0 flex-1 rounded-full border border-[#dbe4f4] bg-white px-[17px] text-[17px] outline-none" /><Mic className="mt-[8px] size-[28px]" strokeWidth={1.8} /></form>
      <HomeBar />
    </div>
  );
}

function PeoplePhone() {
  const { toast } = useApp();
  const [people, setPeople] = useState([{ name: "Do‘kon egasi", phone: "+998 91 123 45 67", role: "Egasi", on: true }, { name: "Operator", phone: "+998 90 765 43 21", role: "Operator", on: true }]);
  const [form, setForm] = useState<{ name: string; phone: string } | null>(null);
  function add() {
    if (!form || form.name.trim().length < 2 || form.phone.replace(/\D/g, "").length < 9) return toast("error", "Ism va telefonni to'liq kiriting");
    setPeople([...people, { name: form.name.trim(), phone: form.phone.trim(), role: "Xodim", on: true }]);
    setForm(null);
    toast("success", "Qo'shildi. U ham botda Start bosishi kerak");
  }
  const field = "h-[42px] w-full rounded-[10px] border border-[#cfd9ea] bg-white px-[13px] text-[16px] outline-none focus:border-[#1769ff]";
  return (
    <Scr>
      <BrandTop back="/kabinet" size={18} save={() => toast("success", `${people.filter((man) => man.on).length} ta odamga xabar boradi`)} />
      <div className="scroll flex min-h-0 flex-1 flex-col border-t border-[#e8eef8] px-[14px] pt-[27px]">
        <div className="flex shrink-0 gap-[14px] pl-[11px]"><span className={cn(disc, "mt-[2px] size-[53px] rounded-full")}><TelegramIcon className="size-[31px]" /></span><span><h2 className="whitespace-nowrap text-[26.500px] font-bold leading-[1.25] tracking-[-0.055em]">Kimlarga yuborilsin?</h2><p className="mt-[4px] whitespace-nowrap text-[15.800px] leading-[1.6] tracking-[-0.04em] text-[#36415f]">Yangi buyurtma xabarlari qaysi odamlarga<br />yuborilishini tanlang.</p></span></div>
        {people.map((man, index) => (
          <div key={index} className={cn(card, "flex h-[76px] shrink-0 items-center px-[14px]", index ? "mt-[11px]" : "mt-[28px]")}><span className="grid size-[49px] shrink-0 place-items-center rounded-full bg-[#d8e6ff] text-[23px] font-semibold text-[#0a4fd8]">{man.name[0]}</span><span className="ml-[12px] min-w-0 flex-1 whitespace-nowrap text-[15px] leading-[1.55] tracking-[-0.045em]"><b className="block truncate text-[17px] font-semibold">{man.name}</b>{man.phone}</span><span className="mr-[13px] shrink-0 rounded-full bg-[#edf2fb] px-[9px] text-[14.500px] leading-[28px] tracking-[-0.03em]">{man.role}</span><Toggle on={man.on} onChange={(on) => setPeople(people.map((item, at) => (at === index ? { ...item, on } : item)))} label={man.name} w={48} /></div>
        ))}
        {form ? (
          <div className={cn(card, "mt-[21px] flex shrink-0 flex-col gap-[9px] p-[13px]")}><input autoFocus value={form.name} placeholder="Ism" aria-label="Ism" onChange={(event) => setForm({ ...form, name: event.target.value })} className={field} /><input value={form.phone} inputMode="tel" placeholder="+998 90 123 45 67" aria-label="Telefon" onChange={(event) => setForm({ ...form, phone: event.target.value })} className={field} /><span className="flex gap-[9px] text-[16px] font-medium"><button type="button" onClick={add} className="h-[41px] flex-1 rounded-[10px] bg-primary text-white">Qo‘shish</button><button type="button" onClick={() => setForm(null)} className="h-[41px] flex-1 rounded-[10px] bg-[#eaf0fb]">Bekor</button></span></div>
        ) : <button type="button" onClick={() => setForm({ name: "", phone: "" })} className="mt-[21px] flex h-[57px] shrink-0 items-center justify-center gap-[17px] rounded-[13px] border border-[#a9c4f5] bg-[#eef4ff] text-[19px] font-medium tracking-[-0.035em] text-[#0a3cdb]"><Plus className="size-[25px]" />Yana odam qo‘shish</button>}
        <button type="button" onClick={() => { navigator.clipboard.writeText("https://t.me/ModaUZ_buyurtma_bot?startgroup=modauz").catch(() => undefined); toast("info", "Guruh havolasi nusxalandi: botni guruhga qo'shing"); }} className={cn(card, "mt-[35px] flex h-[72px] shrink-0 items-center gap-[13px] px-[12px] text-left text-[14px] leading-[1.6] tracking-[-0.05em]")}><span className="grid size-[43px] place-items-center rounded-[11px] bg-[#e4eeff] text-[#0a4fd8]"><UsersRound className="size-[27px]" strokeWidth={1.8} /></span><span className="min-w-0 flex-1 whitespace-nowrap"><b className="block text-[16.500px] font-semibold">Guruhga ulash</b>Barcha xabarlar Telegram guruhga keladi.</span><ChevronRight className="size-[25px] shrink-0" /></button>
      </div>
    </Scr>
  );
}

export default function Page() {
  return <Mine own={<OwnTelegram />} sample={<TelegramPage />} />;
}

function TelegramPage() {
  const router = useRouter();
  const { toast } = useApp();
  const copy = () => navigator.clipboard.writeText(bot).then(() => toast("success", "Havola nusxalandi"), () => toast("info", bot));
  return (
    <div className="relative flex min-h-screen bg-[linear-gradient(180deg,#f3f7ff,#e9f0fd)] max-xl:flex-col xl:overflow-hidden store-ui tg-fit">
      <div className="relative xl:w-[52%] xl:shrink-0 xl:overflow-hidden">
        <div className="pointer-events-none absolute inset-0 blur-[1.500px] max-xl:hidden" aria-hidden inert><StoreShell title="Sozlamalar" back="/kabinet"><span /></StoreShell></div>
        <div className="absolute inset-0 bg-[#c9d8f3]/55 max-xl:hidden" />
        <section className="relative mx-auto my-[14px] flex w-[calc(100%-24px)] max-w-[694px] flex-col rounded-[20px] bg-white px-[24px] pb-[28px] pt-[31px] text-ink shadow-[0_24px_70px_rgba(25,50,110,0.28)] max-sm:px-[15px] xl:absolute xl:right-[27px] xl:top-1/2 xl:my-0 xl:translate-y-[-46.500%]">
          <div className="flex gap-[19px] border-b border-[#e3eaf6] pb-[27px] pl-[8px] max-sm:gap-[12px] max-sm:pl-0"><span className={cn(disc, "size-[71px] rounded-[17px] max-sm:size-[48px]")}><TelegramIcon className="size-[65%]" /></span><div className="max-sm:pr-[36px]"><h1 className="text-[29px] font-bold leading-[1.2] tracking-[-0.055em] max-sm:text-[21px]">Buyurtmalar Telegramga kelsin</h1><p className="mt-[5px] max-w-[460px] text-[18px] leading-[1.35] tracking-[-0.035em] text-body max-sm:text-[15px]">Yangi buyurtmalar, to&apos;lovlar va muhim bildirishnomalarni Telegram orqali real vaqtda qabul qiling.</p></div><button type="button" aria-label="Yopish" onClick={() => router.push("/kabinet")} className="absolute right-[18px] top-[18px] grid size-[44px] place-items-center rounded-full border border-[#e8eef8] bg-white shadow-[0_2px_8px_rgba(40,80,170,0.08)]"><X className="size-[26px]" /></button></div>
          <ol className="mt-[14px] flex items-center justify-between border-b border-[#e3eaf6] pb-[24px] max-sm:items-start">{steps.map(([image, first, second], index) => <li key={image} className="contents">{index ? <ArrowRight className="-mt-[40px] size-[29px] shrink-0 text-primary max-sm:hidden" strokeWidth={1.7} /> : null}<span className="text-center text-[18px] leading-[1.35] tracking-[-0.035em] max-sm:w-[31%] max-sm:text-[13px]"><img src={`/design/ph/${image}.jpg`} alt={`${index + 1}-qadam`} className="mx-auto mb-[12px] h-[167px] mix-blend-multiply max-sm:h-auto max-sm:w-full" /><span className={index === 2 ? "font-medium" : ""}>{first}</span><br />{second}</span></li>)}</ol>
          <div className="flex items-center gap-[24px] border-b border-[#e3eaf6] py-[19px] max-sm:flex-wrap"><a href={bot} target="_blank" rel="noreferrer" className="flex h-[58px] w-[287px] items-center justify-center gap-[19px] rounded-[13px] bg-primary text-[21px] font-medium tracking-[-0.035em] text-white max-sm:w-full"><TelegramIcon className="size-[33px]" />Telegramni ochish</a><span className="h-[126px] border-l border-[#e3eaf6] max-sm:hidden" /><span className="grid size-[130px] shrink-0 place-items-center rounded-[14px] border border-[#e8eef8] bg-white shadow-[0_4px_16px_rgba(40,80,170,0.1)]"><QRCodeSVG value={bot} size={106} title="Botga QR kod" /></span><button type="button" onClick={copy} className="-ml-[8px] whitespace-nowrap text-left text-[15.500px] leading-[1.5] tracking-[-0.045em] text-body max-sm:text-[14px]"><b className="mb-[6px] block text-[19px] font-semibold leading-[1.25] text-ink">Telefonda<br />skaner qiling</b>Yoki havolani nusxa olib<br />Telegramda oching.</button></div>
          <div className="mt-[14px] flex min-h-[78px] shrink-0 items-center gap-[27px] rounded-[14px] bg-[linear-gradient(90deg,#e9f0fd,#f2f6ff)] px-[23px] text-[16px] tracking-[-0.03em] text-body max-sm:gap-[14px] max-sm:px-[14px] max-sm:text-[13px]"><svg viewBox="0 0 50 50" className="size-[50px] shrink-0 animate-spin [animation-duration:2s]" aria-hidden><circle cx="25" cy="25" r="20.500" fill="none" stroke="#cfdef9" strokeWidth="6" /><path d="M25 4.500A20.500 20.500 0 0 1 43 35" fill="none" stroke="#0a63ff" strokeWidth="6" strokeLinecap="round" /></svg><span><b className="block text-[20px] font-semibold text-ink">Kutilmoqda...</b>Telegramda botni ochib, “Start” tugmasini bosing.</span></div>
          <div className="mt-[19px] flex min-h-[82px] shrink-0 items-center gap-[22px] rounded-[14px] bg-[linear-gradient(90deg,#dcf8e0,#eefbf0)] px-[23px] text-[16px] tracking-[-0.035em] text-body max-sm:flex-wrap max-sm:gap-[10px] max-sm:px-[14px] max-sm:py-[12px]"><CircleCheck className="size-[46px] shrink-0 text-white" fill="#1ba83c" strokeWidth={1.8} /><span className="flex-1 whitespace-nowrap max-sm:whitespace-normal"><b className="flex items-center gap-[6px] text-[20px] font-semibold text-ink max-sm:text-[16px]">Ulandi <Check className="size-[22px] text-[#1ba83c]" strokeWidth={3} /> — @moda_uz_admin</b>Endi yangi buyurtmalar Telegramga keladi.</span><button type="button" onClick={() => router.push("/kabinet/sozlamalar")} className="flex h-[41px] items-center gap-[9px] whitespace-nowrap rounded-[10px] border border-[#b7cdf8] bg-white/70 px-[15px] text-[16px] font-medium text-primary"><Settings className="size-[21px]" />Sozlamalarni ochish</button></div>
        </section>
      </div>
      <div className="flex flex-1 items-center justify-center max-xl:py-[24px]"><div className="phone-pair flex gap-[14px] max-md:flex-col"><PhoneFrame height={883}><ChatPhone /></PhoneFrame><PhoneFrame height={883}><PeoplePhone /></PhoneFrame></div></div>
    </div>
  );
}
