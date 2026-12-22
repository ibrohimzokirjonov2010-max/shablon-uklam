"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  EyeOff,
  GripVertical,
  Home,
  Image as ImageIcon,
  Info,
  Layers,
  LayoutGrid,
  MessageCircle,
  Mic,
  PanelBottom,
  Phone,
  Plus,
  ShoppingBag,
  Star,
  type LucideIcon,
} from "lucide-react";
import { EditorTop, ClassicRail, type EditorDevice } from "./editor-shell";
import { SectionInspector } from "./editor-panels";
import { Storefront } from "./storefront";
import { AddSection } from "./studio-classic";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";
import type { Section } from "@/lib/data/types";

/** Each section has its own editor address, so it can be linked to and the browser's back button works. */
const viewToId: Record<string, string> = {
  sarlavha: "header",
  hero: "hero",
  "mahsulot-bolim": "products",
  afzalliklar: "features",
  haqida: "about",
  galereya: "gallery",
  savol: "faq",
  aloqa: "contact",
  aksiya: "promo",
  footer: "footer",
};
const idToView = Object.fromEntries(Object.entries(viewToId).map(([view, id]) => [id, view]));

const icons: Record<string, LucideIcon> = {
  header: Home,
  hero: ImageIcon,
  categories: LayoutGrid,
  products: ShoppingBag,
  promo: Star,
  about: Info,
  features: Layers,
  testimonials: MessageCircle,
  gallery: ImageIcon,
  faq: MessageCircle,
  contact: Phone,
  footer: PanelBottom,
};

