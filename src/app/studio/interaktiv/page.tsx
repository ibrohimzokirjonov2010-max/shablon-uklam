"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, Brush, Copy, Eye, EyeOff, GripVertical, Heart, Image as ImageIcon, Layers, Link2, MoreHorizontal, Plus, Square, SquareDashed, Trash2, Type, type LucideIcon } from "lucide-react";
import { EditorTop, ClassicRail } from "@/components/editor-shell";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const states: [string, string, string, LucideIcon][] = [
  ["idle", "Oddiy holat", "standart", Square],
  ["hover", "Ustiga borilganda", "hover", SquareDashed],
  ["active", "Tanlanganda", "active", Square],
  ["drag", "Sudralmoqda", "dragging", GripVertical],
  ["hidden", "Yashirilgan", "hidden", EyeOff],
];

const goods = [
  ["Xudi (Hoodie)", "299 000 so'm", "/design/p/hoodie.jpg", "−20%"],
  ["Kurtka", "499 000 so'm", "/design/p/kurtka.jpg", ""],
  ["Ko'ylak", "339 000 so'm", "/design/p/koylak.jpg", "−15%"],
];

function Goods({ picked, onPick, small }: { picked?: number; onPick?: (index: number) => void; small?: boolean }) {
  const [liked, setLiked] = useState<number[]>([]);
  return (
    <div className="grid grid-cols-3 gap-[7px] px-[14px]">
      {goods.map(([name, price, image, off], index) => (
        <div key={name} onClick={() => onPick?.(index)} className={cn("rounded-[8px] p-[3px] pb-[5px]", onPick && "cursor-pointer", picked === index && "ring-[1.6px] ring-primary")}>
          <div className={cn("relative overflow-hidden rounded-[7px] bg-[#f0f0f2]", small ? "h-[66px]" : "h-[78px]")}><img src={image} alt="" className="size-full object-cover object-top" />{off ? <span className="absolute left-[4px] top-[5px] rounded-full bg-[#f5333f] px-[6px] py-px text-[9.5px] font-medium text-white">{off}</span> : null}<button type="button" aria-label="Yoqtirish" onClick={(event) => { event.stopPropagation(); setLiked(liked.includes(index) ? liked.filter((item) => item !== index) : [...liked, index]); }} className="absolute right-[5px] top-[4px]"><Heart className={cn("size-[15px]", liked.includes(index) && "fill-[#e11d2e] text-[#e11d2e]")} strokeWidth={1.8} /></button></div>
          <div className={cn("pl-[4px] text-[11.5px] font-medium leading-[1.25]", small ? "mt-[4px]" : "mt-[8px]")}>{name}</div><div className="pl-[4px] text-[12px] leading-[1.35]">{price}</div>
        </div>
      ))}
    </div>
  );
}

function Title({ grip }: { grip?: boolean }) {
  return <div className="flex items-center justify-between px-[16px] pb-[10px] pt-[14px]"><b className="flex items-center gap-[7px] text-[15.5px] tracking-[-0.05em]">{grip ? <GripVertical className="size-[14px] text-primary" /> : null}Yangi kolleksiya</b><span className="flex items-center gap-[6px] text-[11.5px] font-medium text-[#0a3fd0]">Katalogga o&apos;tish <ArrowRight className="size-[14px]" /></span></div>;
}

function Tab({ on, className }: { on?: boolean; className?: string }) {
  return <span className={cn("absolute z-10 rounded-[5px] px-[10px] py-[2px] text-[11.5px] font-medium", on ? "bg-primary text-white" : "bg-[#d9e0f0] text-[#33416b]", className)}>Mahsulotlar</span>;
}

