"use client";

import { deviceStore, guestStore, type Guest } from "@/lib/device";
import { SAMPLE } from "@/lib/sample";
import { sampleStore } from "@/lib/team";
import { DAY, EMPTY, SOURCES, clock, isoOf, minutesOf, priceNow, salonStore, shift, type Client, type Visit } from "@/lib/salon";
import type { Product } from "@/lib/data/types";

/**
 * The doctor's cabinet. Visits and patients come from the same records as the salon
 * (bookings from the site and visits the doctor writes in); this file keeps what only a clinic needs.
 */
export type PatientState = "faol" | "davolanmoqda" | "reja" | "nazorat";
export const PATIENT_STATES: [PatientState, string, string][] = [
  ["faol", "Faol", "bg-[#e4f7e8] text-[#15803d]"],
  ["davolanmoqda", "Davolanmoqda", "bg-[#e3eeff] text-[#1d5fd6]"],
  ["reja", "Reja bor", "bg-[#fff0df] text-[#c2570c]"],
  ["nazorat", "Nazorat", "bg-[#efe9ff] text-[#6d3fd0]"],
];
/** What the doctor writes about a patient besides the name and contacts. */
export type PatientNote = { state?: PatientState; allergy?: string; plan?: string; teeth?: Record<string, ToothMark> };
/** What the doctor marks on one tooth of the FDI chart. */
export type ToothMark = "davolanmoqda" | "endo" | "implant" | "krona" | "plomba" | "yoq";
export const TOOTH_MARKS: [ToothMark, string, string][] = [
  ["davolanmoqda", "Davolanmoqda", "#1d6cf0"],
  ["endo", "Endo qilingan", "#ef3b4d"],
  ["implant", "Implant", "#6b7280"],
  ["krona", "Krona", "#f5a524"],
  ["plomba", "Plomba", "#7cc4f5"],
  ["yoq", "Olingan", "#c7ccd8"],
];
/** FDI numbers as a dentist reads them: the patient's right side first. */
export const UPPER = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
export const LOWER = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
export type Task = { id: string; text: string; done: boolean; day: string };
export type ClinicSettings = {
  kind: string; about: string; doctor: string; job: string; photo: string;
  lunch: boolean; lunchFrom: string; lunchTo: string;
  /** Length of a new visit when the service gives none. */
  minutes: number;
  /** The doctor's own card: position, years of work, contacts, a short story and what they treat. */
  position: string; years: string; phone: string; email: string; bio: string; skills: string[];
  showDoctor: boolean; mainDoctor: boolean;
};
export type Clinic = { patients: Record<string, PatientNote>; settings: ClinicSettings; tasks: Task[] };
export const POSITIONS = ["Bosh shifokor", "Shifokor", "Klinika rahbari", "Yordamchi shifokor", "Administrator"];
export const SPECIALTIES = ["Stomatolog", "Stomatolog-terapevt", "Stomatolog-ortoped", "Ortodont", "Jarroh-stomatolog", "Implantolog", "Endodontist", "Gigiyenist", "Bolalar stomatologi", "Shifokor"];
export const KINDS = ["Stomatologiya klinikasi", "Ko'p tarmoqli klinika", "Xususiy shifokor", "Diagnostika markazi", "Bolalar klinikasi", "Kosmetologiya klinikasi"];
export const BLANK: Clinic = {
  patients: {},
  settings: { kind: KINDS[0], about: "", doctor: "", job: "Shifokor", photo: "", lunch: true, lunchFrom: "13:00", lunchTo: "14:00", minutes: 30, position: "Bosh shifokor", years: "", phone: "", email: "", bio: "", skills: [], showDoctor: true, mainDoctor: true },
  tasks: [],
};
export const clinicStore = deviceStore<Record<string, Clinic>>("saytstudio-klinika-v1", {});
export const clinicOf = (all: Record<string, Clinic>, shop: string): Clinic => ({ ...BLANK, ...all[shop], settings: { ...BLANK.settings, ...all[shop]?.settings }, tasks: all[shop]?.tasks ?? [] });

