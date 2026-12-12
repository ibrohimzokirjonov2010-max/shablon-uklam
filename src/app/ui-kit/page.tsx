"use client";

import { useState } from "react";
import { Badge, Button, Checkbox, Input, Segmented, Slider, Switch } from "@/components/ui";
import { Logo } from "@/components/logo";

const colors = [
  ["Asosiy", "#0060FF"],
  ["Hover", "#0050D6"],
  ["Och", "#E8F1FF"],
  ["Sarlavha", "#0F172A"],
  ["Matn", "#334155"],
  ["Ikkinchi", "#64748B"],
  ["Chegara", "#E2E8F0"],
  ["Fon", "#F8FAFC"],
  ["Muvaffaqiyat", "#16A34A"],
  ["Ogohlantirish", "#D97706"],
  ["Xato", "#DC2626"],
];

export default function UiKitPage() {
  const [on, setOn] = useState(true);
  const [check, setCheck] = useState(true);
  const [seg, setSeg] = useState("sotuvda");
  const [slider, setSlider] = useState(40);
  return (
    <div className="min-h-screen bg-[#f4f7fb] px-6 py-8">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <div className="text-lg font-semibold text-ink">UI Kit / Dizayn tizimi</div>
              <div className="text-xs text-muted">Komponentlar · Ranglar · Tipografiya</div>
            </div>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs ring-1 ring-line">v1.0</span>
        </div>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Ranglar</h2>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-6">
            {colors.map(([name, hex]) => (
              <div key={name}>
                <div className="h-14 rounded-xl border border-line" style={{ background: hex }} />
                <div className="mt-1 text-xs font-medium">{name}</div>
                <div className="font-mono text-[11px] text-muted">{hex}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Tipografiya (Inter)</h2>
          <div className="mt-2 text-[32px] font-bold">Zamonaviy sayt yarating</div>
          <div className="text-2xl font-semibold">Oson, tez va professional</div>
          <div className="text-xl">Biznesingizni onlayn rivojlantiring</div>
          <p className="text-base">Asosiy matn 16px. Jadval va izohlar 12–14px.</p>
        </section>

        <section className="mt-4 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Tugmalar</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button>Saqlash</Button>
            <Button variant="secondary">Bekor</Button>
            <Button variant="soft">Batafsil</Button>
            <Button variant="ghost">Yopish</Button>
            <Button variant="danger">O&apos;chirish</Button>
            <Button variant="danger-soft">O&apos;chirish</Button>
            <Button loading>Yuklanmoqda</Button>
            <Button disabled>O&apos;chirilgan</Button>
            <Button size="lg">Katta</Button>
            <Button size="sm">Kichik</Button>
          </div>
        </section>

        <section className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold">Belgilar</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="green">Yangi</Badge>
              <Badge tone="blue">Jarayonda</Badge>
              <Badge tone="purple">Yo&apos;lda</Badge>
              <Badge tone="green">Yakunlangan</Badge>
              <Badge tone="red">Bekor</Badge>
              <Badge tone="blue">Chop etilgan</Badge>
              <Badge tone="gray">Qoralama</Badge>
              <Badge tone="gold">Biznes</Badge>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold">Tanlovlar</h2>
            <div className="mt-3 space-y-3">
              <Checkbox checked={check} onChange={setCheck} label="Tanlangan" />
              <Switch checked={on} onChange={setOn} label="Yoqilgan" />
              <Segmented value={seg} onChange={setSeg} options={[{ id: "sotuvda", label: "Sotuvda" }, { id: "yangi", label: "Yangi" }]} />
              <Slider value={slider} onChange={setSlider} />
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Maydonlar</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <Input placeholder="Do'kon nomi" />
            <Input defaultValue="+998 91 123 45 67" />
            <Input defaultValue="350 000" suffix="so'm" />
            <Input invalid defaultValue="Xato" />
          </div>
        </section>
      </div>
    </div>
  );
}
