"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUp, BellRing, Building2, CalendarCheck, CalendarDays, CalendarPlus, Check, ChevronLeft, ChevronRight, ClipboardList, Coins, Globe, Layers, Plus, Stethoscope, Trash2, UserPlus, Users, X, Zap } from "lucide-react";
import { Avatar, Card, Pill, SampleOffer, Tooth, doctorName, useClinicData, useOpenVisit, type ClinicData, type Glyph, type Patient, useMoney } from "./clinic-kit";
import { TeethChart, TeethLegend } from "./clinic-teeth";
import { useApp } from "@/lib/data/store";
import { useSite } from "@/lib/own";
import { useWizard } from "@/lib/wizard";
import { cn } from "@/lib/cn";
import { dayText, lookKey, VISIT_LOOK, type Task } from "@/lib/clinic";
import { clock, dateOf, isoOf, mins, nameOf, shift, type Visit } from "@/lib/salon";

const live = (visit: Visit) => visit.state !== "bekor" && visit.state !== "kelmadi";
const spaced = (value: number) => value.toLocaleString("ru-RU").replace(/\u00a0/g, " ");
const SHORT = ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"];
const COLORS = ["#1d6cf0", "#14b8a6", "#a855f7", "#f97316", "#facc15", "#cbd5e1"];

/** "+25%" against the same day a week ago; nothing when there is nothing to compare with. */
function Trend({ now, before, invert }: { now: number; before: number; invert?: boolean }) {
  if (!before) return null;
  const change = Math.round(((now - before) / before) * 100);
  const good = invert ? change <= 0 : change >= 0;
  const Arrow = change >= 0 ? ArrowUp : ArrowDown;
  return <span className={cn("inline-flex h-[26px] shrink-0 items-center gap-[3px] rounded-full px-[9px] text-[13px] font-semibold max-md:h-[22px] max-md:px-[7px] max-md:text-[11.5px]", good ? "bg-[#e4f7e8] text-[#15803d]" : "bg-[#ffe9ec] text-[#e11d48]")}>{change > 0 ? "+" : change < 0 ? "−" : ""}{Math.abs(change)}%<Arrow className="size-[14px]" strokeWidth={2.4} /></span>;
}

