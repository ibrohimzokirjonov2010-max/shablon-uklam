"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  Check,
  Copy,
  Megaphone,
  MoreHorizontal,
  Pencil,
  Percent,
  Plus,
  RefreshCw,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  Wallet,
  X,
} from "lucide-react";
import { StoreShell } from "@/components/cabinet";
import { Switch } from "@/components/ui";
import { useApp } from "@/lib/data/store";
import { som } from "@/lib/format";
import type { Promo } from "@/lib/data/types";
import { cn } from "@/lib/cn";

const showcase: Promo[] = [
  { id: "pr1", code: "QISH20", type: "foiz", value: 20, used: 34, limit: 100, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 200000, newOnly: false },
  { id: "pr-chegirma", code: "CHEGIRMA50", type: "summa", value: 50000, used: 12, limit: 50, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: false },
  { id: "pr-yetkaz", code: "YETKAZISH0", type: "yetkazish", value: 0, used: 78, limit: 200, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: false },
  { id: "pr-yangi", code: "YANGI15", type: "foiz", value: 15, used: 5, limit: 100, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: true },
  { id: "pr-loyal", code: "LOYAL30", type: "foiz", value: 30, used: 19, limit: 100, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: false },
];

const blank = (): Promo => ({
  id: "",
  code: "QISH20",
  type: "foiz",
  value: 20,
  used: 0,
  limit: 100,
  from: "01.12.2026",
  to: "31.12.2026",
  active: true,
  minOrder: 200000,
  newOnly: false,
});

function shortDate(value: string) {
  return value.slice(0, 5);
}

function randomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
}

function typeMeta(promo: Promo) {
  if (promo.type === "foiz") return { label: "Foiz", detail: `−${promo.value}%`, icon: Percent, tone: "text-primary bg-primary-soft" };
  if (promo.type === "summa") return { label: "Summa", detail: `−${som(promo.value)}`, icon: Wallet, tone: "text-violet-600 bg-violet-50" };
  return { label: "Bepul yetkazish", detail: "", icon: Truck, tone: "text-sky-600 bg-sky-50" };
}

