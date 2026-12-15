"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Copy,
  EyeOff,
  GripVertical,
  Home,
  Image as ImageIcon,
  Info,
  MessageCircle,
  PanelBottom,
  Pencil,
  Phone,
  Plus,
  ShoppingBag,
  Star,
  X,
  type LucideIcon,
} from "lucide-react";
import { ClassicRail, EditorTop, V2Rail } from "./editor-shell";
import { Storefront } from "./storefront";
import { SectionInspector } from "./editor-panels";
import { Input, Slider } from "./ui";
import { useApp } from "@/lib/data/store";
import { palettes } from "@/lib/data/seed";
import { cn } from "@/lib/cn";
import type { SectionType } from "@/lib/data/types";

const v2views = new Set(["structure", "sarlavha", "hero", "mahsulot-bolim", "afzalliklar", "haqida", "galereya", "savol", "aloqa", "aksiya", "footer", "ranglar"]);

const sectionTypes: { type: SectionType; label: string; text: string }[] = [
  { type: "hero", label: "Bosh qism", text: "Katta sarlavha va surat" },
  { type: "products", label: "Mahsulotlar", text: "Katalogdan kartochkalar" },
  { type: "features", label: "Afzalliklar", text: "Ikonka va qisqa matn" },
  { type: "about", label: "Biz haqimizda", text: "Hikoya va raqamlar" },
  { type: "gallery", label: "Rasmlar galereyasi", text: "Do'kon lavhalari" },
  { type: "faq", label: "Savol-javob", text: "Ko'p so'raladigan savollar" },
  { type: "contact", label: "Aloqa va xarita", text: "Telefon, manzil, forma" },
  { type: "promo", label: "Aksiya banneri", text: "Chegirma va yangiliklar" },
  { type: "footer", label: "Pastki qism", text: "Havolalar va ijtimoiy tarmoq" },
];

const sectionHref: Record<string, string> = {
  header: "/studio/sarlavha",
  hero: "/studio/hero",
  products: "/studio/mahsulot-bolim",
  features: "/studio/afzalliklar",
  about: "/studio/haqida",
  gallery: "/studio/galereya",
  faq: "/studio/savol",
  contact: "/studio/aloqa",
  promo: "/studio/aksiya",
  footer: "/studio/footer",
};

const sectionIcon: Record<string, LucideIcon> = {
  header: Home,
  hero: ImageIcon,
  categories: ShoppingBag,
  products: ShoppingBag,
  promo: Star,
  about: Info,
  features: Star,
  testimonials: MessageCircle,
  gallery: ImageIcon,
  faq: MessageCircle,
  contact: Phone,
  footer: PanelBottom,
};

