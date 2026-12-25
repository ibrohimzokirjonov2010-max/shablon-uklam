"use client";

import { useShopPanel } from "@/lib/family";
import { useEffect, useState } from "react";
import { MessageSquare, Plus, Send } from "lucide-react";
import { TeamContact } from "./marketing";
import { Card, Field, Head, Pill, Title, box, mainBtn, muted, type Tone } from "./shop-kit";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { deviceStore } from "@/lib/device";
import { useSite, useWords } from "@/lib/own";
import { cleanPhone, phoneField } from "@/lib/phone";
import { whenText } from "@/lib/shop-panel";
import { readTickets, sendTicket, type TicketState } from "@/lib/support";

const sent = deviceStore<Record<string, { id: string; number: number; text: string; at: string }[]>>("saytstudio-savollar-v1", {});
const STATE: Record<TicketState["state"], [string, Tone]> = { yangi: ["Yuborildi", "violet"], korilmoqda: ["Ko'rilmoqda", "blue"], javob: ["Javob keldi", "green"], yopilgan: ["Yopilgan", "gray"] };

export function ShopHelp() {
  const { account, activeSiteId, slug, toast } = useApp();
  const site = useSite();
  const words = useWords();
  const shop = useShopPanel();
  const list = sent.use()[activeSiteId] ?? [];
  const ids = list.map((one) => one.id).join(",");
  const [news, setNews] = useState<TicketState[]>([]);
  const [phone, setPhone] = useState(account.phone || site.phone);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { let alive = true; void readTickets(ids ? ids.split(",") : []).then((next) => { if (alive) setNews(next); }); return () => { alive = false; }; }, [ids]);
  const faq: [string, string][] = [
    [`Yangi ${words.one.toLowerCase()} kelsa, nima qilaman?`, `Uni ochib, mijozga qo'ng'iroq qiling, keyin "${words.next.yangi?.[1]}" tugmasini bosing. ${words.stock ? "Mahsulot ombordan o'zi ayriladi, bekor qilsangiz, qaytadi." : ""}`],
    ["O'zgartirdim, lekin saytda ko'rinmayapti", "Pastda chiqadigan \"Saytga chiqarish\" tugmasini bosing. Shundan keyin mijozlar yangisini ko'radi."],
    ...(words.stock ? [["O'lcham va ranglarni qanday kiritaman?", "Mahsulotni oching, \"Variantlar\" qismida o'lcham va rang qo'shing, har biriga sonini yozing."] as [string, string], ["Bozordan yangi tovar keldi", "\"Ombor\"ga kiring, mahsulot yonidagi \"Kirim\"ni bosing va sonini yozing."] as [string, string]] : []),
    ...(shop && !words.service ? [["Chegirma qanday qilaman?", "\"Aksiyalar\"da bo'lim va foizni tanlang. Belgilangan kunda narxlar saytda o'zi tushadi va o'zi qaytadi."] as [string, string]] : []),
    ["Boshqa telefondan kirsam bo'ladimi?", `Ha. Sayt internetga chiqqan bo'lsa, shu yerda ham, o'sha telefonda ham bitta Google hisobi bilan kiring.${shop ? " Yoki \"Sozlamalar\", keyin \"Hisobim\"ni oching va u yerdagi kodni telefoningiz bilan skanerlang." : ""}`],
  ];
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!cleanPhone(phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (!text.trim()) { setError("Savolingizni yozing"); return; }
    setBusy(true);
    const result = await sendTicket({ name: account.name.trim() || site.name, phone, text: text.trim(), slug });
    setBusy(false);
    if (!result.ok) { setError(result.text); return; }
    sent.write({ ...sent.read(), [activeSiteId]: [{ id: result.id, number: result.number, text: text.trim(), at: new Date().toISOString() }, ...list].slice(0, 20) });
    setText("");
    toast("success", `Savolingiz №${result.number} yuborildi`);
  };
  return (
    <>
      <Head title="Yordam" />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card className="p-4 md:p-6">
          <Title>Ko&apos;p so&apos;raladi</Title>
          <div className="mt-2">{faq.map(([q, a]) => <details key={q} className="group border-t border-[#EDE8F7] first:border-0"><summary className="flex min-h-[58px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[17px] font-bold leading-snug [&::-webkit-details-marker]:hidden">{q}<Plus className="size-6 shrink-0 text-[#5A0BCB] transition-transform group-open:rotate-45" /></summary><p className={cn("pb-4 text-[16px] leading-normal", muted)}>{a}</p></details>)}</div>
        </Card>
        <div className="grid gap-4">
          <Card className="p-4 md:p-6"><Title sub="Eng tez yo'li">Bizga yozing yoki qo&apos;ng&apos;iroq qiling</Title><TeamContact className="mt-4" /></Card>
          <Card className="p-4 md:p-6">
            <form onSubmit={submit} onInput={() => setError("")} noValidate className="grid gap-4"><Title sub="Javob shu sahifada chiqadi">Savol qoldirish</Title><Field label="Telefoningiz"><input {...phoneField(phone, setPhone)} className={cn(box, "h-12")} /></Field><Field label="Savolingiz" error={error}><textarea rows={4} maxLength={1000} value={text} onChange={(event) => setText(event.target.value)} className={cn(box, "py-3")} /></Field><button type="submit" disabled={busy} className={cn(mainBtn, "h-[52px] text-[16.5px]")}><Send className="size-5" />{busy ? "Yuborilmoqda..." : "Yuborish"}</button></form>
          </Card>
          {list.length ? <Card className="p-4 md:p-6"><Title>Savollarim</Title><ul className="mt-2 divide-y divide-[#EDE8F7]">{list.map((one) => { const now = news.find((item) => item.id === one.id); const state = STATE[now?.state ?? "yangi"]; return <li key={one.id} className="py-3"><span className="flex items-center gap-2.5"><b>№{one.number}</b><Pill tone={state[1]}>{state[0]}</Pill><span className={cn("ml-auto text-[14px]", muted)}>{whenText(one.at)}</span></span><p className="mt-1.5 text-[16px] leading-snug">{one.text}</p>{now?.answer ? <p className="mt-2 flex gap-2.5 rounded-[12px] bg-[#F0E7FF] p-3 text-[16px] leading-snug"><MessageSquare className="mt-0.5 size-5 shrink-0 text-[#5A0BCB]" />{now.answer}</p> : null}</li>; })}</ul></Card> : null}
        </div>
      </div>
    </>
  );
}