export default function PromosPage() {
  const params = useSearchParams();
  const { upsertPromo, removePromo, newId, toast } = useApp();
  const [rows, setRows] = useState<Promo[]>(showcase);
  const seededStore = useRef(false);
  useEffect(() => {
    if (seededStore.current) return;
    seededStore.current = true;
    showcase.forEach((promo) => upsertPromo(promo));
  }, [upsertPromo]);
  const [tab, setTab] = useState(params.get("tab") === "aksiya" ? "aksiya" : "promo");
  const [banner, setBanner] = useState(true);
  const [open, setOpen] = useState(true);
  const [draft, setDraft] = useState<Promo>(blank());
  const [page, setPage] = useState(1);
  const [copied, setCopied] = useState<string | null>(null);

  function persist(next: Promo) {
    const promo = { ...next, id: next.id || newId("pr") };
    upsertPromo(promo);
    setRows((curr) => {
      const index = curr.findIndex((item) => item.id === promo.id || item.code === promo.code);
      if (index < 0) return [promo, ...curr];
      return curr.map((item, i) => (i === index ? { ...promo, used: item.used } : item));
    });
    return promo;
  }

  function copy(code: string) {
    setCopied(code);
    void navigator.clipboard?.writeText(code).catch(() => undefined);
    toast("info", `${code} nusxalandi`);
    window.setTimeout(() => setCopied(null), 1200);
  }

  return (
    <StoreShell title="Aksiyalar" subtitle="Chegirmalar, promo-kodlar va maxsus takliflarni boshqaring.">
      <div className="flex h-full min-h-0">
        <div className="min-w-0 flex-1 overflow-auto px-5 py-4">
          {banner && tab === "promo" ? (
            <div className="mb-3 flex items-center gap-4 rounded-2xl border border-[#d7e6ff] bg-gradient-to-r from-[#eef5ff] via-white to-white px-4 py-3">
              <div className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-white shadow-sm">
                <ShoppingBag className="size-7 text-primary" />
                <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-lg bg-orange-500 text-white shadow">
                  <Percent className="size-3.5" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-semibold text-ink">Aksiya banneri saytga qo&apos;shilganmi?</div>
                <p className="text-[12px] text-muted">Asosiy sahifada aksiyangizni e&apos;lon qiling va sotuvlarni oshiring.</p>
              </div>
              <button className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3 text-[13px] font-semibold text-white hover:bg-primary-hover">
                <Plus className="size-4" /> Bannerni qo&apos;shish
              </button>
              <button onClick={() => setBanner(false)} className="grid size-8 place-items-center rounded-lg text-muted hover:bg-white" aria-label="Yopish">
                <X className="size-4" />
              </button>
            </div>
          ) : null}

          <div className="mb-3 flex gap-5 border-b border-line px-1">
            {[
              { id: "aksiya", label: "Aksiyalar", icon: Megaphone },
              { id: "promo", label: "Promo-kodlar", icon: Tag },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "flex items-center gap-1.5 border-b-2 pb-2.5 text-[13px] font-semibold",
                    active ? "border-primary text-primary" : "border-transparent text-muted",
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {tab === "aksiya" ? (
            <div className="rounded-2xl border border-line bg-white p-5">
              <div className="text-[15px] font-semibold text-ink">Sayt aksiyalari</div>
              <p className="mt-1 text-sm text-muted">Banner va chegirma bloklari saytning asosiy sahifasida chiqadi.</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <article className="rounded-2xl border border-line p-4">
                  <div className="text-sm font-semibold">Kuz-qish −20%</div>
                  <p className="mt-1 text-xs text-muted">01.12.2026 — 31.12.2026 · Asosiy sahifa banneri</p>
                </article>
                <article className="rounded-2xl border border-dashed border-line p-4 text-sm text-muted">Yangi aksiya qo&apos;shish</article>
              </div>
            </div>
          ) : (
            <section className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Tag className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] font-semibold text-ink">Promo-kodlar</div>
                  <div className="text-[12px] text-muted">Mijozlarga chegirma, sovg&apos;a yoki bepul yetkazish bering.</div>
                </div>
                <button
                  onClick={() => {
                    setDraft(blank());
                    setOpen(true);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3 text-[13px] font-semibold text-white hover:bg-primary-hover"
                >
                  <Plus className="size-4" /> Yangi promo-kod
                </button>
              </div>
              <table className="w-full text-left text-[12.5px]">
                <thead className="text-[11px] text-muted">
                  <tr className="border-y border-line">
                    {["Kod", "Turi", "Ishlatilgan", "Muddat", "Holat", "Amallar"].map((head) => (
                      <th key={head} className="px-4 py-2 font-medium">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((promo) => {
                    const meta = typeMeta(promo);
                    const Icon = meta.icon;
                    const pct = Math.min(100, Math.round((promo.used / Math.max(promo.limit, 1)) * 100));
                    return (
                      <tr key={promo.id} className="border-b border-line last:border-0">
                        <td className="px-4 py-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2 py-1 font-semibold text-ink">
                            {promo.code}
                            <button onClick={() => copy(promo.code)} aria-label="Nusxa" className="text-muted hover:text-primary">
                              {copied === promo.code ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
                            </button>
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2">
                            <span className={cn("grid size-7 place-items-center rounded-lg", meta.tone)}>
                              <Icon className="size-3.5" />
                            </span>
                            <span>
                              <span className="block font-medium text-ink">{meta.label}</span>
                              {meta.detail ? <span className="text-[11px] text-muted">{meta.detail}</span> : null}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="w-24">
                            <div className="font-medium text-ink">{promo.used} / {promo.limit}</div>
                            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-2.5 text-body">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="size-3.5 text-muted" />
                            {shortDate(promo.from)} – {shortDate(promo.to)}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={promo.active}
                              onChange={() => {
                                const next = { ...promo, active: !promo.active };
                                upsertPromo(next);
                                setRows((curr) => curr.map((item) => (item.id === promo.id ? next : item)));
                              }}
                            />
                            <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", promo.active ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500")}>
                              {promo.active ? "Faol" : "O'chiq"}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-1 text-slate-500">
                            <button
                              className="grid size-7 place-items-center rounded-lg hover:bg-slate-50"
                              aria-label="Tahrirlash"
                              onClick={() => {
                                setDraft(promo);
                                setOpen(true);
                              }}
                            >
                              <Pencil className="size-3.5" />
                            </button>
                            <button
                              className="grid size-7 place-items-center rounded-lg text-danger hover:bg-red-50"
                              aria-label="O'chirish"
                              onClick={() => {
                                removePromo(promo.id);
                                setRows((curr) => curr.filter((item) => item.id !== promo.id));
                                toast("success", "Promo-kod o'chirildi");
                              }}
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                            <button className="grid size-7 place-items-center rounded-lg hover:bg-slate-50" aria-label="Yana">
                              <MoreHorizontal className="size-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[12px] text-muted">
                <span>Jami: {rows.length} ta promo-kod</span>
                <div className="flex items-center gap-1">
                  <button className="grid size-7 place-items-center rounded-lg border border-line" onClick={() => setPage(1)} aria-label="Oldingi">‹</button>
                  <span className="grid size-7 place-items-center rounded-lg bg-primary text-xs font-semibold text-white">{page}</span>
                  <button className="grid size-7 place-items-center rounded-lg border border-line" onClick={() => setPage(1)} aria-label="Keyingi">›</button>
                </div>
              </div>
            </section>
          )}
        </div>

        {open ? (
          <aside className="flex w-[360px] shrink-0 flex-col border-l border-line bg-white">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary">
                <Tag className="size-4" />
              </span>
              <div className="flex-1 text-[15px] font-semibold text-ink">{draft.id ? "Promo-kodni tahrirlash" : "Yangi promo-kod"}</div>
              <button onClick={() => setOpen(false)} className="grid size-8 place-items-center rounded-lg text-muted hover:bg-slate-50" aria-label="Yopish">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-auto px-4 py-3">
              <label className="block">
                <span className="mb-1 block text-[12px] font-medium text-ink">Kod *</span>
                <div className="flex gap-2">
                  <input
                    value={draft.code}
                    onChange={(event) => setDraft({ ...draft, code: event.target.value.toUpperCase() })}
                    className="h-9 flex-1 rounded-xl border border-line px-3 text-sm font-semibold outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, code: randomCode() })}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-2.5 text-[12px] font-medium text-primary"
                  >
                    <RefreshCw className="size-3.5" /> Tasodifiy yaratish
                  </button>
                </div>
              </label>
              <div>
                <div className="mb-1 text-[12px] font-medium text-ink">Chegirma turi *</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ["foiz", "Foiz", Percent],
                      ["summa", "Summa", Wallet],
                      ["yetkazish", "Bepul yetkazish", Truck],
                    ] as const
                  ).map(([id, label, Icon]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDraft({ ...draft, type: id })}
                      className={cn(
                        "flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl border text-[11px] font-medium",
                        draft.type === id ? "border-primary bg-primary text-white" : "border-line bg-white text-body",
                      )}
                    >
                      <Icon className="size-3.5" />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              {draft.type !== "yetkazish" ? (
                <label className="block">
                  <span className="mb-1 block text-[12px] font-medium text-ink">Chegirma qiymati *</span>
                  <span className="flex h-9 items-center rounded-xl border border-line px-3">
                    <input
                      type="number"
                      value={draft.value}
                      onChange={(event) => setDraft({ ...draft, value: Number(event.target.value) })}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                    <span className="text-sm text-muted">{draft.type === "foiz" ? "%" : "so'm"}</span>
                  </span>
                </label>
              ) : null}
              <label className="block">
                <span className="mb-1 block text-[12px] font-medium text-ink">Eng kam buyurtma summasi</span>
                <span className="flex h-9 items-center rounded-xl border border-line px-3">
                  <input
                    value={draft.minOrder.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}
                    onChange={(event) => setDraft({ ...draft, minOrder: Number(event.target.value.replace(/\s/g, "")) || 0 })}
                    className="w-full bg-transparent text-sm outline-none"
                  />
                  <span className="text-sm text-muted">so&apos;m</span>
                </span>
              </label>
              <label className="block">
                <span className="mb-1 block text-[12px] font-medium text-ink">Necha marta ishlatish mumkin?</span>
                <span className="flex h-9 items-center rounded-xl border border-line px-1">
                  <button type="button" className="grid size-7 place-items-center text-muted" onClick={() => setDraft({ ...draft, limit: Math.max(1, draft.limit - 1) })}>−</button>
                  <input
                    type="number"
                    value={draft.limit}
                    onChange={(event) => setDraft({ ...draft, limit: Number(event.target.value) })}
                    className="w-full bg-transparent text-center text-sm outline-none"
                  />
                  <button type="button" className="grid size-7 place-items-center text-muted" onClick={() => setDraft({ ...draft, limit: draft.limit + 1 })}>+</button>
                </span>
              </label>
              <label className="block">
                <span className="mb-1 block text-[12px] font-medium text-ink">Amal qilish muddati *</span>
                <span className="flex h-9 items-center gap-2 rounded-xl border border-line px-3 text-sm">
                  <Calendar className="size-4 text-muted" />
                  <input
                    value={`${draft.from} – ${draft.to}`}
                    onChange={(event) => {
                      const [from, to] = event.target.value.split("–").map((part) => part.trim());
                      setDraft({ ...draft, from: from || draft.from, to: to || draft.to });
                    }}
                    className="w-full bg-transparent outline-none"
                  />
                </span>
              </label>
              <div className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
                <div>
                  <div className="text-[13px] font-medium text-ink">Faqat yangi mijozlar uchun</div>
                  <div className="text-[11px] text-muted">Bu promo-kod faqat birinchi buyurtma uchun ishlaydi.</div>
                </div>
                <Switch checked={draft.newOnly} onChange={(newOnly) => setDraft({ ...draft, newOnly })} />
              </div>
            </div>
            <div className="border-t border-line p-4">
              <button
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
                onClick={() => {
                  const saved = persist(draft);
                  setDraft(saved);
                  setOpen(true);
                  toast("success", "Promo-kod saqlandi");
                }}
              >
                <Check className="size-4" /> Saqlash
              </button>
            </div>
          </aside>
        ) : null}
      </div>
    </StoreShell>
  );
}
