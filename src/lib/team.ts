import { deviceStore } from "@/lib/device";

/** Staff, tables and who carries which order. The owner writes them here; they stay on this device. */
export const ROLES = ["Oshpaz", "Kuryer", "Kassir", "Operator", "Menejer"] as const;
export type Role = (typeof ROLES)[number];
export type Worker = { id: string; name: string; role: Role; phone: string; from: string; to: string; on: boolean; /** Monthly pay the owner wrote down, so'm. */ salary?: number; address?: string };
export const teamStore = deviceStore<Record<string, Worker[]>>("saytstudio-xodimlar-v1", {});

export type Booking = { id: string; date: string; time: string; people: number; table: number; name: string; phone: string; note: string; state: "kutilmoqda" | "keldi" | "bekor" };
export type Hall = { tables: number; list: Booking[] };
export const hallStore = deviceStore<Record<string, Hall>>("saytstudio-stollar-v1", {});

/** Order id → courier id. */
export const rideStore = deviceStore<Record<string, Record<string, string>>>("saytstudio-yetkazish-v1", {});

/** Sites that now show the made-up data. */
export const sampleStore = deviceStore<Record<string, boolean>>("saytstudio-namuna-v1", {});