/** A design page drawn at computer width and shrunk to the editor's column, so "Kompyuter" shows the computer layout. */
function FitWidth({ width, children }: { width: number; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useEffect(() => {
    const box = host.current;
    if (!box) return;
    const watch = new ResizeObserver(() => setRoom(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  const zoom = room && room < width ? room / width : 1;
  return <div ref={host}><div style={{ width: room && room < width ? width : undefined, zoom }}>{children}</div></div>;
}

const widths: Record<EditorDevice, number | undefined> = { desktop: undefined, tablet: 520, mobile: 340 };

export function StudioWorkspace({ view }: { view: string }) {
  const app = useApp();
  const router = useRouter();
  const focus = viewToId[view];
  const [adding, setAdding] = useState(false);
  const [device, setDevice] = useState<EditorDevice>("desktop");
  const [inspector, setInspector] = useState(true);
  const { selectSection, selectedSectionId } = app;

  useEffect(() => {
    if (focus) selectSection(focus);
    // selectSection is recreated on every store change; only the address should trigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  const activeId = focus ?? selectedSectionId;
  const active = app.sections.find((section) => section.id === activeId);
  const open = (id: string) => {
    app.selectSection(id);
    setInspector(true);
    if (focus && idToView[id]) router.push(`/studio/${idToView[id]}`);
    else if (focus && id !== focus) router.push("/studio");
  };

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#f4f7ff]">
      <EditorTop
        device={device}
        onDevice={setDevice}
        onSave={() => app.toast("success", "O'zgarishlar saqlandi")}
        onUndo={app.undo}
        onRedo={app.redo}
      />
      <div className="flex min-h-0 flex-1">
        <ClassicRail compact />
        <SectionColumn activeId={activeId} onAdd={() => setAdding(true)} onOpen={() => setInspector(true)} />
        <main className="panel-scroll min-w-0 flex-1 overflow-auto px-[16px] pb-10 pt-[16px]" onClick={() => { if (!focus) app.selectSection(null); }}>
          <div className="mx-auto" style={{ maxWidth: widths[device] }}>
            {app.style.design && device === "desktop" ? (
              <FitWidth width={1280}><Storefront interactive focus={focus} selectedId={activeId} onSelect={open} /></FitWidth>
            ) : (
              <Storefront interactive focus={focus} selectedId={activeId} onSelect={open} />
            )}
          </div>
        </main>
        {active && inspector ? <Inspector key={active.id} section={active} design={view === "hero"} onClose={() => setInspector(false)} /> : null}
      </div>
      {adding ? <AddSection onClose={() => setAdding(false)} /> : null}
    </div>
  );
}

function Inspector({ section, design, onClose }: { section: Section; design: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<"content" | "design">(design ? "design" : "content");
  return (
    <aside className="panel-scroll absolute inset-x-0 bottom-0 z-30 max-h-[55%] shrink-0 overflow-auto rounded-t-[14px] bg-white shadow-[0_3px_18px_rgba(20,50,120,.07)] lg:static lg:mt-[4px] lg:max-h-none lg:w-[329px] lg:rounded-[11px]">
      <SectionInspector section={section} tab={tab} setTab={setTab} onClose={onClose} />
    </aside>
  );
}

function SectionColumn({ activeId, onAdd, onOpen }: { activeId: string | null; onAdd: () => void; onOpen: () => void }) {
  const app = useApp();
  const [dragId, setDragId] = useState<string | null>(null);
  return (
    <div className="panel-scroll hidden w-[213px] shrink-0 overflow-auto rounded-[11px] bg-white/75 px-[9px] pb-4 pt-[13px] shadow-[0_3px_18px_rgba(20,50,120,.05)] lg:mt-[4px] lg:block">
      <div className="flex gap-[10px] pl-[3px] tracking-[-0.045em]">
        <Layers className="mt-[2px] size-[23px] shrink-0 text-ink" strokeWidth={1.7} />
        <div><div className="text-[15.5px] font-bold leading-tight text-ink">Sahifa tuzilmasi</div><p className="mt-[2px] whitespace-nowrap text-[11px] text-body">Saytingiz bo&apos;limlarini boshqaring.</p></div>
      </div>
      <div className="mt-[15px] space-y-[7px]">
        {app.sections.map((section) => {
          const Icon = icons[section.type] ?? Info;
          const view = idToView[section.id];
          const on = activeId === section.id;
          const inner = <><GripVertical className="size-[15px] shrink-0" /><Icon className="ml-[10px] size-[18px] shrink-0" strokeWidth={1.7} /><span className="ml-[13px] truncate">{section.label}</span></>;
          const row = "flex h-full min-w-0 flex-1 items-center pl-[7px] text-left";
          const pick = () => { app.selectSection(section.id); onOpen(); };
          return (
            <div
              key={section.id}
              draggable
              onDragStart={() => setDragId(section.id)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => { if (dragId) app.reorderSection(dragId, section.id); setDragId(null); }}
              className={cn("group flex h-[35px] items-center rounded-[8px] border pr-[6px] text-[12px] font-medium tracking-[-0.04em]", on ? "border-[1.5px] border-primary bg-[#dfeaff] text-[#0a3fc4]" : "border-line/60 bg-white text-ink shadow-[0_2px_7px_rgba(20,50,120,.04)]", dragId === section.id && "opacity-50", section.hidden && "opacity-60")}
            >
              {view ? <Link href={`/studio/${view}`} onClick={pick} className={row}>{inner}</Link> : <Link href="/studio" onClick={pick} className={row}>{inner}</Link>}
              <button type="button" onClick={() => app.toggleSection(section.id)} aria-label={section.hidden ? "Ko'rsatish" : "Yashirish"} className={cn("grid size-[22px] place-items-center", !section.hidden && "opacity-0 focus:opacity-100 group-hover:opacity-100")}><EyeOff className="size-[14px]" /></button>
            </div>
          );
        })}
      </div>
      <button type="button" onClick={onAdd} className="mt-[19px] flex h-[35px] w-full items-center justify-center gap-[12px] rounded-[8px] border border-[#bcd0f3] bg-[#f3f7ff] text-[12.5px] font-medium tracking-[-0.035em] text-primary hover:bg-[#e6efff]"><Plus className="size-[17px]" /> Bo&apos;lim qo&apos;shish</button>
      <Link href="/ovoz" className="mt-[9px] flex h-[38px] w-full items-center justify-center gap-[9px] rounded-[8px] bg-primary text-[12.5px] font-medium tracking-[-0.035em] text-white"><Mic className="size-[17px]" /> Ovoz bilan to&apos;ldirish</Link>
    </div>
  );
}
