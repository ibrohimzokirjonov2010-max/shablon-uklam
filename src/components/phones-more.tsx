"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, GripVertical, Search, X } from "lucide-react";
import { StatusBar } from "./device";
import { OwnerTabs } from "./owner-tabs";
import { photos } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";

export function SectionsSheet() {
  const { sections, toggleSection } = useApp();
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <div className="px-4 opacity-50">
        <div className="text-center text-sm font-semibold">ModaUZ</div>
        <img src={photos.woman} alt="" className="mt-2 h-28 w-full rounded-xl object-cover" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-40 overflow-auto rounded-t-[24px] bg-white px-4 pb-6 pt-3 shadow-[0_-8px_30px_rgba(15,23,42,0.12)]">
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-200" />
        <div className="flex items-center justify-between">
          <div className="font-semibold">Bo&apos;limlar</div>
          <span className="text-xs text-muted">Saytingizdagi bo&apos;limlarni boshqaring</span>
        </div>
        {sections.slice(0, 8).map((section) => (
          <div key={section.id} className="flex items-center gap-2 border-b border-line py-2.5 text-sm">
            <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-[10px] font-semibold text-primary">{section.label.slice(0, 1)}</span>
            <span className="flex-1 truncate">{section.label}</span>
            <GripVertical className="size-4 text-slate-300" />
            <button aria-label="Ko'rinish" onClick={() => toggleSection(section.id)} className={`h-5 w-9 rounded-full ${section.hidden ? "bg-slate-200" : "bg-primary"}`}>
              <span className={`block size-4 rounded-full bg-white transition ${section.hidden ? "translate-x-0.5" : "translate-x-4"}`} />
            </button>
          </div>
        ))}
        <Link href="/m/p/57/1" className="mt-3 flex h-11 items-center justify-center rounded-xl border border-line font-medium">+ Bo&apos;lim qo&apos;shish</Link>
      </div>
    </div>
  );
}

export function DragHint() {
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <div className="px-4">
        <div className="rounded-xl bg-primary-soft px-3 py-2 text-sm font-medium text-primary">Ushlab turib suring</div>
        <div className="mt-3 rounded-2xl border border-line bg-white p-3 text-sm text-muted">Sarlavha</div>
        <div className="mt-2 rounded-2xl border-2 border-primary bg-white p-3 text-sm font-medium shadow-lg">Afzalliklar</div>
        <div className="my-2 h-0.5 rounded-full bg-primary" />
        <div className="rounded-2xl border border-dashed border-primary/40 bg-white p-3 text-sm text-muted">Mahsulotlar</div>
        <div className="mt-2 rounded-2xl bg-white p-3 text-sm">Aloqa</div>
      </div>
    </div>
  );
}

export function DesignSheet() {
  const { style, patchStyle } = useApp();
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="font-semibold">Bosh qism · Dizayn</div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {(["right", "left", "full", "center"] as const).map((layout) => (
          <button key={layout} onClick={() => patchStyle({ heroLayout: layout })} className={`h-16 rounded-xl border ${style.heroLayout === layout ? "border-primary bg-primary-soft" : "border-line"}`}>{layout === "full" ? "To'liq" : layout === "right" ? "Rasm o'ngda" : layout === "left" ? "Rasm chapda" : "Markaz"}</button>
        ))}
      </div>
      <div className="mt-3 text-sm">Balandlik</div>
      <div className="mt-1 flex gap-1 text-sm">{["Kichik", "O'rta", "To'liq"].map((item) => <span key={item} className="rounded-full bg-slate-100 px-3 py-1">{item}</span>)}</div>
    </div>
  );
}

