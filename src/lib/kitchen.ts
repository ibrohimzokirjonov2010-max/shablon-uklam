/** The kitchen screen's notes on this device (localStorage). */

/** What the kitchen marks on this device: when cooking started and ended, and which dishes are done. */
export type Mark = { start?: number; ready?: number; done?: number[]; /** Ready and packed: waits for the courier or the guest. */ packed?: boolean };
export type Kitchen = { marks: Record<string, Mark>; target: number; sound: boolean };
const KEY = "saytstudio-oshxona-v1";
export const EMPTY: Kitchen = { marks: {}, target: 15, sound: true };
let cache: [string | null, Kitchen] = [null, EMPTY];

export function readKitchen(): Kitchen {
  const raw = window.localStorage.getItem(KEY);
  if (raw === cache[0]) return cache[1];
  let value = EMPTY;
  try { value = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<Kitchen>) } : EMPTY; } catch { value = EMPTY; }
  cache = [raw, value];
  return value;
}
export function writeKitchen(next: Kitchen) {
  // Old marks of long-finished orders are dropped so the note stays small.
  const week = Date.now() - 7 * 86_400_000;
  const marks = Object.fromEntries(Object.entries(next.marks).filter(([, mark]) => (mark.ready ?? mark.start ?? Date.now()) > week));
  window.localStorage.setItem(KEY, JSON.stringify({ ...next, marks }));
  window.dispatchEvent(new Event(KEY));
}
export function subscribe(callback: () => void) {
  window.addEventListener(KEY, callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener(KEY, callback); window.removeEventListener("storage", callback); };
}

/** Notes when cooking started or ended, from whichever screen it was pressed. The first press counts. */
export function markKitchen(id: string, step: "start" | "ready") {
  const kitchen = readKitchen();
  writeKitchen({ ...kitchen, marks: { ...kitchen.marks, [id]: { [step]: Date.now(), ...kitchen.marks[id] } } });
}