function Big({ icon: Icon, tone, label, value, trend, href }: { icon: Glyph; tone: string; label: string; value: string; trend?: React.ReactNode; href: string }) {
  return (
    <Link href={href} className="flex min-h-[90px] min-w-0 items-center gap-[14px] rounded-[16px] border border-[#eef1f7] bg-white p-[14px] shadow-[0_4px_20px_rgba(20,40,90,.05)] hover:border-[#d6e4ff] max-md:min-h-[78px] max-md:gap-[9px] max-md:p-[10px]">
      <span className={cn("grid size-[54px] shrink-0 place-items-center rounded-[14px] max-md:size-[40px] max-md:rounded-[11px]", tone)}><Icon className="size-[28px] max-md:size-[22px]" strokeWidth={1.8} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-medium leading-[1.25] text-[#2c3350] max-md:text-[13px]">{label}</span>
        <span className="flex flex-wrap items-center gap-x-[10px] gap-y-[2px] max-md:gap-x-[6px]"><b className={cn("font-bold tracking-[-0.03em] text-ink", value.length > 9 ? "text-[21px] max-md:text-[15px]" : "text-[25px] max-md:text-[20px]")}>{value}</b>{trend}</span>
      </span>
    </Link>
  );
}

function Head({ icon: Icon, title, href, link, children }: { icon: Glyph; title: string; href?: string; link?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-[12px] flex items-center gap-[10px]">
      <Icon className="size-[24px] shrink-0 text-[#0060FF]" strokeWidth={1.8} />
      <h2 className="min-w-0 flex-1 truncate text-[18px] font-bold tracking-[-0.025em]">{title}</h2>
      {children}
      {href ? <Link href={href} className="flex shrink-0 items-center gap-[3px] text-[14px] font-medium text-[#0060FF] hover:underline">{link}<ChevronRight className="size-[16px]" /></Link> : null}
    </div>
  );
}

/** Today's visits in order: done ones get a tick, the first one still ahead is "Keyingi". */
function Schedule({ data, iso, list }: { data: ClinicData; iso: string; list: Visit[] }) {
  const openVisit = useOpenVisit();
  const now = new Date();
  const at = iso === data.today ? now.getHours() * 60 + now.getMinutes() : iso < data.today ? 24 * 60 : -1;
  const next = list.find((visit) => visit.state === "kutilmoqda" && !visit.fresh && mins(visit.time) + visit.minutes > at);
  return (
    <Card className="min-w-0 p-[16px]">
      <Head icon={CalendarDays} title={iso === data.today ? "Bugungi qabul jadvali" : `${dayText(iso).split(",")[0]} qabul jadvali`} href={`/kabinet/kalendar?kun=${iso}`} link="Barchasi" />
      {list.length ? (
        <ol className="relative">
          <span aria-hidden className="absolute bottom-[22px] left-[5px] top-[22px] w-[2px] bg-[#e8edf7]" />
          {list.slice(0, 6).map((visit) => {
            const key = lookKey(visit);
            const upcoming = visit === next;
            const later = visit.state === "kutilmoqda" && !visit.fresh && next && mins(visit.time) > mins(next.time) + 120;
            const pill = key === "keldi" ? null : upcoming ? ["Keyingi", "bg-[#dbe8ff] text-[#0b5be0]"] : key === "kutilmoqda" && later ? ["Rejalashtirilgan", "bg-[#f1f3f7] text-[#3a4160]"] : [VISIT_LOOK[key][0], VISIT_LOOK[key][1]];
            return (
              <li key={visit.id}>
                <button type="button" onClick={() => openVisit({ edit: visit })} className={cn("relative flex w-full items-center gap-[11px] rounded-[12px] py-[8px] pl-[24px] pr-[8px] text-left hover:bg-[#f6f9ff]", upcoming && "bg-[#eaf2ff] hover:bg-[#e3edff]")}>
                  <span aria-hidden className={cn("absolute left-[1px] size-[10px] rounded-full border-2 border-white", key === "keldi" ? "bg-[#22c55e]" : upcoming ? "bg-[#0060FF]" : key === "kutilmoqda" ? "bg-[#14b8d4]" : "bg-[#b6bdcc]")} />
                  <b className={cn("w-[46px] shrink-0 text-[15.5px] font-semibold", upcoming && "text-[#0060FF]")}>{visit.time}</b>
                  <Avatar name={visit.name} size={38} />
                  <span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[14.5px] font-semibold">{visit.name}</b><span className="block truncate text-[13px] text-[#4a5272]">{nameOf(visit)}</span></span>
                  {pill ? <Pill text={pill[0]} className={cn("h-[26px] px-[10px] text-[12.5px]", pill[1])} /> : <span className="grid size-[28px] shrink-0 place-items-center rounded-full bg-[#e4f7e8] text-[#16a34a]"><Check className="size-[17px]" strokeWidth={2.6} /></span>}
                </button>
              </li>
            );
          })}
        </ol>
      ) : <p className="py-[34px] text-center text-[14.5px] text-muted">Bu kunga qabul yo&apos;q.<button type="button" onClick={() => openVisit({ date: iso })} className="mt-[10px] block w-full font-semibold text-[#0060FF]">+ Qabul qo&apos;shish</button></p>}
      {list.length > 6 ? <Link href={`/kabinet/kalendar?kun=${iso}`} className="mt-[6px] block text-center text-[14px] font-medium text-[#0060FF]">Yana {list.length - 6} ta qabul</Link> : null}
    </Card>
  );
}

/** Visits per day of one week as bars; a press on a day opens it in Uchrashuvlar. */
function Week({ data, iso }: { data: ClinicData; iso: string }) {
  // Seven days from the chosen one: on a Sunday the week ahead matters, not the one that is over.
  const [monday, setMonday] = useState(iso);
  const days = Array.from({ length: 7 }, (_, index) => shift(monday, index));
  const counts = days.map((day) => data.visits.filter((visit) => visit.date === day && live(visit)).length);
  const top = Math.max(4, ...counts);
  const end = days[6];
  const range = monday.slice(5, 7) === end.slice(5, 7) ? `${Number(monday.slice(8))} – ${dayText(end)}` : `${dayText(monday).split(",")[0]} – ${dayText(end)}`;
  return (
    <Card className="flex min-w-0 flex-col p-[16px]">
      <Head icon={CalendarCheck} title={monday === data.today ? "Keyingi 7 kun" : "7 kunlik qabul jadvali"} />
      <div className="flex items-center gap-[8px]">
        <button type="button" aria-label="Oldingi hafta" onClick={() => setMonday(shift(monday, -7))} className="grid size-[34px] place-items-center rounded-[10px] hover:bg-[#f2f5fb]"><ChevronLeft className="size-[20px]" /></button>
        <b className="flex-1 text-center text-[15.5px] font-semibold">{range}</b>
        <button type="button" aria-label="Keyingi hafta" onClick={() => setMonday(shift(monday, 7))} className="grid size-[34px] place-items-center rounded-[10px] hover:bg-[#f2f5fb]"><ChevronRight className="size-[20px]" /></button>
      </div>
      <div className="mt-[10px] grid grid-cols-7 gap-[4px] rounded-[12px] bg-[#f6f8fc] p-[4px]">
        {days.map((day) => <Link key={day} href={`/kabinet/kalendar?kun=${day}`} className={cn("rounded-[9px] py-[5px] text-center text-[12.5px] leading-[1.25]", day === data.today ? "bg-[#0060FF] text-white" : "text-[#2c3350] hover:bg-white")}>{SHORT[dateOf(day).getDay()]}<b className="block text-[14px] font-semibold">{Number(day.slice(8))}</b></Link>)}
      </div>
      <div className="mt-[14px] grid min-h-[160px] flex-1 grid-cols-7 items-end gap-[8px] px-[2px]">
        {counts.map((count, index) => (
          <Link key={days[index]} href={`/kabinet/kalendar?kun=${days[index]}`} aria-label={`${dayText(days[index])}: ${count} ta qabul`} className="flex h-full flex-col justify-end">
            <span className={cn("block rounded-[7px] transition-[height]", days[index] === data.today ? "bg-[#7aa9ff]" : "bg-[#a9c6ff] hover:bg-[#8db5ff]")} style={{ height: `${Math.max(6, (count / top) * 100)}%` }} />
          </Link>
        ))}
      </div>
      <div className="mt-[8px] grid grid-cols-7 gap-[8px] text-center text-[15px] font-semibold">{counts.map((count, index) => <span key={days[index]}>{count}</span>)}</div>
    </Card>
  );
}

/** What the clinic did in the chosen days, by service category. */
function Shares({ data }: { data: ClinicData }) {
  const [days, setDays] = useState(30);
  const from = shift(data.today, -days);
  const byName = new Map(data.services.map((service) => [service.name, service.category.trim() || "Boshqa"]));
  const counts = new Map<string, number>();
  let total = 0;
  for (const visit of data.visits) {
    if (!live(visit) || !visit.date || visit.date < from || visit.date > data.today) continue;
    for (const part of visit.parts.length ? visit.parts : [{ name: "" }]) {
      const name = byName.get(part.name) ?? "Boshqa";
      counts.set(name, (counts.get(name) ?? 0) + 1);
      total += 1;
    }
  }
  const sorted = [...counts].filter(([name]) => name !== "Boshqa").sort((a, b) => b[1] - a[1]);
  const rows = [...sorted.slice(0, 5), ["Boshqa", (counts.get("Boshqa") ?? 0) + sorted.slice(5).reduce((sum, [, count]) => sum + count, 0)] as [string, number]].filter(([, count]) => count > 0);
  const radius = 54;
  const length = 2 * Math.PI * radius;
  let offset = 0;
  return (
    <Card className="@container min-w-0 p-[16px]">
      <Head icon={Tooth} title="Klinika ko'rsatkichlari" />
      <div className="flex justify-end">
        <label className="relative">
          <select aria-label="Davr" value={days} onChange={(event) => setDays(Number(event.target.value))} className="h-[36px] cursor-pointer appearance-none rounded-[10px] border border-[#e3e8f2] bg-white pl-[12px] pr-[32px] text-[14px] font-medium outline-none focus:border-[#0060FF]">
            <option value={7}>So&apos;nggi 7 kun</option><option value={30}>So&apos;nggi 30 kun</option><option value={90}>So&apos;nggi 90 kun</option>
          </select>
          <span aria-hidden className="pointer-events-none absolute right-[13px] top-[12px] size-[7px] rotate-45 border-b-2 border-r-2 border-ink" />
        </label>
      </div>
      {total ? (
        <div className="mt-[8px] flex flex-col items-center gap-[14px] @min-[330px]:flex-row">
          <svg viewBox="0 0 140 140" className="size-[148px] shrink-0 -rotate-90" role="img" aria-label={`${total} ta davolash`}>
            {rows.map(([name, count], index) => {
              const part = (count / total) * length;
              const circle = <circle key={name} cx={70} cy={70} r={radius} fill="none" stroke={name === "Boshqa" ? COLORS[5] : COLORS[index]} strokeWidth={24} strokeDasharray={`${Math.max(0, part - 2)} ${length}`} strokeDashoffset={-offset} />;
              offset += part;
              return circle;
            })}
            <g className="rotate-90 [transform-origin:70px_70px]"><text x={70} y={70} textAnchor="middle" className="fill-ink text-[22px] font-bold">{spaced(total)}</text><text x={70} y={88} textAnchor="middle" className="fill-[#4a5272] text-[12px]">davolash</text></g>
          </svg>
          <ul className="w-full min-w-0 flex-1 space-y-[9px] text-[14px]">
            {rows.map(([name, count], index) => <li key={name} className="flex items-center gap-[9px]"><span className="size-[11px] shrink-0 rounded-full" style={{ background: name === "Boshqa" ? COLORS[5] : COLORS[index] }} /><span className="min-w-0 flex-1 truncate">{name}</span><b className="font-semibold">{Math.round((count / total) * 100)}%</b></li>)}
          </ul>
        </div>
      ) : <p className="py-[40px] text-center text-[14.5px] text-muted">Bu davrda qabul bo&apos;lmagan.</p>}
    </Card>
  );
}

function ClinicCard({ data, patients }: { data: ClinicData; patients: number }) {
  const { sections, published } = useApp();
  const site = useSite();
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  const row = (Icon: typeof Users, text: string, value: number) => <li className="flex items-center gap-[12px] py-[7px] text-[14.5px]"><Icon className="size-[19px] text-[#2c3350]" strokeWidth={1.8} /><span className="flex-1">{text}</span><b className="font-semibold">{spaced(value)}</b></li>;
  return (
    <Card className="p-[16px]">
      <div className="flex items-start gap-[12px]">
        <Link href="/kabinet/sozlamalar" className="grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-[14px] bg-[#e8f1ff] text-[#0060FF]">{logo ? <img src={logo} alt="" className="size-full object-contain p-2" /> : <Building2 className="size-[36px]" strokeWidth={1.6} />}</Link>
        <div className="min-w-0 flex-1 pt-[2px]">
          <span className={cn("float-right ml-2 rounded-full px-[10px] py-[2px] text-[12.5px] font-semibold", published ? "bg-[#e4f7e8] text-[#15803d]" : "bg-[#fff0df] text-[#c2570c]")}>{published ? "Faol" : "Qoralama"}</span>
          <b className="block text-[17px] font-bold leading-[1.25] tracking-[-0.02em]">{site.name}</b>
          <span className="text-[13.5px] text-[#4a5272]">{data.settings.kind}</span>
        </div>
      </div>
      <ul className="mt-[10px] divide-y divide-[#f0f2f7]">
        {row(Stethoscope, "Shifokorlar", 1)}
        {row(Layers, "Xizmatlar", data.services.filter((one) => one.active).length)}
        {row(Users, "Jami bemorlar", patients)}
      </ul>
    </Card>
  );
}

/** The doctor's own to-do list for the day; kept on this device. */
function Tasks({ data }: { data: ClinicData }) {
  const [text, setText] = useState("");
  const tasks = data.clinic.tasks;
  const open = tasks.filter((task) => !task.done).length;
  const add = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    data.setTasks([...tasks, { id: `vazifa-${Date.now().toString(36)}`, text: text.trim().slice(0, 120), done: false, day: data.today } satisfies Task]);
    setText("");
  };
  return (
    <Card className="p-[16px]">
      <Head icon={ClipboardList} title="Bugungi vazifalar"><span className="rounded-full bg-[#e8f1ff] px-[9px] py-[1px] text-[13px] font-semibold text-[#0060FF]">{open} ta</span></Head>
      <ul className="space-y-[2px]">
        {tasks.map((task) => (
          <li key={task.id} className="group flex items-center gap-[10px] rounded-[9px] py-[5px] pr-[2px]">
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-[10px] text-[14.5px]">
              <input type="checkbox" checked={task.done} onChange={(event) => data.setTasks(tasks.map((one) => (one.id === task.id ? { ...one, done: event.target.checked } : one)))} className="peer sr-only" />
              <span className={cn("grid size-[21px] shrink-0 place-items-center rounded-[6px] border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-[#0060FF]/40", task.done ? "border-[#22c55e] bg-[#22c55e] text-white" : "border-[#cfd5e2] bg-white")}>{task.done ? <Check className="size-[14px]" strokeWidth={3} /> : null}</span>
              <span className={cn("min-w-0 flex-1", task.done && "text-[#6b7290] line-through decoration-[#b6bdcc]")}>{task.text}</span>
            </label>
            <button type="button" aria-label={`${task.text}: o'chirish`} onClick={() => data.setTasks(tasks.filter((one) => one.id !== task.id))} className="grid size-[28px] shrink-0 place-items-center rounded-full text-[#8a91a8] opacity-0 hover:bg-[#fff3f5] hover:text-[#d61f3a] focus:opacity-100 group-hover:opacity-100 max-md:opacity-100"><X className="size-[16px]" /></button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="mt-[8px] flex gap-[8px]">
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Yangi vazifa..." aria-label="Yangi vazifa" className="h-[38px] min-w-0 flex-1 rounded-[10px] border border-[#e3e8f2] px-[11px] text-[14px] outline-none focus:border-[#0060FF]" />
        <button type="submit" aria-label="Vazifa qo'shish" className="grid size-[38px] shrink-0 place-items-center rounded-[10px] bg-[#e8f1ff] text-[#0060FF] hover:bg-[#dbe8ff]"><Plus className="size-[19px]" /></button>
      </form>
      {tasks.some((task) => task.done) ? <button type="button" onClick={() => data.setTasks(tasks.filter((task) => !task.done))} className="mt-[8px] flex items-center gap-[6px] text-[13px] font-medium text-[#4a5272] hover:text-[#d61f3a]"><Trash2 className="size-[14px]" /> Bajarilganlarni tozalash</button> : null}
    </Card>
  );
}

/** The chart of the patient who is next today, marked on the spot. */
function QuickTeeth({ data, patient }: { data: ClinicData; patient?: Patient }) {
  return (
    <Card className="min-w-0 p-[16px]">
      <Head icon={Tooth} title="Tish xaritasi (tezkor)" href={patient ? `/kabinet/mijozlar?bemor=${encodeURIComponent(patient.phone)}&bolim=tish` : undefined} link="Bemorni ochish" />
      {patient ? (
        <>
          <p className="-mt-[6px] mb-[10px] text-[13.5px] text-[#4a5272]">{patient.name} · tishni bosib belgilang</p>
          <TeethChart teeth={patient.card.teeth ?? {}} set={(number, mark) => { const teeth = { ...patient.card.teeth }; if (mark) teeth[number] = mark; else delete teeth[number]; data.notePatient(patient.phone, { teeth }); }} />
          <TeethLegend className="mt-[14px]" />
        </>
      ) : <p className="py-[40px] text-center text-[14.5px] text-muted">Bugun qabulga yozilgan bemor bo&apos;lsa, uning tish xaritasi shu yerda ochiladi.</p>}
    </Card>
  );
}

function Recent({ data }: { data: ClinicData }) {
  const cash = useMoney();
  const list = [...data.visits].filter((visit) => visit.made && visit.made.slice(0, 10) <= data.today).sort((a, b) => b.made.localeCompare(a.made)).slice(0, 4);
  const what = (visit: Visit) => visit.fresh ? "Saytdan qabulga yozildi" : visit.state === "keldi" ? `Qabul bajarildi${visit.price ? ` (${cash(visit.price)})` : ""}` : visit.state === "bekor" ? "Uchrashuv bekor qilindi" : visit.state === "kelmadi" ? "Qabulga kelmadi" : `Qabulga yozildi: ${dayText(visit.date).split(",")[0]}, ${visit.time}`;
  return (
    <Card className="min-w-0 p-[16px]">
      <Head icon={Users} title="So'nggi faol bemorlar" href="/kabinet/mijozlar" link="Barchasi" />
      <ul className="divide-y divide-[#f0f2f7]">
        {list.map((visit) => {
          const when = new Date(visit.made);
          return (
            <li key={visit.id}><Link href={`/kabinet/mijozlar?bemor=${encodeURIComponent(visit.phone)}`} className="flex items-center gap-[12px] py-[10px] hover:bg-[#f8faff]">
              <Avatar name={visit.name} size={44} />
              <span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[15px] font-semibold">{visit.name}</b><span className="block truncate text-[13.5px] text-[#4a5272]">{what(visit)}</span></span>
              <span className="shrink-0 self-start pt-[3px] text-[13px] text-[#4a5272]">{isoOf(when) === data.today ? clock(when.getHours() * 60 + when.getMinutes()) : dayText(isoOf(when)).split(",")[0]}</span>
            </Link></li>
          );
        })}
      </ul>
      {!list.length ? <p className="py-[30px] text-center text-[14.5px] text-muted">Hali faollik yo&apos;q.</p> : null}
    </Card>
  );
}

function Quick() {
  const openVisit = useOpenVisit();
  const item = "flex h-[46px] w-full items-center gap-[12px] rounded-[11px] border border-[#e6eaf3] bg-white px-[14px] text-left text-[14.5px] font-medium hover:border-[#0060FF] hover:bg-[#f6f9ff]";
  return (
    <Card className="min-w-0 p-[16px]">
      <Head icon={Zap} title="Tezkor amallar" />
      <div className="space-y-[9px]">
        <Link href="/kabinet/mijozlar?yangi=1" className={item}><UserPlus className="size-[20px] text-[#0060FF]" strokeWidth={1.8} />Yangi bemor qo&apos;shish</Link>
        <button type="button" onClick={() => openVisit({})} className={item}><CalendarPlus className="size-[20px] text-[#0060FF]" strokeWidth={1.8} />Qabul qo&apos;shish</button>
        <Link href="/kabinet/menyu?yangi=1" className={item}><Layers className="size-[20px] text-[#0060FF]" strokeWidth={1.8} />Xizmat qo&apos;shish</Link>
        <Link href="/kabinet/kalendar?tab=yangi" className={item}><Coins className="size-[20px] text-[#0060FF]" strokeWidth={1.8} />Saytdan kelgan yozilishlar</Link>
        <Link href="/kabinet/sozlamalar?bolim=xabar" className={item}><BellRing className="size-[20px] text-[#0060FF]" strokeWidth={1.8} />Eslatmalarni sozlash</Link>
      </div>
    </Card>
  );
}

/** The site's booking, where patients come from; opens the live site. */
function SitePromo() {
  const { published, slug, activeSiteId } = useApp();
  const wiz = useWizard();
  // Sayt yaratish oqimida qilingan sayt o'sha oqimning nashr sahifasida chiqadi, boshqasi Studio'dagi chop etish oynasida.
  const publishAt = wiz.created?.siteId === activeSiteId ? "/boshlash/nashr" : "/studio/chop-etish";
  return (
    <section className="relative flex min-h-[200px] flex-col overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,#0a5cff_0%,#0043c9_100%)] p-[20px] text-white shadow-[0_10px_28px_rgba(0,80,230,.28)]">
      <Tooth className="pointer-events-none absolute -bottom-[18px] -right-[14px] size-[150px] text-white/20" strokeWidth={1.2} />
      <h2 className="text-[20px] font-bold tracking-[-0.02em]">Onlayn yozilish</h2>
      <p className="mt-[6px] max-w-[230px] text-[14px] leading-[1.45] text-white/90">Bemorlar saytingizdan vaqt tanlab yoziladi va shu panelda darhol ko&apos;rinadi.</p>
      {published && slug ? <a href={`/s/${slug}`} target="_blank" rel="noreferrer" className="mt-auto inline-flex h-[44px] w-max items-center gap-[8px] rounded-[11px] bg-white px-[18px] text-[15px] font-semibold text-[#0050e6]"><Globe className="size-[18px]" />Saytni ochish<ArrowRight className="size-[17px]" /></a>
        : <Link href={publishAt} className="mt-auto inline-flex h-[44px] w-max items-center gap-[8px] rounded-[11px] bg-white px-[18px] text-[15px] font-semibold text-[#0050e6]">Saytni internetga chiqarish<ArrowRight className="size-[17px]" /></Link>}
    </section>
  );
}

/** Bosh sahifa: how the clinic's day looks, with everything a click away. */
export function ClinicHome() {
  const cash = useMoney();
  const data = useClinicData();
  const { account } = useApp();
  const [iso, setIso] = useState(data.today);
  const { visits, patients, today } = data;
  const day = useMemo(() => visits.filter((visit) => visit.date === iso && visit.time).sort((a, b) => a.time.localeCompare(b.time)), [visits, iso]);
  const fresh = visits.filter((visit) => visit.fresh).length;
  const weekAgo = shift(iso, -7);
  const count = (date: string) => visits.filter((visit) => visit.date === date && live(visit)).length;
  const income = (date: string) => visits.filter((visit) => visit.date === date && visit.state === "keldi").reduce((sum, visit) => sum + visit.price, 0);
  const month = shift(today, -30);
  const before = patients.filter((one) => (one.list.filter((visit) => visit.date).at(-1)?.date || one.added.slice(0, 10)) < month).length;
  const treating = patients.filter((one) => one.state === "davolanmoqda" || one.state === "reja").length;
  const recall = patients.filter((one) => !one.next && (one.state === "nazorat" || (one.last && one.last.date < shift(today, -180)))).length;
  const next = day.find((visit) => visit.state === "kutilmoqda" && !visit.fresh && (iso !== today || mins(visit.time) + visit.minutes > new Date().getHours() * 60 + new Date().getMinutes()));
  const chartFor = patients.find((one) => one.phone === next?.phone) ?? patients.find((one) => one.phone === day.at(-1)?.phone) ?? patients[0];
  const name = doctorName(data) || account.name.trim();
  return (
    <>
      <header className="flex flex-wrap items-end gap-x-4 gap-y-3">
        <div className="mr-auto min-w-0">
          <h1 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] max-md:text-[25px]">Xush kelibsiz{name ? `, ${name}` : ""}! <span aria-hidden>👋</span></h1>
        </div>
        <label className="relative flex h-[48px] items-center gap-[10px] rounded-[12px] border border-[#e3e8f2] bg-white pl-[14px] pr-[38px] text-[15.5px] font-medium max-md:hidden">
          <CalendarDays className="size-[21px]" strokeWidth={1.8} />{iso === today ? "Bugun, " : ""}{dayText(iso)}
          <span aria-hidden className="pointer-events-none absolute right-[16px] top-[18px] size-[8px] rotate-45 border-b-2 border-r-2 border-ink" />
          <input type="date" aria-label="Kun" value={iso} onChange={(event) => setIso(event.target.value || today)} className="absolute inset-0 cursor-pointer opacity-0" />
        </label>
      </header>
      {!visits.length && !data.sample ? <SampleOffer text="Hali qabul yo'q. Saytdan yozilganlar va siz kiritganlar shu yerda yig'iladi. Panel to'lganda qanday ko'rinishini namuna bilan ko'ring." /> : null}
      {fresh ? <Link href="/kabinet/kalendar?tab=yangi" data-fresh className="mt-[14px] flex items-center gap-3 rounded-[14px] border border-[#bfd6ff] bg-[#eaf2ff] px-4 py-3 text-[15.5px] hover:bg-[#dfebff]"><CalendarCheck className="size-[22px] shrink-0 text-[#0060FF]" /><span className="flex-1"><b className="font-semibold">Saytdan {fresh} ta yangi yozilish keldi.</b> Ko&apos;rib, tasdiqlang.</span><ArrowRight className="size-[19px] shrink-0 text-[#0050e6]" /></Link> : null}
      <div className="mt-[16px] grid grid-cols-2 gap-[12px] lg:grid-cols-3 xl:grid-cols-[1fr_1fr_1.32fr_1fr_1fr]">
        <Big icon={Users} tone="bg-[#e8f1ff] text-[#0060FF]" label={iso === today ? "Bugungi qabullar" : "Qabullar"} value={String(count(iso))} trend={<Trend now={count(iso)} before={count(weekAgo)} />} href={`/kabinet/kalendar?kun=${iso}`} />
        <Big icon={CalendarCheck} tone="bg-[#e8f1ff] text-[#0060FF]" label="Jami bemorlar" value={spaced(patients.length)} trend={<Trend now={patients.length} before={before} />} href="/kabinet/mijozlar" />
        <Big icon={Coins} tone="bg-[#fff3dc] text-[#f0a400]" label={iso === today ? "Bugungi tushum" : "Tushum"} value={cash(income(iso))} trend={<Trend now={income(iso)} before={income(weekAgo)} />} href={`/kabinet/kalendar?kun=${iso}`} />
        <Big icon={Tooth} tone="bg-[#e8f1ff] text-[#0060FF]" label="Davolashlar (aktiv)" value={spaced(treating)} href="/kabinet/mijozlar" />
        <span className="max-lg:hidden [&>a]:h-full"><Big icon={CalendarDays} tone="bg-[#ffe9ec] text-[#e11d48]" label="Qayta chaqirish" value={spaced(recall)} href="/kabinet/mijozlar" /></span>
      </div>
      <div className="mt-[16px] grid gap-[16px] md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-[1.12fr_1fr_1.1fr_0.92fr]">
        <Schedule data={data} iso={iso} list={day} />
        <span className="contents max-md:hidden">
          <Week key={iso} data={data} iso={iso} />
          <Shares data={data} />
          <div className="grid gap-[16px] xl:max-2xl:col-span-3 xl:max-2xl:grid-cols-2 2xl:content-start">
            <ClinicCard data={data} patients={patients.length} />
            <Tasks data={data} />
          </div>
        </span>
      </div>
      <div className="mt-[16px] grid gap-[16px] max-md:hidden md:grid-cols-2 2xl:grid-cols-[1.42fr_0.95fr_0.72fr_0.82fr]">
        <QuickTeeth data={data} patient={chartFor} />
        <Recent data={data} />
        <Quick />
        <SitePromo />
      </div>
      <div className="mt-[16px] md:hidden"><Tasks data={data} /></div>
    </>
  );
}