export function ImageSheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Rasmni almashtirish</h1>
      {["Kamera", "Galereya", "Bepul rasmlar", "Fonni olib tashlash (AI)"].map((item) => (
        <button key={item} className="mt-2 flex h-12 w-full items-center rounded-xl border px-3 text-left text-sm">{item}</button>
      ))}
      <button className="mt-2 h-12 w-full rounded-xl bg-red-50 text-danger">O&apos;chirish</button>
      <Link href="/m/p/56/1" className="mt-2 flex h-12 items-center justify-center rounded-xl border">Bekor qilish</Link>
    </div>
  );
}

export function AddCategory() {
  const items = [
    ["Aksiya banneri", "Chegirma va yangiliklar uchun"],
    ["Galereya", "Do'kon rasmlari"],
    ["Savol-javob", "Ko'p so'raladigan savollar"],
    ["Aloqa va xarita", "Telefon va manzil"],
    ["Mijozlar fikri", "Sharhlar"],
    ["Video", "Qisqa video"],
  ];
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Bo&apos;lim qo&apos;shish</h1>
      <div className="mt-2 flex h-11 items-center gap-2 rounded-xl border px-3 text-sm text-muted"><Search className="size-4" /> Qidirish</div>
      {items.map(([title, text]) => (
        <Link key={title} href="/m/p/57/2" className="mt-2 flex items-center justify-between rounded-2xl border p-3">
          <span><span className="block font-medium">{title}</span><span className="text-xs text-muted">{text}</span></span>
          <span>›</span>
        </Link>
      ))}
    </div>
  );
}

export function AddVariant() {
  const [sel, setSel] = useState(0);
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Aksiya banneri</h1>
      {["Klassik", "To'liq fon", "Qisqa", "Ikki tugmali"].map((name, index) => (
        <button key={name} onClick={() => setSel(index)} className={`mt-2 w-full rounded-xl border p-4 text-left ${sel === index ? "border-primary bg-primary-soft" : "border-line"}`}>
          {name} {sel === index ? <Check className="inline size-4 text-primary" /> : null}
        </button>
      ))}
      <Link href="/m/p/57/3" className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Davom etish</Link>
    </div>
  );
}

export function AddPlace() {
  const { addSection, newId, toast } = useApp();
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Qayerga qo&apos;yilsin?</h1>
      <div className="mt-3 rounded-xl border p-3 text-sm">Bosh qism</div>
      <div className="my-2 rounded-xl border border-dashed border-primary p-3 text-center text-sm text-primary">+ Shu yerga</div>
      <div className="rounded-xl border p-3 text-sm">Mahsulotlar</div>
      <button
        onClick={() => {
          addSection({ id: newId("sec"), type: "promo", label: "Aksiya banneri", hidden: false, data: { title: "Qishki kolleksiya −20%", text: "15-yanvargacha", button: "Ko'rish" } });
          toast("success", "Bo'lim qo'shildi");
        }}
        className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white"
      >
        Qo&apos;shish
      </button>
    </div>
  );
}

export function SwipeProduct() {
  return (
    <div className="relative h-full bg-[#f6f8fb]">
      <StatusBar />
      <div className="px-4">
        <h1 className="text-2xl font-bold">Mahsulotlar</h1>
        <div className="mt-3 flex overflow-hidden rounded-2xl">
          <div className="flex-1 bg-white p-3 text-sm">Qora kechki ko&apos;ylak</div>
          <span className="grid w-16 place-items-center bg-primary text-xs text-white">Tahrir</span>
          <span className="grid w-16 place-items-center bg-red-500 text-xs text-white">O&apos;chir</span>
        </div>
      </div>
      <OwnerTabs active="products" />
    </div>
  );
}