/** The doctor's own mark wins; otherwise the visits tell where the patient stands. */
export function stateOf(client: Client, note: PatientNote | undefined, today: string): PatientState {
  if (note?.state) return note.state;
  if (client.next) return "reja";
  if (!client.came.length || (client.last && client.last.date >= shift(today, -60))) return "faol";
  return "nazorat";
}

/** Visit states as the doctor reads them. */
export const VISIT_LOOK: Record<string, [string, string, string]> = {
  yangi: ["Yangi", "bg-[#e3eeff] text-[#1d5fd6]", "border-[#bcd3ff] bg-[#eef4ff]"],
  kutilmoqda: ["Kutilmoqda", "bg-[#e3eeff] text-[#1d5fd6]", "border-[#d4e3ff] bg-[#eaf2ff]"],
  keldi: ["Bajarildi", "bg-[#e4f7e8] text-[#15803d]", "border-[#c9edd2] bg-[#e6f8ea]"],
  kelmadi: ["Kelmadi", "bg-[#fff0df] text-[#c2570c]", "border-[#ffe0bd] bg-[#fff4e6]"],
  bekor: ["Bekor qilingan", "bg-[#ffe7ea] text-[#c81e3a]", "border-[#ffd3da] bg-[#fff1f3]"],
};
export const lookKey = (visit: Visit) => (visit.fresh ? "yangi" : visit.state);

const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];
/** "15-dek, 2026" */
export const dayText = (iso: string) => (iso ? `${Number(iso.slice(8, 10))}-${MONTHS[Number(iso.slice(5, 7)) - 1]}, ${iso.slice(0, 4)}` : "—");
export const ageOf = (birthday: string, today: string) => {
  if (!/^\d{4}-\d\d-\d\d$/.test(birthday)) return null;
  const years = Number(today.slice(0, 4)) - Number(birthday.slice(0, 4)) - (today.slice(5) < birthday.slice(5) ? 1 : 0);
  return years >= 0 && years < 130 ? years : null;
};

// ---- Namuna ----
const MEN = ["Bekzod", "Azizbek", "Dilshod", "Oybek", "Jasur", "Sardor", "Ulug'bek", "Shoxrux", "Javohir", "Otabek"];
const WOMEN = ["Madina", "Sevara", "Nilufar", "Dildora", "Gulnoza", "Kamola", "Malika", "Shahnoza", "Zarina", "Mohira"];
const LAST = ["Aliyev", "Karimov", "Yo'ldoshev", "Ismoilov", "Qodirov", "Abdullayev", "Xasanov", "Rahimov", "Tursunov", "Ergashev", "Nazarov", "Saidov"];
const AREAS = ["Yunusobod", "Chilonzor", "Mirzo Ulug'bek", "Yakkasaroy", "Shayxontohur", "Sergeli"];
const two = (value: number) => String(value).padStart(2, "0");
const person = (index: number) => {
  const woman = index % 2 === 1;
  const last = LAST[(index * 7 + Math.floor(index / 12)) % LAST.length];
  return { woman, name: `${woman ? `${last}a` : last} ${(woman ? WOMEN : MEN)[Math.floor(index / 2) % 10]}` };
};
const number = (index: number) => `+998 9${[0, 3, 7, 9][index % 4]} ${100 + ((index * 37) % 900)} ${two((index * 13) % 100)} ${two((index * 29 + 7) % 100)}`;