export function StudioWorkspace({ view }: { view: string }) {
  const app = useApp();
  const [addOpen, setAddOpen] = useState(view === "bolim");
  const [dragId, setDragId] = useState<string | null>(null);
  const selected = app.sections.find((section) => section.id === app.selectedSectionId) ?? app.sections[0];
  const shell = v2views.has(view) ? "v2" : "classic";

  const focusId = useMemo(() => {
    const map: Record<string, string> = {
      sarlavha: "header",
      hero: "hero",
      kontent: "hero",
      "mahsulot-bolim": "products",
      afzalliklar: "features",
      haqida: "about",
      galereya: "gallery",
      savol: "faq",
      aloqa: "contact",
      aksiya: "promo",
      footer: "footer",
    };
    return map[view];
  }, [view]);

  useEffect(() => {
    if (focusId && app.selectedSectionId !== focusId) app.selectSection(focusId);
  }, [focusId, app]);

  useEffect(() => {
    if (!focusId) return;
    const timer = window.setTimeout(() => {
      document.getElementById(`canvas-${focusId}`)?.scrollIntoView({ block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focusId]);

  const active = app.sections.find((section) => section.id === focusId) ?? selected;

  return (
    <div className="flex h-screen flex-col bg-[#f4f7fb]">
      <EditorTop variant={shell} onUndo={() => app.toast("info", "Oxirgi o'zgarish qaytarildi")} onRedo={() => app.toast("info", "Qayta qo'llandi")} />
      <div className="flex min-h-0 flex-1">
        {shell === "v2" ? <V2Rail /> : <ClassicRail />}
        {shell === "v2" && (view === "structure" || view.startsWith("s") || ["hero", "sarlavha", "haqida", "galereya", "savol", "aloqa", "aksiya", "footer", "afzalliklar", "mahsulot-bolim"].includes(view)) ? (
          <SectionColumn dragId={dragId} setDragId={setDragId} onAdd={() => setAddOpen(true)} activeId={focusId ?? app.selectedSectionId} />
        ) : null}
        <main className="panel-scroll min-w-0 flex-1 overflow-auto p-4 pb-24" onClick={() => app.selectSection(null)}>
          <div className="mx-auto max-w-[980px]" onClick={(event) => event.stopPropagation()}>
            <Storefront
              interactive
              selectedId={focusId ?? app.selectedSectionId}
              onSelect={(id) => {
                app.selectSection(id);
              }}
            />
          </div>
        </main>
        {view === "ranglar" || view === "shrift" ? (
          <aside className="panel-scroll w-[300px] shrink-0 overflow-auto border-l border-line bg-white">
            <StylePanel view={view} />
          </aside>
        ) : (
          <InspectorSlot key={view} view={view} section={active} />
        )}
      </div>
      {addOpen || view === "bolim" ? <AddModal onClose={() => setAddOpen(false)} /> : null}
    </div>
  );
}

function InspectorSlot({ view, section }: { view: string; section: ReturnType<typeof useApp>["sections"][number] }) {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState<"content" | "design">(view === "hero" ? "design" : "content");
  if (!open) return null;
  return (
    <aside className="panel-scroll w-[300px] shrink-0 overflow-auto border-l border-line bg-white">
      <SectionInspector section={section} tab={tab} setTab={setTab} onClose={() => setOpen(false)} />
    </aside>
  );
}

function SectionColumn({
  dragId,
  setDragId,
  onAdd,
  activeId,
}: {
  dragId: string | null;
  setDragId: (id: string | null) => void;
  onAdd: () => void;
  activeId: string | null;
}) {
  const app = useApp();
  return (
    <div className="flex w-[232px] shrink-0 flex-col border-r border-line bg-white">
      <div className="px-4 py-3">
        <div className="font-semibold text-ink">Sahifa tuzilmasi</div>
        <p className="text-[12px] text-muted">Saytingiz bo&apos;limlarini boshqaring.</p>
      </div>
      <div className="panel-scroll flex-1 space-y-0.5 overflow-auto px-2">
        {app.sections.map((section) => {
          const Icon = sectionIcon[section.type] ?? Info;
          const href = sectionHref[section.id];
          return (
            <div
              key={section.id}
              draggable
              onDragStart={() => setDragId(section.id)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                if (dragId) app.reorderSection(dragId, section.id);
                setDragId(null);
              }}
              className={cn(
                "flex items-center gap-1 rounded-xl px-1.5 py-1.5 text-[13px]",
                activeId === section.id ? "bg-primary-soft text-primary" : "text-ink hover:bg-slate-50",
                dragId === section.id && "opacity-50",
              )}
            >
              <GripVertical className="size-3.5 shrink-0 text-muted" />
              {href ? (
                <Link href={href} className="flex min-w-0 flex-1 items-center gap-1.5" onClick={() => app.selectSection(section.id)}>
                  <Icon className="size-3.5 shrink-0" />
                  <span className="truncate">{section.label}</span>
                </Link>
              ) : (
                <button type="button" className="flex min-w-0 flex-1 items-center gap-1.5 text-left" onClick={() => app.selectSection(section.id)}>
                  <Icon className="size-3.5 shrink-0" />
                  <span className="truncate">{section.label}</span>
                </button>
              )}
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  app.toggleSection(section.id);
                }}
                aria-label={section.hidden ? "Ko'rsatish" : "Yashirish"}
              >
                {section.hidden ? <EyeOff className="size-3.5" /> : <span className="size-3.5" />}
              </button>
            </div>
          );
        })}
      </div>
      <button onClick={onAdd} className="m-3 inline-flex h-10 items-center justify-center gap-1 rounded-[10px] border border-primary/30 text-sm font-medium text-primary">
        <Plus className="size-4" /> Bo&apos;lim qo&apos;shish
      </button>
    </div>
  );
}

function StylePanel({ view, compact }: { view: string; compact?: boolean }) {
  const { style, patchStyle } = useApp();
  return (
    <div className={cn("space-y-4", !compact && "p-4")}>
      {!compact ? <h2 className="font-semibold text-ink">{view === "shrift" ? "Shrift va tugmalar" : "Ranglar"}</h2> : null}
      <div className="grid grid-cols-2 gap-2">
        {palettes.map((palette) => (
          <button
            key={palette.id}
            onClick={() =>
              patchStyle({
                paletteId: palette.id,
                primary: palette.colors[0],
                secondary: palette.colors[1],
                background: palette.colors[2],
              })
            }
            className={cn("rounded-xl border p-2 text-left", style.paletteId === palette.id ? "border-primary ring-1 ring-primary" : "border-line")}
          >
            <div className="flex h-3 overflow-hidden rounded">
              {palette.colors.map((color) => (
                <span key={color} className="flex-1" style={{ background: color }} />
              ))}
            </div>
            <div className="mt-1 text-[11px] font-medium text-ink">{palette.name}</div>
          </button>
        ))}
      </div>
      <label className="block text-xs text-muted">
        Asosiy rang
        <input value={style.primary} onChange={(event) => patchStyle({ primary: event.target.value })} className="mt-1 h-10 w-full rounded-[10px] border border-line px-3 font-mono text-sm text-ink" />
      </label>
      <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">Yaxshi o&apos;qiladi ✓</div>
      {view === "shrift" || compact ? (
        <>
          <div className="text-xs font-medium text-ink">Shrift</div>
          <div className="grid grid-cols-2 gap-2">
            {(["Inter", "Montserrat", "Playfair", "Manrope"] as const).map((font) => (
              <button key={font} onClick={() => patchStyle({ font })} className={cn("rounded-xl border px-2 py-3 text-sm", style.font === font ? "border-primary bg-primary-soft" : "border-line")}>
                Aa {font}
              </button>
            ))}
          </div>
          <div className="text-xs text-muted">Sarlavha o&apos;lchami {style.headingSize}px</div>
          <Slider value={style.headingSize} min={28} max={64} onChange={(headingSize) => patchStyle({ headingSize })} />
          <div className="text-xs text-muted">Burchak {style.radius}px</div>
          <Slider value={style.radius} min={0} max={24} onChange={(radius) => patchStyle({ radius })} />
        </>
      ) : null}
      <div className="text-xs text-muted">Joylashuv</div>
      <div className="grid grid-cols-2 gap-1">
        {([
          ["right", "Rasm o'ngda"],
          ["left", "Rasm chapda"],
          ["full", "To'liq fon"],
          ["center", "Markazda"],
          ["slider", "Slayder"],
          ["video", "Video fon"],
        ] as const).map(([layout, label]) => (
          <button key={layout} onClick={() => patchStyle({ heroLayout: layout })} className={cn("rounded-lg border px-1 py-2 text-[10px]", style.heroLayout === layout ? "border-primary bg-primary-soft text-primary" : "border-line")}>
            {label}
          </button>
        ))}
      </div>
      <div className="text-xs text-muted">Tugma uslubi</div>
      <div className="flex gap-1">
        {(["solid", "outline", "pill"] as const).map((buttonStyle) => (
          <button key={buttonStyle} onClick={() => patchStyle({ buttonStyle })} className={cn("rounded-lg border px-2 py-1 text-[11px]", style.buttonStyle === buttonStyle ? "border-primary text-primary" : "border-line")}>
            {buttonStyle === "solid" ? "To'liq" : buttonStyle === "outline" ? "Chiziqli" : "Yumaloq"}
          </button>
        ))}
      </div>
    </div>
  );
}

function AddModal({ onClose }: { onClose: () => void }) {
  const { addSection, newId, toast, sections } = useApp();
  const [cat, setCat] = useState<SectionType>("hero");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6 backdrop-blur-sm">
      <div className="grid h-[560px] w-[860px] grid-cols-[240px_1fr] overflow-hidden rounded-[20px] bg-white shadow-lg">
        <div className="border-r border-line p-3">
          <div className="mb-2 px-2 font-semibold">Bo&apos;lim qo&apos;shish</div>
          {sectionTypes.map((item) => (
            <button key={item.type} onClick={() => setCat(item.type)} className={cn("block w-full rounded-lg px-3 py-2 text-left text-sm", cat === item.type ? "bg-primary-soft text-primary" : "hover:bg-slate-50")}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="p-5">
          <div className="flex justify-end"><button onClick={onClose} aria-label="Yopish"><X className="size-4" /></button></div>
          <div className="grid grid-cols-2 gap-3">
            {["Klassik", "Banner", "Minimal", "Zamonaviy"].map((name) => (
              <button
                key={name}
                onClick={() => {
                  const id = newId("sec");
                  addSection(
                    {
                      id,
                      type: cat,
                      label: `${sectionTypes.find((item) => item.type === cat)?.label} · ${name}`,
                      hidden: false,
                      data: { title: name, text: "Yangi bo'lim", button: "Ko'rish", image: "/photos/woman.jpg" },
                    },
                    sections[1]?.id,
                  );
                  toast("success", "Bo'lim qo'shildi");
                  onClose();
                }}
                className="rounded-xl border border-line p-4 text-left hover:border-primary"
              >
                <div className="h-16 rounded-lg bg-gradient-to-r from-slate-100 to-primary-soft" />
                <div className="mt-2 text-sm font-medium">{name}</div>
                <span className="mt-2 inline-flex text-xs text-primary">Qo&apos;shish</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ToolbarNote() {
  return (
    <div className="mb-3 flex justify-center">
      <div className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2 py-1 text-xs shadow-sm">
        <Pencil className="size-3" /> Sozlash
        <Copy className="size-3" /> Nusxa
        <EyeOff className="size-3" /> Yashirish
      </div>
    </div>
  );
}

export function StudioLinkRow() {
  const links = [
    ["/studio/mahsulotlar", "Mahsulotlar"],
    ["/studio/buyurtmalar", "Buyurtmalar"],
    ["/studio/mijozlar", "Mijozlar"],
    ["/studio/chop-etish", "Chop etish"],
  ];
  return (
    <div className="flex gap-2 p-3">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="text-xs text-primary">{label}</Link>
      ))}
    </div>
  );
}

export function FieldInput(props: React.ComponentProps<typeof Input>) {
  return <Input {...props} />;
}