export function BulkProducts() {
  const [n, setN] = useState(3);
  return (
    <div className="relative h-full bg-[#f6f8fb]">
      <StatusBar />
      <div className="px-4 pb-28">
        <div className="font-semibold">{n} ta tanlandi</div>
        {["Qora kechki ko'ylak", "Hoodie Classic", "Charm sumka"].map((name) => (
          <label key={name} className="mt-2 flex items-center gap-2 rounded-xl bg-white p-3 text-sm">
            <input type="checkbox" defaultChecked onChange={() => setN((v) => v)} /> {name}
          </label>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-20 flex justify-around border-t bg-white py-3 text-xs">
        <span>Narxni o&apos;zgartirish</span><span>Yashirish</span><span className="text-danger">O&apos;chirish</span>
      </div>
      <OwnerTabs active="products" />
    </div>
  );
}

export function NoteSheet() {
  const [text, setText] = useState("Qora rang yoqadi, L o'lcham");
  const { toast } = useApp();
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Eslatma qo&apos;shish</h1>
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="mt-3 min-h-28 w-full rounded-xl border p-3 text-sm" />
      <div className="text-right text-xs text-muted">{text.length}/200</div>
      <button onClick={() => toast("success", "Eslatma saqlandi")} className="mt-3 h-12 w-full rounded-xl bg-primary font-semibold text-white">Saqlash ✓</button>
    </div>
  );
}

export function TopProducts() {
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Eng ko&apos;p sotilgan</h1>
      {["Qora kechki ko'ylak", "Bej palto", "Charm sumka"].map((name, index) => (
        <div key={name} className="mt-3">
          <div className="flex justify-between text-sm"><span>{index + 1}. {name}</span><span>{40 - index * 8}%</span></div>
          <div className="h-2 rounded-full bg-slate-200"><div className="h-full rounded-full bg-primary" style={{ width: `${40 - index * 8}%` }} /></div>
        </div>
      ))}
      <OwnerTabs active="more" />
    </div>
  );
}

export function SourcesPhone() {
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Mijozlar qayerdan keladi</h1>
      {[["Instagram", "42%"], ["Telegram", "25%"], ["Google", "18%"], ["To'g'ridan-to'g'ri", "15%"]].map(([name, value]) => (
        <div key={name} className="mt-2 flex justify-between rounded-xl bg-white px-3 py-3 text-sm"><span>{name}</span><b>{value}</b></div>
      ))}
      <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">Ko&apos;p mijoz Instagramdan kelyapti — bio&apos;ga sayt havolasini qo&apos;ying.</div>
    </div>
  );
}

export function VoiceListen() {
  return (
    <div className="h-full bg-white px-4 text-center">
      <StatusBar />
      <h1 className="text-xl font-bold">Tinglayapman</h1>
      <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-left text-sm italic">&quot;Har kuni 9 dan 21 gacha, yakshanba dam&quot;</p>
      <div className="mx-auto mt-6 h-10 w-40 rounded-full bg-primary-soft" />
      <p className="mt-2 text-sm text-danger">Tinglayapman...</p>
    </div>
  );
}

export function VoiceAction() {
  const { toast } = useApp();
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="mt-4 rounded-2xl border p-4">
        <div className="font-semibold">Bosh qismga aksiya banneri qo&apos;shaymi?</div>
        <img src={photos.woman} alt="" className="mt-2 h-24 w-full rounded-xl object-cover" />
        <button onClick={() => toast("success", "Banner qo'shildi")} className="mt-3 h-11 w-full rounded-xl bg-primary text-white">Ha, qo&apos;sh</button>
        <button className="mt-2 h-11 w-full rounded-xl border">Yo&apos;q</button>
      </div>
    </div>
  );
}

export function SettingsRows() {
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Sayt sozlamalari</h1>
      {[["Aloqa", "+998 90 123 45 67"], ["Ish vaqti", "09:00–21:00"], ["Yetkazib berish", "Toshkent"], ["To'lov", "Click, Payme"], ["Tillar", "O'zbek, Русский"]].map(([title, value]) => (
        <div key={title} className="mt-2 flex items-center justify-between rounded-xl bg-white px-3 py-3 text-sm">
          <span>{title}</span><span className="text-muted">{value} ›</span>
        </div>
      ))}
    </div>
  );
}

