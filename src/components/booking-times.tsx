"use client";

import { useEffect, useState } from "react";
import { timeProblem, timesOf, addDays, tashkent, weekday, type Booking, type Taken } from "@/lib/booking";
import { cn } from "@/lib/cn";

const DAYS = ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"];
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];
export type When = { date: string; time: string };
export type Book = { rules: Booking; taken: (date: string) => Promise<Taken>; /** Several days at once; fails when there is no connection. */ span?: (from: string, days: number) => Promise<Record<string, Taken>> };
export const whenWords = ({ date, time }: When) => `${Number(date.slice(8))}-${MONTHS[Number(date.slice(5, 7)) - 1]}, soat ${time}`;

/** Day and time of a visit on the live site. Busy and past times cannot be pressed. */
export function BookingTimes({ book, minutes, value, set, main, again }: { book: Book; minutes: number; value: When; set: (value: When) => void; main: React.CSSProperties; /** Changes when the busy times must be read again. */ again: number }) {
  const [clock] = useState(() => tashkent());
  const { rules } = book;
  const free = (date: string, taken: Taken) => timesOf(rules, date).map((time) => ({ time, problem: timeProblem(rules, taken, { date, time, minutes, ...clock }) }));
  const days = Array.from({ length: rules.ahead + 1 }, (_, index) => addDays(clock.today, index)).filter((date) => free(date, []).some((one) => !one.problem));
  const date = value.date || days[0] || "";
  const [busy, setBusy] = useState<{ key: string; taken: Taken }>({ key: "", taken: [] });
  const key = `${date}/${again}`;
  useEffect(() => {
    if (!date) return;
    let live = true;
    void book.taken(date).then((taken) => { if (live) setBusy({ key, taken }); });
    return () => { live = false; };
    // "book" har chizishda yangi, kalit esa faqat kun almashganda o'zgaradi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const times = date ? free(date, busy.key === key ? busy.taken : []).filter((one) => !one.problem || one.problem === "Bu vaqt band") : [];
  if (!days.length) return <p className="rounded-[11px] bg-[#fff3d9] px-4 py-2.5 text-[14.5px] text-[#7a4b00]">Hozircha bo&apos;sh kun yo&apos;q. Telefon orqali yoziling.</p>;
  return (
    <div className="min-w-0">
      <div className="mb-2 text-[15px] font-semibold">Kun</div>
      <div role="group" aria-label="Kun" className="side-scroll -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {days.map((day) => <button key={day} type="button" data-day={day} aria-pressed={day === date} onClick={() => set({ date: day, time: "" })} className="h-[58px] w-[66px] shrink-0 rounded-[12px] border border-[#cfd6e4] text-center leading-tight" style={day === date ? main : undefined}><span className="block text-[13px]">{day === clock.today ? "Bugun" : DAYS[weekday(day)]}</span><b className="text-[15px]">{Number(day.slice(8))}-{MONTHS[Number(day.slice(5, 7)) - 1]}</b></button>)}
      </div>
      <div className="mb-2 mt-2 text-[15px] font-semibold">Vaqt</div>
      <div role="group" aria-label="Vaqt" aria-busy={busy.key !== key} className={cn("grid grid-cols-5 gap-2 max-[380px]:grid-cols-4", busy.key !== key && "opacity-50")}>
        {times.map(({ time, problem }) => <button key={time} type="button" data-time={time} disabled={Boolean(problem) || busy.key !== key} title={problem || undefined} aria-pressed={value.time === time} onClick={() => set({ date, time })} className="h-[42px] rounded-[11px] border border-[#cfd6e4] text-[15px] font-semibold disabled:border-transparent disabled:bg-[#f1f2f5] disabled:text-[#8a91a3] disabled:line-through" style={value.time === time ? main : undefined}>{time}</button>)}
      </div>
    </div>
  );
}
