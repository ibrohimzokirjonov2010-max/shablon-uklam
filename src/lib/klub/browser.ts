import type { Klub } from "./catalog";
import { Fail, handle, overlap, type Booking, type Repo } from "./core";

/** Bookings kept in this browser: a site that is not on the internet yet, and the template's own page (nothing is kept there). */
function shelf(key: string): Repo {
  let memory: Booking[] = [];
  const read = () => { if (!key) return memory; try { return JSON.parse(localStorage.getItem(key) ?? "[]") as Booking[]; } catch { return memory; } };
  const write = (list: Booking[]) => { memory = list; if (key) try { localStorage.setItem(key, JSON.stringify(list.slice(-400))); } catch { /* joy yo'q: shu ochilishda ishlaydi */ } };
  return {
    list: async (ask) => read().filter((one) => (ask.from === undefined || one.end > ask.from) && (ask.to === undefined || one.start < ask.to) && (!ask.code || one.code === ask.code) && (!ask.id || one.id === ask.id) && (!ask.phone || one.phone === ask.phone) && (!ask.phones || ask.phones.includes(one.phone))
      && (!ask.text || one.code.toLowerCase().includes(ask.text.toLowerCase()) || one.name.toLowerCase().includes(ask.text.toLowerCase()) || (ask.text.replace(/\D/g, "").length > 1 && one.phone.includes(ask.text.replace(/\D/g, ""))))).slice(0, ask.limit ?? 5000),
    put: async (one) => {
      const all = read(), lost = [...new Set(all.flatMap((other) => (one.off || ["new", "ok", "in"].includes(one.status) ? overlap(one, other) : [])))];
      if (lost.length) return { lost };
      const row = one.id ? one : { ...one, id: Math.max(0, ...all.map((other) => other.id)) + 1 };
      write(one.id ? all.map((other) => (other.id === one.id ? row : other)) : [...all, row]);
      return { row };
    },
  };
}

export class ApiError extends Error { constructor(public code: string, public data?: Record<string, unknown>) { super(code); } }
export type Api = (url: string, body?: Record<string, unknown>) => Promise<unknown>;

/** Bookings on the server; `token` opens the owner's part. */
export const serverApi = (slug: string, token?: string): Api => async (url, body) => {
  let response: Response;
  try { response = await fetch(`/api/klub/${slug}/${url}`, { method: body ? "POST" : "GET", headers: { ...(body ? { "content-type": "application/json" } : {}), ...(token ? { "x-sayt-token": token } : {}) }, body: body ? JSON.stringify(body) : undefined }); } catch { throw new ApiError("net"); }
  if (!/json/.test(response.headers.get("content-type") ?? "")) throw new ApiError("net");
  const data = (await response.json()) as Record<string, unknown>;
  if (!response.ok) throw new ApiError(String(data.error ?? "other"), data);
  return data;
};
export const localKey = (slug: string) => `saytstudio-klub-${slug}`;
/** The same answers without a server. An empty key keeps nothing after the page is closed. */
export function browserApi(cat: () => Klub, key: string, admin = false, prefix?: string): Api {
  const repo = shelf(key);
  return async (url, body) => { try { return await handle({ cat: cat(), repo, admin, prefix }, url, body); } catch (error) { if (error instanceof Fail) throw new ApiError(error.code, error.extra); throw error; } };
}