export function ConfirmSheet() {
  const { toast } = useApp();
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <div className="p-6 pt-16 text-center text-sm text-muted">Sayt</div>
      <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white p-4">
        <div className="font-semibold">Bo&apos;limni o&apos;chirasizmi?</div>
        <p className="text-sm text-muted">Buni orqaga qaytarish mumkin.</p>
        <button onClick={() => toast("error", "Bo'lim o'chirildi")} className="mt-3 h-12 w-full rounded-xl bg-danger font-semibold text-white">O&apos;chirish</button>
        <Link href="/m/p/55/1" className="mt-2 flex h-12 items-center justify-center rounded-xl border">Bekor qilish</Link>
        <div className="mt-3 rounded-xl bg-emerald-600 px-3 py-2 text-center text-sm text-white">Saqlandi ✓</div>
      </div>
    </div>
  );
}

export function OfflinePhone() {
  return (
    <div className="h-full bg-[#f4f7fb]">
      <div className="bg-red-600 px-4 py-2 text-sm text-white">Internet yo&apos;q — o&apos;zgarishlar telefoningizda saqlanmoqda.</div>
      <div className="space-y-2 p-4">{[1, 2, 3].map((i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-white" />)}</div>
      <button className="mx-4 h-12 w-[calc(100%-2rem)] rounded-xl bg-primary font-semibold text-white">Qayta urinish</button>
    </div>
  );
}

export function BuildingPhone() {
  return (
    <div className="h-full bg-white px-6 text-center">
      <StatusBar />
      <h1 className="mt-8 text-2xl font-bold">Saytingiz tayyorlanmoqda...</h1>
      {["Shablon o'rnatildi", "Ma'lumotlar joylandi", "Ranglar sozlandi"].map((item) => <div key={item} className="mt-2 text-left text-sm"><Check className="inline size-4 text-success" /> {item}</div>)}
      <div className="mt-2 text-left text-sm">Telefon versiyasi tekshirilmoqda...</div>
      <div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-full w-4/5 rounded-full bg-primary" /></div>
      <div className="mt-1 text-right text-xs">80%</div>
    </div>
  );
}

export function PagesPhone() {
  const pages = [["Bosh sahifa", "/"], ["Katalog", "/katalog"], ["Aloqa", "/aloqa"]];
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Sahifalar</h1>
      {pages.map(([name, slug]) => (
        <Link key={slug} href="/m/p/70/2" className="mt-2 flex items-center justify-between rounded-xl bg-white px-3 py-3 text-sm">
          <span><b>{name}</b><span className="block text-xs text-muted">{slug}</span></span>
          <span>Menyuda</span>
        </Link>
      ))}
      <button className="mt-3 h-11 w-full rounded-xl border bg-white">+ Sahifa qo&apos;shish</button>
    </div>
  );
}

export function PageSettingsPhone() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Sahifa sozlamalari</h1>
      <label className="mt-3 block text-xs">Nomi<input defaultValue="Katalog" className="mt-1 h-11 w-full rounded-xl border px-3 text-sm" /></label>
      <label className="mt-2 block text-xs">Havola<input defaultValue="/katalog" className="mt-1 h-11 w-full rounded-xl border px-3 text-sm" /></label>
      <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm">
        <div className="text-xs text-muted">Google&apos;da ko&apos;rinishi</div>
        Katalog — ModaUZ
      </div>
      <button className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Saqlash ✓</button>
    </div>
  );
}