/** A made-up month of a busy clinic. Always labelled on the screen, never sent anywhere. */
export function setClinicSample(site: string, on: boolean, products: Product[]) {
  const key = `${SAMPLE}-${site}`;
  const drop = <T,>(all: Record<string, T>) => Object.fromEntries(Object.entries(all).filter(([one]) => one !== key && one !== site)) as Record<string, T>;
  if (!on) {
    salonStore.write(Object.fromEntries(Object.entries(salonStore.read()).filter(([one]) => one !== key)));
    guestStore.write(Object.fromEntries(Object.entries(guestStore.read()).filter(([one]) => one !== key)));
    clinicStore.write(Object.fromEntries(Object.entries(clinicStore.read()).filter(([one]) => one !== key)));
    sampleStore.write(drop(sampleStore.read()));
    return;
  }
  const menu = products.filter((product) => product.active && product.kind !== "mahsulot");
  const now = new Date();
  const today = isoOf(now);
  const at = now.getHours() * 60 + now.getMinutes();
  let seed = 20261;
  const roll = (limit: number) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * limit); };
  const visits: Visit[] = [];
  const people = 64;
  if (menu.length) for (let day = -45; day <= 10; day += 1) {
    const date = shift(today, day);
    const weekday = (new Date(`${date}T00:00:00`).getDay() + 6) % 7;
    if (weekday === 6) continue;
    let time = 540 + roll(2) * 30;
    const end = weekday === 5 ? 1080 : 1200;
    for (let turn = 0; turn < (day > 2 ? 2 + roll(3) : 5 + roll(6)) && time < end; turn += 1) {
      const product = menu[roll(menu.length)];
      const minutes = Math.min(90, minutesOf(product) || 30);
      if (time < 840 && time + minutes > 780) time = 840;
      if (time + minutes > end) break;
      const who = roll(people);
      const past = day < 0 || (day === 0 && time + minutes <= at);
      const left = roll(14);
      visits.push({
        id: `${SAMPLE}-k${visits.length}`, date, time: clock(time), minutes, master: "",
        parts: [{ name: product.name, price: priceNow(product) }], price: priceNow(product), name: person(who).name, phone: number(who), note: "",
        state: past ? (left === 0 ? "kelmadi" : left === 1 ? "bekor" : "keldi") : left === 0 ? "bekor" : "kutilmoqda",
        source: SOURCES[[0, 0, 1, 2, 3, 3, 4][roll(7)]], remind: [], made: new Date(now.getTime() + (Math.min(day, 1) - 2 - roll(5)) * DAY).toISOString(),
      });
      time = Math.ceil((time + minutes + (roll(3) ? 0 : 30)) / 30) * 30;
    }
  }
  salonStore.write({ ...salonStore.read(), [key]: { ...EMPTY, visits } });
  const guests: Guest[] = Array.from({ length: people }, (_, index) => {
    const { woman, name } = person(index);
    return { name, phone: number(index), birthday: `${1968 + ((index * 7) % 38)}-${two(1 + (index % 12))}-${two(1 + ((index * 5) % 28))}`, sex: woman ? "ayol" : "erkak", address: `Toshkent, ${AREAS[index % AREAS.length]}`, note: index % 5 === 0 ? "Og'riqqa sezgir, mahalliy og'riqsizlantirish bilan ishlash." : "", level: "oddiy", bonus: 0, discount: 0, news: false, added: new Date(now.getTime() - (50 + index) * DAY).toISOString() };
  });
  guestStore.write({ ...guestStore.read(), [key]: guests });
  const patients: Record<string, PatientNote> = {};
  const marks: ToothMark[] = ["plomba", "krona", "endo", "davolanmoqda", "implant", "plomba"];
  guests.forEach((guest, index) => {
    const teeth: Record<string, ToothMark> = {};
    for (let turn = 0; turn < 1 + (index % 4); turn += 1) teeth[String([...UPPER, ...LOWER][(index * 5 + turn * 11) % 32])] = marks[(index + turn) % marks.length];
    patients[guest.phone] = {
      teeth,
      state: index % 6 === 1 ? "davolanmoqda" : index % 9 === 4 ? "nazorat" : undefined,
      allergy: index % 7 === 3 ? "Penitsillin" : index % 11 === 5 ? "Lidokain" : "",
      plan: index % 3 === 0 ? "Davolashni davom ettirish" : index % 3 === 1 ? "6 oydan keyin ko'rik" : "",
    };
  });
  const tasks: Task[] = [["RTG natijalarini ko'rib chiqish", true], ["2 bemorga qayta ko'rik eslatmasini yuborish", true], ["Ombor zaxirasini tekshirish", false], ["Haftalik hisobotni tayyorlash", false]].map(([text, done], index) => ({ id: `${SAMPLE}-t${index}`, text: String(text), done: Boolean(done), day: today }));
  clinicStore.write({ ...clinicStore.read(), [key]: { ...BLANK, patients, tasks } });
  sampleStore.write({ ...sampleStore.read(), [site]: true });
}