function Cell({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return <section className="relative flex min-h-[268px] flex-col rounded-[13px] bg-white/75 shadow-[0_4px_18px_rgba(20,50,120,.05)]"><h2 className="flex h-[32px] items-center gap-[9px] rounded-t-[10px] bg-[#edf3ff] pl-[7px] text-[15.5px] font-semibold tracking-[-0.045em]"><span className="grid size-[25px] place-items-center rounded-full bg-[linear-gradient(145deg,#8fb3ff,#6f98fb)] text-[14px] text-white">{n}</span>{title}</h2>{children}</section>;
}

function Skeleton({ className }: { className?: string }) {
  return <div className={cn("flex gap-[14px] px-[19px]", className)}><span className="grid h-[67px] w-[115px] place-items-center rounded-[8px] bg-[#e6ebf6] text-[#c5cee3]"><ImageIcon className="size-[35px]" /></span><span className="flex-1 space-y-[9px] pt-[8px]">{[100, 78, 55].map((width) => <span key={width} className="block h-[8px] rounded-full bg-[#dfe4f1]" style={{ width: `${width}%` }} />)}</span></div>;
}

const points = [[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]];

export default function Page() {
  const { toast } = useApp();
  const [active, setActive] = useState("active");
  const [picked, setPicked] = useState(1);
  const [hidden, setHidden] = useState(true);
  const [inserted, setInserted] = useState(false);
  const tools: [string, LucideIcon, string?][] = [["Yuqoriga", ArrowUp], ["Pastga", ArrowDown], ["Nusxa", Copy], ["Yashirish", EyeOff], ["O'chirish", Trash2, "text-[#e0182f]"], ["Yana", MoreHorizontal]];
  const glow = (id: string) => active === id && "rounded-[13px] outline outline-2 outline-offset-2 outline-primary/15";
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f4f7ff] tracking-[-0.035em] text-ink">
      <EditorTop onSave={() => toast("success", "O'zgarishlar saqlandi")} />
      <div className="flex min-h-0 flex-1">
        <ClassicRail compact />
        <aside className="hidden w-[214px] shrink-0 bg-white shadow-[0_3px_16px_rgba(20,50,120,.05)] lg:block">
          <div className="flex gap-[10px] border-b border-line/60 p-[15px_12px_11px_16px]"><Layers className="size-[23px] shrink-0" strokeWidth={1.7} /><div><div className="text-[15px] font-bold tracking-[-0.05em]">Bo&apos;lim holatlari</div><p className="mt-[2px] text-[11px] leading-[1.3] text-body">Editor canvas&apos;da bo&apos;lim bilan ishlash holatlari (interaction states).</p></div></div>
          <div className="p-[13px_10px_10px_12px]"><div className="pl-[5px] text-[15px] font-semibold tracking-[-0.05em]">Holatlar ro&apos;yxati</div><div className="mt-[10px] space-y-[8px]">{states.map(([id, label, hint, Icon], index) => <button key={id} type="button" onClick={() => setActive(id)} className={cn("flex h-[53px] w-full items-center gap-[18px] rounded-[9px] border pl-[17px] text-left text-[12.5px] font-medium leading-[1.4]", active === id ? "border-primary bg-[#e3edff] text-[#0a3fd0]" : index % 2 ? "border-transparent bg-[#f1f5fd]" : "border-line/60 bg-white")}><Icon className="size-[27px]" strokeWidth={1.5} /><span>{label}<br />({hint})</span></button>)}</div></div>
        </aside>
        <main className="panel-scroll min-w-0 flex-1 overflow-auto p-[17px_9px_14px_18px]">
          <div className="flex items-center gap-[10px]"><span className="grid size-[42px] place-items-center rounded-[10px] bg-white shadow-[0_3px_12px_rgba(20,50,120,.08)]"><Layers className="size-[30px]" strokeWidth={1.7} /></span><div><h1 className="text-[22.5px] font-bold leading-tight tracking-[-0.055em]">Editor canvas — o&apos;zaro ta&apos;sir holatlari</h1><p className="text-[13.5px] text-body">Bo&apos;limlar bilan ishlashdagi asosiy holatlar va ularning ko&apos;rinishi.</p></div></div>
          <div className="mt-[17px] grid gap-[17px] md:grid-cols-2 xl:grid-cols-3">
            <div className={cn(glow("hover"))}><Cell n={1} title="Ustiga borilganda"><div className="relative m-[33px_7px_17px_4px] flex-1 rounded-[8px] border-[1.4px] border-dashed border-[#a9c3f5]"><Tab className="-top-[11px] left-[10px]" /><Title /><Goods /></div></Cell></div>
            <div className={cn(glow("active"))}><Cell n={2} title="Tanlanganda"><div className="relative m-[41px_3px_17px_4px] flex-1 border-[2.2px] border-primary"><Tab on className="-top-[21px] left-[10px] rounded-b-none" /><div className="absolute -top-[36px] right-[7px] z-10 flex h-[29px] items-center gap-[14px] rounded-[8px] bg-white px-[9px] shadow-[0_4px_16px_rgba(20,50,120,.15)]">{tools.map(([name, Icon, tone]) => <button key={name} type="button" aria-label={name} title={name} onClick={() => toast("info", `${name}: studiyada ishlaydi`)} className={tone}><Icon className="size-[16px]" strokeWidth={1.8} /></button>)}</div>{points.map(([x, y]) => <span key={`${x}-${y}`} className="absolute z-10 size-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" style={{ left: `${x}%`, top: `${y}%` }} />)}<Title /><Goods /></div></Cell></div>
            <Cell n={3} title="Element tanlanganda"><div className="relative m-[33px_7px_8px_4px] flex-1 rounded-[8px]"><Tab className="-top-[11px] left-[18px]" /><Title /><div className="absolute left-1/2 top-[37px] z-10 flex h-[26px] -translate-x-1/2 items-center gap-[13px] rounded-[8px] bg-white px-[10px] text-[11.5px] font-medium shadow-[0_4px_16px_rgba(20,50,120,.15)]">{([["Matn", Type], ["Havola", Link2], ["Uslub", Brush]] as [string, LucideIcon][]).map(([name, Icon]) => <button key={name} type="button" onClick={() => toast("info", `${name}: ${goods[picked][0]}`)} className="flex items-center gap-[4px]"><Icon className="size-[13px]" /> {name}</button>)}<MoreHorizontal className="size-[14px]" /></div><div className="pt-[16px]"><Goods picked={picked} onPick={setPicked} /></div></div></Cell>
            <div className={cn(glow("drag"))}><Cell n={4} title="Sudralmoqda"><div className="relative mx-[8px] mt-[24px] rounded-[10px] bg-white pb-[4px] shadow-[0_9px_26px_rgba(0,96,255,.3)]"><Tab on className="-top-[8px] left-[30px]" /><Title grip /><Goods small /></div><div className="relative mx-[6px] mt-[20px] h-[2px] bg-primary"><span className="absolute -left-[3px] -top-[2.5px] size-[7px] rounded-full bg-primary" /><span className="absolute -right-[3px] -top-[2.5px] size-[7px] rounded-full bg-primary" /><span className="absolute left-1/2 top-1/2 flex h-[21px] -translate-x-1/2 -translate-y-1/2 items-center gap-[6px] whitespace-nowrap rounded-[7px] bg-primary px-[10px] text-[12px] font-medium text-white"><ArrowDown className="size-[14px]" /> Shu yerga qo&apos;ying</span></div><div className="mt-[14px] h-[49px] overflow-hidden"><Skeleton /></div></Cell></div>
            <Cell n={5} title="Bo'limlar orasida +"><Skeleton className="mt-[22px]" /><div className="relative mx-[9px] my-[40px] h-[2px] bg-primary"><span className="absolute -left-[3px] -top-[2.5px] size-[7px] rounded-full bg-primary" /><span className="absolute -right-[3px] -top-[2.5px] size-[7px] rounded-full bg-primary" /><button type="button" aria-label="Bo'lim qo'shish" onClick={() => { setInserted(!inserted); toast("success", inserted ? "Bo'lim olib tashlandi" : "Bo'lim qo'shildi"); }} className="absolute left-1/2 top-1/2 grid size-[29px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white"><Plus className={cn("size-[19px] transition-transform", inserted && "rotate-45")} /></button><span className="absolute left-1/2 top-[21px] -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-[#232d42] px-[10px] py-[3px] text-[12px] font-medium text-white">Bo&apos;lim qo&apos;shish</span></div><Skeleton className="mt-[9px]" /></Cell>
            <div className={cn(glow("hidden"))}><Cell n={6} title="Yashirilgan bo'lim"><div className="relative m-[33px_6px_22px_6px] flex-1 rounded-[8px] border border-line/70"><Tab className="-top-[11px] left-[14px]" /><div className={cn(hidden && "opacity-35")}><Title /><div className="pt-[8px]"><Goods /></div></div>{hidden ? <><div className="absolute inset-0 rounded-[8px] bg-[repeating-linear-gradient(135deg,rgba(200,212,236,.28)_0_7px,transparent_7px_14px)]" /><div className="absolute left-1/2 top-[84px] z-10 flex h-[34px] -translate-x-1/2 items-center gap-[10px] whitespace-nowrap rounded-full bg-white px-[17px] text-[12.5px] font-medium shadow-[0_5px_20px_rgba(20,50,120,.16)]"><EyeOff className="size-[17px]" strokeWidth={1.8} /> Yashirilgan — saytda ko&apos;rinmaydi</div><button type="button" onClick={() => setHidden(false)} className="absolute left-1/2 top-[124px] z-10 flex h-[31px] -translate-x-1/2 items-center gap-[10px] rounded-full border border-primary bg-white px-[17px] text-[13px] font-medium text-[#0a3fd0]"><Eye className="size-[18px]" strokeWidth={1.8} /> Ko&apos;rsatish</button></> : <button type="button" onClick={() => setHidden(true)} className="absolute bottom-[-12px] right-[10px] rounded-full bg-white px-3 py-1 text-[11.5px] font-medium shadow">Yashirish</button>}</div></Cell></div>
          </div>
        </main>
      </div>
    </div>
  );
}