export function MediaPhone() {
  const [sel, setSel] = useState(0);
  const images = [photos.woman, photos.dress, photos.hoodie, photos.bag, photos.rack, photos.perfume];
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Rasmlar</h1>
      <div className="mt-2 inline-flex rounded-full bg-slate-100 p-1 text-sm"><span className="rounded-full bg-white px-3 py-1">Mening rasmlarim</span><span className="px-3 py-1">Bepul</span></div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {images.map((image, index) => (
          <button key={image} onClick={() => setSel(index)} className={`relative h-24 overflow-hidden rounded-xl border-2 ${sel === index ? "border-primary" : "border-transparent"}`}>
            <img src={image} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
      <button className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Tanlash (1)</button>
    </div>
  );
}

export function HeaderSheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="font-semibold">Sarlavha (menyu)</div>
      {["Bosh sahifa", "Katalog", "Biz haqimizda", "Aloqa"].map((item) => (
        <div key={item} className="mt-2 flex items-center gap-2 rounded-xl border px-3 py-3 text-sm"><GripVertical className="size-4" /><span className="flex-1">{item}</span><span className="text-danger"><X className="size-4" /></span></div>
      ))}
      <button className="mt-3 text-sm text-primary">+ Band qo&apos;shish</button>
    </div>
  );
}

export function AboutSheet() {
  return (
    <div className="h-full overflow-auto bg-white px-4 pb-6">
      <StatusBar />
      <div className="font-semibold">Biz haqimizda</div>
      <input defaultValue="ModaUZ — Toshkentdagi butik" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <textarea defaultValue="2019-yildan beri sifatli kiyim." className="mt-2 w-full rounded-xl border p-3 text-sm" />
      <div className="mt-2 text-sm font-medium">Raqamlar</div>
      {["6 yil", "12 000+", "24 soat"].map((item) => <div key={item} className="mt-1 rounded-lg border px-3 py-2 text-sm">{item}</div>)}
    </div>
  );
}

export function GallerySheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="font-semibold">Galereya</div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[photos.rack, photos.woman, photos.dress, photos.bag].map((image) => (
          <div key={image} className="relative h-20 overflow-hidden rounded-lg"><img src={image} alt="" className="size-full object-cover" /><span className="absolute right-1 top-1 text-xs text-white">×</span></div>
        ))}
        <div className="grid h-20 place-items-center rounded-lg border border-dashed text-xs">+ Rasm</div>
      </div>
      <div className="mt-3 text-sm">Ko&apos;rinish: To&apos;r · Karusel</div>
    </div>
  );
}

export function FaqSheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="font-semibold">Savol-javob</div>
      <div className="mt-2 rounded-xl border p-3 text-sm">
        <div className="font-medium">Yetkazib berish qancha vaqt oladi?</div>
        <p className="text-muted">Toshkentda 24 soat.</p>
      </div>
      <button className="mt-2 text-sm text-primary">+ Savol qo&apos;shish</button>
      <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">Namuna savollarni qo&apos;shish</div>
    </div>
  );
}

export function ContactSheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="font-semibold">Aloqa</div>
      <input defaultValue="+998 90 123 45 67" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <input defaultValue="@modauz" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <input defaultValue="Chilonzor, 9-kvartal" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <div className="mt-2 grid h-20 place-items-center rounded-xl bg-slate-100 text-xs text-muted">Xarita</div>
      <div className="mt-2 text-sm text-muted">Arizalar: Telegram bot</div>
    </div>
  );
}

export function PromoSheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="font-semibold">Aksiya banneri</div>
      <input defaultValue="Qishki kolleksiyaga −20%" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <input defaultValue="Ko'rish" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <div className="mt-2 text-sm">Havola: Katalog → Qishki</div>
      <div className="mt-2 text-sm">Fon: Rasm</div>
    </div>
  );
}

export function FooterSheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="font-semibold">Pastki qism</div>
      <div className="mt-2 text-sm">Logo ko&apos;rsatish</div>
      <textarea defaultValue="Zamonaviy kiyimlar — Toshkent bo'ylab yetkazamiz." className="mt-2 w-full rounded-xl border p-3 text-sm" />
      {["Telegram", "Instagram", "Facebook", "YouTube"].map((name) => (
        <div key={name} className="mt-2 flex items-center justify-between text-sm"><span>{name}</span><span className="h-5 w-9 rounded-full bg-primary" /></div>
      ))}
      <div className="mt-3 text-sm">Fon: To&apos;q · Och · Asosiy</div>
    </div>
  );
}

