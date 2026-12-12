"use client";

import { useState } from "react";
import Link from "next/link";
import { Keyboard, Mic, Sparkles } from "lucide-react";
import { EditorTop } from "./editor-shell";
import { Button } from "./ui";
import { voiceSteps } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

export function VoiceStart() {
  const [holding, setHolding] = useState(false);
  const { toast } = useApp();
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef5ff,_#f7f9fc_55%)]">
      <EditorTop variant="v2" />
      <div className="mx-auto max-w-3xl px-6 py-8 text-center">
        <div className="flex items-center justify-between">
          <Link href="/studio" className="rounded-full border bg-white px-3 py-1 text-sm">← Orqaga</Link>
          <div className="rounded-full bg-white px-4 py-1 text-sm shadow-sm">Savol 1 / 14 <span className="ml-2 inline-block size-2 rounded-full bg-primary" /></div>
          <span />
        </div>
        <h1 className="mt-8 text-[44px] font-bold tracking-tight text-ink"><Sparkles className="mr-2 inline size-8 text-primary" />Gapirib sayt yarating</h1>
        <p className="mt-2 text-body">Savollarga ovoz bilan javob bering — saytingizni o&apos;zimiz to&apos;ldiramiz. Taxminan 5 daqiqa.</p>
        <div className="mt-8 flex items-center justify-center gap-6">
          <div className="h-10 w-24 rounded-full bg-primary/10" />
          <button
            onMouseDown={() => setHolding(true)}
            onMouseUp={() => { setHolding(false); toast("success", "Eshitildi: ModaUZ"); }}
            className="relative grid size-[120px] place-items-center rounded-full bg-primary text-white shadow-lg"
          >
            <span className="ss-pulse absolute inset-0 rounded-full bg-primary" />
            <Mic className="relative size-10" />
          </button>
          <div className="h-10 w-24 rounded-full bg-primary/10" />
        </div>
        <div className="mt-3 text-sm text-primary">{holding ? "Tinglayapman..." : "Bosib turing va gapiring"}</div>
        <div className="mx-auto mt-6 flex max-w-lg items-start gap-3 text-left">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#f6d7c4] text-lg">A</span>
          <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
            Assalomu alaykum! Biznesingiz nomi nima?
            <button className="mt-1 block text-xs text-primary" onClick={() => toast("info", "Savol qayta eshitildi")}>Qayta eshitish</button>
          </div>
        </div>
        <Link href="/ovoz/savol" className="mt-5 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm"><Keyboard className="size-4" /> Yozib javob berish</Link>
        <p className="mt-3 text-xs text-muted">Mikrofonga ruxsat so&apos;raladi</p>
      </div>
    </div>
  );
}

export function VoiceQuestions() {
  const [current, setCurrent] = useState(3);
  const { patchSection, toast } = useApp();
  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      <EditorTop />
      <div className="grid grid-cols-[280px_1fr]">
        <aside className="border-r border-line bg-white p-4">
          <div className="mb-2 font-semibold">Savollar</div>
          {voiceSteps.map((step, index) => (
            <button key={step.id} onClick={() => setCurrent(index)} className={cn("mb-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm", index === current && "bg-primary-soft text-primary")}>
              <span className={cn("size-2 rounded-full", index < current ? "bg-success" : index === current ? "bg-primary" : "bg-slate-300")} />
              <span className="flex-1">{step.title}</span>
              {step.skipped ? <span className="text-[10px] text-muted">Keyinroq</span> : null}
            </button>
          ))}
          <div className="mt-3 text-xs text-muted">Jarayon: {current}/10</div>
        </aside>
        <div className="p-6">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm">Telefon maydoni yangilandi · Hozir qo&apos;shildi</div>
          <form
            className="mx-auto mt-8 max-w-lg rounded-full bg-white p-3 shadow-lg"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const answer = String(form.get("answer") ?? "");
              patchSection("contact", { address: answer });
              toast("success", "Yozib oldim");
              setCurrent((value) => Math.min(voiceSteps.length - 1, value + 1));
            }}
          >
            <div className="px-3 text-sm text-ink">Do&apos;koningiz qayerda? Tuman, ko&apos;cha, mo&apos;ljal.</div>
            <div className="mt-2 flex gap-2">
              <input name="answer" placeholder="Chilonzor tumani, 9-kvartal..." className="h-10 flex-1 rounded-full border border-line px-3 text-sm" />
              <Button type="submit">Yuborish</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export function VoiceConfirm() {
  const { toast, patchSection } = useApp();
  return (
    <div className="min-h-screen bg-[#f7f9fc] px-6 py-16">
      <div className="mx-auto max-w-lg rounded-[20px] bg-white p-6 text-center shadow-lg">
        <p>Telefon raqamingiz: <b>+998 91 123 45 67</b> — to&apos;g&apos;rimi?</p>
        <div className="mt-4 text-2xl font-semibold tracking-wide">+998 91 123 45 67</div>
        <div className="mt-4 flex justify-center gap-2">
          <Button onClick={() => { patchSection("contact", { phone: "+998 91 123 45 67" }); toast("success", "Telefon yozildi"); }}>Ha, to&apos;g&apos;ri</Button>
          <Button variant="secondary">Tuzatish</Button>
        </div>
        <p className="mt-3 text-xs text-muted">Yoki ovoz bilan ayting: &quot;ha&quot; yoki &quot;yo&apos;q, oxiri 68&quot;</p>
      </div>
    </div>
  );
}

