import { deviceStore } from "./device";
import type { Choice } from "./goods";

/** What a shop's visitor left on this device: the details for the next order and the orders already sent. */
export type SentOrder = { number: string; at: string; pickup: boolean; total: number; items: ({ id: string; name: string; meta: string; qty: number; price: number } & Choice)[] };
export type Client = { name: string; phone: string; address: string; pickup?: boolean; orders: SentOrder[] };
export const NO_CLIENT: Client = { name: "", phone: "", address: "", orders: [] };
/** By the address of the shop. */
export const clientStore = deviceStore<Record<string, Client>>("saytstudio-xaridor-v1", {});
export const patchClient = (slug: string, patch: Partial<Client>) => {
  const all = clientStore.read();
  clientStore.write({ ...all, [slug]: { ...NO_CLIENT, ...all[slug], ...patch } });
};