export function TouchStates() {
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <div className="rounded-xl bg-primary-soft p-2 text-xs text-primary">Bosilganda</div>
      <div className="mt-2 rounded-xl border-2 border-primary bg-white p-4">
        <span className="rounded bg-primary px-2 py-0.5 text-[11px] text-white">Sarlavha (Hero)</span>
        <div className="mt-2 text-xs">Tahrirlash · Yuqoriga · Pastga · Yashirish</div>
      </div>
    </div>
  );
}

export function DragState() {
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <div className="rounded-xl bg-primary-soft p-2 text-xs">Uzoq bosib sudrash</div>
      <div className="mt-3 rounded-2xl bg-white p-4 shadow-lg">Mahsulotlar</div>
      <div className="my-2 rounded-xl border border-dashed p-2 text-center text-xs">Qo&apos;yib yuboring</div>
      <div className="mx-auto grid size-10 place-items-center rounded-full bg-primary text-white">+</div>
    </div>
  );
}

export function HiddenState() {
  const { toast } = useApp();
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <div className="rounded-xl border border-dashed bg-white/60 p-4 opacity-60">
        <div className="text-sm font-medium">Afzalliklar</div>
        <div className="text-xs">Yashirilgan — saytda ko&apos;rinmaydi</div>
        <button onClick={() => toast("info", "Bo'lim ko'rsatildi")} className="mt-2 rounded-lg bg-primary px-3 py-1 text-xs text-white">Ko&apos;rsatish</button>
      </div>
    </div>
  );
}

export function ActionsSheet() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Amallar</h1>
      {["Sozlash", "Nusxa olish", "Yuqoriga ko'chirish", "Pastga ko'chirish", "Yashirish"].map((item) => (
        <div key={item} className="border-b py-3 text-sm">{item}</div>
      ))}
      <div className="py-3 text-sm text-danger">O&apos;chirish</div>
      <Link href="/m/p/55/1" className="mt-2 flex h-11 items-center justify-center rounded-xl border">Bekor qilish</Link>
    </div>
  );
}

export function IconPicker() {
  const icons = ["Savdo", "Yetkazish", "Telefon", "Xarita", "Yulduz", "Sovg'a", "Chegirma", "Toj"];
  const [sel, setSel] = useState("Toj");
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Ikonka tanlash</h1>
      <div className="mt-2 flex h-11 items-center rounded-xl border px-3 text-sm text-muted">Qidirish</div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {icons.map((icon) => (
          <button key={icon} onClick={() => setSel(icon)} className={`rounded-xl border p-3 text-[11px] ${sel === icon ? "border-primary bg-primary-soft" : "border-line"}`}>{icon}</button>
        ))}
      </div>
    </div>
  );
}

export function LinkPicker() {
  const [page, setPage] = useState("Katalog");
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Havola tanlash</h1>
      {["Bosh sahifa", "Katalog", "Aloqa", "Telegram"].map((item) => (
        <label key={item} className="mt-2 flex items-center gap-2 text-sm"><input type="radio" checked={page === item} onChange={() => setPage(item)} />{item}</label>
      ))}
      <button className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Saqlash</button>
    </div>
  );
}

export function VoiceConfirmPhone() {
  const { toast } = useApp();
  return (
    <div className="h-full bg-white px-4 text-center">
      <StatusBar />
      <p className="mt-6 text-sm">Telefon raqamingiz: +998 91 123 45 67 — to&apos;g&apos;rimi?</p>
      <div className="mt-3 text-2xl font-bold">+998 91 123 45 67</div>
      <button onClick={() => toast("success", "Telefon yozildi")} className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Ha, to&apos;g&apos;ri</button>
      <button className="mt-2 h-12 w-full rounded-xl border">Tuzatish</button>
    </div>
  );
}