export function VoiceProduct() {
  const { upsertProduct, newId, toast } = useApp();
  const [name, setName] = useState("Qora kechki ko'ylak");
  const [price, setPrice] = useState(350000);
  return (
    <div className="min-h-screen bg-[#f4f7fb] p-6">
      <div className="ml-auto max-w-sm rounded-2xl border border-line bg-white p-4">
        <h1 className="font-semibold">Yangi mahsulot (ovozdan)</h1>
        <p className="mt-1 text-xs text-muted">&quot;Qora kechki ko&apos;ylak, 350 ming, o&apos;lchamlari S, M, L&quot;</p>
        <div className="mt-3 grid h-24 place-items-center rounded-xl border border-dashed text-sm text-muted">Rasm yuklash</div>
        <input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 h-10 w-full rounded-[10px] border border-line px-3 text-sm" />
        <input type="number" value={price} onChange={(event) => setPrice(Number(event.target.value))} className="mt-2 h-10 w-full rounded-[10px] border border-line px-3 text-sm" />
        <div className="mt-2 flex gap-1">{["S", "M", "L"].map((size) => <span key={size} className="rounded-full bg-primary-soft px-2 py-1 text-xs text-primary">{size}</span>)}</div>
        <p className="mt-2 text-xs text-muted">AI yozdi — tahrirlash mumkin. Yumshoq mato, klassik siluet.</p>
        <Button className="mt-3 w-full" onClick={() => { upsertProduct({ id: newId("p"), name, sku: "MD-VOICE", category: "Ko'ylaklar", price, stock: 3, active: true, image: "/photos/dress.jpg", description: "Ovozdan qo'shildi", sizes: ["S", "M", "L"], colors: ["Qora"] }); toast("success", "Mahsulot qo'shildi"); }}>Saqlash</Button>
      </div>
    </div>
  );
}

export function VoiceStates() {
  const cards = [
    ["Mikrofonga ruxsat", "Brauzer mikrofondan foydalanishni so'raydi."],
    ["Tinglayapman", "Qizil nuqta yonib turadi, to'lqin harakatda."],
    ["O'ylayapman", "Javobingizni yozyapman..."],
    ["Tushunmadim", "Kechirasiz, yaxshi eshitmadim. Yana bir bor ayta olasizmi?"],
    ["Shovqin ko'p", "Tinchroq joyda gapiring yoki yozib yuboring."],
    ["Tugadi", "12 ta savolga javob berildi, 2 tasi qoldi."],
  ];
  return (
    <div className="min-h-screen bg-[#f4f7fb] p-8">
      <h1 className="mb-4 text-2xl font-bold">Ovozli rejim holatlari</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map(([title, text], index) => (
          <article key={title} className="rounded-2xl border border-line bg-white p-4">
            <div className="text-xs text-muted">{index + 1}</div>
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-body">{text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
