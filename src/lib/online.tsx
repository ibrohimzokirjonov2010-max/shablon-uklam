"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/data/store";
import { showPhone } from "@/lib/phone";
import { alertStore, ring } from "@/lib/device";
import { markCopy, newToken, seenAt } from "@/lib/owner-copy";
import { SAMPLE } from "@/lib/sample";
import { useWords } from "@/lib/own";
import { isTrial } from "@/lib/data/types";
import type { AppState, Order, OrderItem, OrderStatus, PaymentMethod, Taken } from "@/lib/data/types";

export type PublishResult = { state: "online" | "local"; token: string } | { state: "pay"; wait: string } | { state: "band" | "big" | "error" | "newer" };

/** Puts the open site on the server. "local" means the database is not connected yet. */
export async function publishSite(app: AppState, slug: string, name: string, force = false): Promise<PublishResult> {
  const site = app.sites.find((one) => one.id === app.activeSiteId);
  const token = app.token || newToken();
  try {
    const response = await fetch("/api/sayt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, oldSlug: app.online || app.token ? app.slug : undefined, token, name, seen: force || !app.token ? undefined : seenAt(app.token), data: { sections: app.sections, style: app.style, products: app.products, promos: app.promos, niche: site?.niche, template: site?.template } }),
    });
    if (response.ok) {
      const { at, pay } = (await response.json()) as { at: string; pay?: boolean };
      markCopy(token, at, app);
      if (pay) return { state: "pay", wait: token };
      return { state: "online", token };
    }
    if (response.status === 412) return { state: "newer" };
    if (response.status === 503) return { state: "local", token };
    return { state: response.status === 409 ? "band" : response.status === 413 ? "big" : "error" };
  } catch {
    return { state: "error" };
  }
}

type Row = { id: string; number: number; customer: string; phone: string; address: string; note: string; items: (OrderItem & { id: string })[]; total: number; payment: PaymentMethod; status: OrderStatus; created_at: string; paid_at?: string | null; taken?: Taken[] | null };

/** Asks for the orders at once, e.g. after the owner typed one in. */
const RELOAD = "saytstudio-buyurtmalar";
/** The server has changed the counts: the panel takes them at once. */
export const STOCK = "saytstudio-ombor";
export const reloadOrders = () => window.dispatchEvent(new Event(RELOAD));

/** Keeps the owner's order list fresh while the cabinet or the studio is open. */
export function OrderSync() {
  const words = useWords();
  const { own, online, slug, token, activeSiteId, products, orders, setOrders, toast } = useApp();
  useEffect(() => {
    if (!own || !online || !token) return;
    let alive = true;
    const load = async () => {
      if (document.hidden) return;
      const response = await fetch(`/api/buyurtma?slug=${slug}`, { headers: { "x-sayt-token": token } }).catch(() => null);
      if (!alive || !response?.ok) return;
      const { orders: rows } = (await response.json()) as { orders: Row[] };
      if (!alive) return;
      const list: Order[] = rows.map((row) => ({
        id: row.id, number: String(row.number), customer: row.customer, phone: showPhone(row.phone), address: row.address, note: [row.note, row.paid_at ? "Karta orqali to'langan." : ""].filter(Boolean).join(" "), paidAt: row.paid_at ?? undefined, taken: row.taken ?? undefined, total: Number(row.total), payment: row.payment, status: row.status, time: "", at: row.created_at,
        items: row.items.map((item) => ({ name: item.name, qty: item.qty, price: item.price, meta: item.meta ?? "", image: products.find((product) => product.id === item.id)?.image ?? "" })),
      }));
      const fresh = list.filter((order) => order.status === "yangi" && !orders.some((old) => old.id === order.id)).length;
      if (list.some((order) => order.taken && !orders.some((old) => old.id === order.id))) window.dispatchEvent(new Event(STOCK));
      if (fresh && orders.length) {
        const text = !words.service ? `${fresh} ta yangi buyurtma keldi` : words.list === "Arizalar" ? `${fresh} ta yangi ariza keldi` : `${fresh} ta ${words.person.toLowerCase()} yozildi`;
        toast("info", text);
        const alerts = alertStore.read();
        if (alerts.sound) ring();
        // Xabarni serverning o'zi yuboradi (lib/push.ts), shuning uchun bu yerda ikkinchi marta chiqmaydi.
      }
      const paid = list.find((order) => order.paidAt && orders.some((old) => old.id === order.id && !old.paidAt));
      if (paid) toast("success", `№${paid.number} karta orqali to'landi`);
      setOrders(activeSiteId, list);
    };
    void load();
    const timer = window.setInterval(load, 20_000);
    window.addEventListener(RELOAD, load);
    return () => { alive = false; window.clearInterval(timer); window.removeEventListener(RELOAD, load); };
    // Sayt almashganda yoki buyurtma soni o'zgarganda qayta boshlanadi, har bir bosishda emas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [own, online, slug, token, activeSiteId, orders.length]);
  return null;
}

/** Changes the order's status here and, for a published site, on the server. */
export function useOrderStatus() {
  const { own, online, slug, token, orders, setOrderStatus, toast } = useApp();
  return async (id: string, status: OrderStatus) => {
    const order = orders.find((one) => one.id === id);
    const before = order?.status;
    setOrderStatus(id, status);
    if (!own || !online || id.startsWith(`${SAMPLE}-`) || (order && isTrial(order))) return;
    const response = await fetch("/api/buyurtma", { method: "PATCH", headers: { "Content-Type": "application/json", "x-sayt-token": token }, body: JSON.stringify({ slug, id, status }) }).catch(() => null);
    if (response?.ok && order?.taken && (status === "bekor" || before === "bekor")) window.dispatchEvent(new Event(STOCK));
    if (response?.ok || !before) return;
    setOrderStatus(id, before);
    toast("error", "Holat saqlanmadi, internetni tekshirib qayta bosing");
  };
}