export function VoiceProductPhone() {
  const { upsertProduct, newId, toast } = useApp();
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="text-xs text-muted">9 / 14</div>
      <h1 className="text-lg font-bold">Yangi mahsulot</h1>
      <div className="mt-2 grid h-20 place-items-center rounded-xl border border-dashed text-sm">Suratga olish</div>
      <input defaultValue="Qora kechki ko'ylak" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <input defaultValue="350000" className="mt-2 h-11 w-full rounded-xl border px-3 text-sm" />
      <div className="mt-2 flex gap-1 text-xs">{["S", "M", "L"].map((s) => <span key={s} className="rounded-full bg-primary-soft px-2 py-1 text-primary">{s}</span>)}</div>
      <button onClick={() => { upsertProduct({ id: newId("p"), name: "Qora kechki ko'ylak", sku: "V", category: "Ko'ylaklar", price: 350000, stock: 3, active: true, image: photos.dress, description: "", sizes: ["S", "M", "L"], colors: ["Qora"] }); toast("success", "Saqlandi"); }} className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Saqlash</button>
    </div>
  );
}

export function MicPermission() {
  return (
    <div className="h-full bg-white px-5 text-center">
      <StatusBar />
      <h1 className="mt-8 text-xl font-bold">Mikrofonga ruxsat</h1>
      <p className="mt-2 text-sm text-muted">Ovozli javob uchun mikrofon kerak. Yozib ham javob bera olasiz.</p>
      <button className="mt-6 h-12 w-full rounded-xl bg-primary font-semibold text-white">Ruxsat berish</button>
      <Link href="/m/p/52/3" className="mt-2 block text-sm text-primary">Yozib javob berish</Link>
    </div>
  );
}

export function DidntHear() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <div className="mt-6 rounded-2xl border p-4 text-sm">Kechirasiz, yaxshi eshitmadim. Yana bir bor ayta olasizmi?</div>
      <div className="mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Atrofda shovqin ko&apos;p</div>
      <button className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Qayta gapirish</button>
      <button className="mt-2 h-12 w-full rounded-xl border">Yozib yuborish</button>
    </div>
  );
}

export function BillingPhone() {
  return (
    <div className="h-full bg-[#f4f7fb] px-4">
      <StatusBar />
      <h1 className="text-xl font-bold">Tarif va to&apos;lov</h1>
      <div className="mt-3 rounded-2xl bg-white p-4">
        <div className="flex justify-between"><b>Biznes</b><span className="text-xs text-success">Faol</span></div>
        <p className="text-xs text-muted">Keyingi yangilanish: 10.01.2027</p>
        <div className="mt-2 text-xs">Mahsulotlar 24/500</div>
        <div className="h-2 rounded-full bg-slate-100"><div className="h-full w-[12%] rounded-full bg-primary" /></div>
      </div>
      {["Click", "Payme", "Uzum"].map((name, index) => (
        <div key={name} className={`mt-2 rounded-xl border bg-white p-3 text-sm ${index === 0 ? "border-primary" : "border-line"}`}>{name}</div>
      ))}
      <button className="mt-4 h-12 w-full rounded-xl bg-primary font-semibold text-white">Tarifni uzaytirish</button>
    </div>
  );
}

export function VoiceDone() {
  return (
    <div className="h-full bg-white px-4">
      <StatusBar />
      <h1 className="mt-4 text-2xl font-bold">Saytingiz tayyor!</h1>
      <p className="text-sm text-muted">12 ta savolga javob berildi, 2 tasi qoldi.</p>
      <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm">Logo · Mahsulot rasmlari</div>
      <Link href="/studio" className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white">Saytni ko&apos;rish</Link>
      <Link href="/m/p/77/1" className="mt-2 flex h-12 items-center justify-center rounded-xl border">Qolganlarini to&apos;ldirish</Link>
    </div>
  );
}
