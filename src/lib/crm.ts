import { LinkError } from "@/lib/billz";
import { PAY } from "@/lib/checkout";
import type { OrderItem, PaymentMethod } from "@/lib/data/types";

/** amoCRM and Bitrix24: an order of the site becomes a deal with the customer. Server only. */
export type CrmOrder = { id: string; number: number; customer: string; phone: string; address: string; note: string; items: OrderItem[]; total: number; payment: PaymentMethod; created_at: string; paid_at?: string | null };
const wait = () => AbortSignal.timeout(12_000);
const nameOf = (order: CrmOrder) => `Sayt buyurtmasi №${order.number}`;
export const wordsOf = (order: CrmOrder) => [
  ...order.items.map((one) => `${one.name}${one.meta ? ` (${one.meta})` : ""} x ${one.qty}${one.price ? ` = ${one.price * one.qty}` : ""}`),
  `Jami: ${order.total}`, `To'lov: ${PAY[order.payment]}${order.paid_at ? ", to'langan" : ""}`,
  order.address ? `Manzil: ${order.address}` : "", order.note ? `Izoh: ${order.note}` : "",
].filter(Boolean).join("\n").slice(0, 6000);

// ---- Bitrix24 ----
export type BitrixSecret = { url: string };
const BITRIX = /^https:\/\/([a-z0-9][a-z0-9-]{0,62})\.bitrix24\.(com|ru|kz|by|uz|eu|de|es|fr|it|pl|in|id|vn|mx|site|com\.br|com\.tr|ua|cn|jp|tech)\/rest\/(\d{1,9})\/([a-z0-9]{8,64})\/?(?:[a-z0-9._-]+)?\/?$/i;
/** The webhook address of a cloud portal; anything else is refused, so the server never calls an address made up by someone. */
export function bitrixUrl(value: unknown) {
  const found = BITRIX.exec(typeof value === "string" ? value.trim() : "");
  return found ? { url: `https://${found[1].toLowerCase()}.bitrix24.${found[2].toLowerCase()}/rest/${found[3]}/${found[4]}`, title: `${found[1].toLowerCase()}.bitrix24.${found[2].toLowerCase()}` } : null;
}
async function bitrix<T>(secret: BitrixSecret, method: string, body: unknown = {}): Promise<T> {
  const url = process.env.BITRIX_TEST_URL ? secret.url.replace(/^https:\/\/[^/]+/, process.env.BITRIX_TEST_URL) : secret.url;
  const response = await fetch(`${url}/${method}.json`, { method: "POST", cache: "no-store", redirect: "error", signal: wait(), headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  if (!response) throw new LinkError("down");
  const answer = (await response.json().catch(() => null)) as { result?: T; error?: string; error_description?: string } | null;
  if (response.status === 401 || response.status === 403 || /INVALID_CREDENTIALS|NO_AUTH_FOUND|insufficient_scope|ACCESS_DENIED/i.test(answer?.error ?? "")) throw new LinkError("key", `bitrix ${answer?.error}`);
  if (!response.ok || !answer || answer.error || answer.result === undefined) throw new LinkError(response.status === 503 ? "busy" : "down", `bitrix ${answer?.error ?? response.status}`);
  return answer.result;
}
export const bitrixTry = (secret: BitrixSecret) => bitrix<unknown>(secret, "crm.deal.fields");
export async function bitrixSend(secret: BitrixSecret, order: CrmOrder, currency: string) {
  const found = await bitrix<{ CONTACT?: number[] } | []>(secret, "crm.duplicate.findbycomm", { entity_type: "CONTACT", type: "PHONE", values: [order.phone] });
  const known = Array.isArray(found) ? undefined : found.CONTACT?.[0];
  const contact = known ?? (await bitrix<number>(secret, "crm.contact.add", { fields: { NAME: order.customer, OPENED: "Y", SOURCE_ID: "WEB", PHONE: [{ VALUE: order.phone, VALUE_TYPE: "WORK" }] } }));
  return String(await bitrix<number>(secret, "crm.deal.add", { fields: { TITLE: nameOf(order), OPPORTUNITY: order.total, CURRENCY_ID: currency.toUpperCase(), CONTACT_ID: contact, SOURCE_ID: "WEB", OPENED: "Y", COMMENTS: wordsOf(order).replace(/[<>]/g, "").replace(/\n/g, "<br>") } }));
}

// ---- amoCRM ----
export type AmoSecret = { nonce?: string; id?: string; key?: string; host?: string; access?: string; refresh?: string; until?: number };
export const amoHost = (value: unknown) => (typeof value === "string" && /^[a-z0-9][a-z0-9-]{0,62}\.(amocrm\.(ru|com)|kommo\.com)$/i.test(value) ? value.toLowerCase() : "");
const amoBase = (host: string) => process.env.AMO_TEST_URL || `https://${host}`;

/** The window where the owner picks an amoCRM account and agrees; amoCRM makes the connection by itself. */
export function amoWindow(origin: string, state: string) {
  const query = new URLSearchParams({
    state, mode: "post_message", origin: `${origin}/kabinet/connector`, name: "Sayt Studio", description: "Saytdagi buyurtmalar amoCRM bitimlariga tushadi",
    redirect_uri: `${origin}/api/ulanish/amo`, secrets_uri: `${origin}/api/ulanish/amo/kalit`, logo: `${origin}/design/amo-logo.png`,
  });
  query.append("scopes[]", "crm");
  return `${process.env.AMO_TEST_URL || "https://www.amocrm.ru"}/oauth/?${query}`;
}
export async function amoToken(secret: AmoSecret, origin: string, code?: string): Promise<AmoSecret> {
  const response = await fetch(`${amoBase(secret.host!)}/oauth2/access_token`, {
    method: "POST", cache: "no-store", redirect: "error", signal: wait(), headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: secret.id, client_secret: secret.key, redirect_uri: `${origin}/api/ulanish/amo`, ...(code ? { grant_type: "authorization_code", code } : { grant_type: "refresh_token", refresh_token: secret.refresh }) }),
  }).catch(() => null);
  if (!response || response.status >= 500 || response.status === 429) throw new LinkError("down", `amo ${response?.status}`);
  const answer = (await response.json().catch(() => null)) as { access_token?: string; refresh_token?: string; expires_in?: number } | null;
  if (!response.ok || !answer?.access_token || !answer.refresh_token) throw new LinkError("key", `amo ${response.status}`);
  return { id: secret.id, key: secret.key, host: secret.host, access: answer.access_token, refresh: answer.refresh_token, until: Date.now() + (Number(answer.expires_in) || 3600) * 1000 };
}
async function amo<T>(secret: AmoSecret, path: string, body?: unknown): Promise<T> {
  const response = await fetch(`${amoBase(secret.host!)}/api/v4/${path}`, { method: body ? "POST" : "GET", cache: "no-store", redirect: "error", signal: wait(), headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret.access}` }, body: body ? JSON.stringify(body) : undefined }).catch(() => null);
  if (!response) throw new LinkError("down");
  if (response.status === 401 || response.status === 402 || response.status === 403) throw new LinkError("key", `amo ${response.status}`);
  if (!response.ok) throw new LinkError(response.status === 429 ? "busy" : "down", `amo ${response.status}`);
  return (await response.json()) as T;
}
export const amoName = async (secret: AmoSecret) => (await amo<{ name?: string }>(secret, "account")).name || secret.host!;
export async function amoSend(secret: AmoSecret, order: CrmOrder) {
  const [deal] = await amo<{ id: number }[]>(secret, "leads/complex", [{ name: nameOf(order), price: Math.round(order.total), _embedded: { contacts: [{ first_name: order.customer, custom_fields_values: [{ field_code: "PHONE", values: [{ enum_code: "WORK", value: order.phone }] }] }] } }]);
  if (!deal?.id) throw new LinkError("down", "amo javobi");
  // Tarkibi bitimga izoh bo'lib tushadi; izoh yozilmasa ham, bitim yo'qolmaydi va ikki marta yaratilmaydi.
  await amo(secret, `leads/${deal.id}/notes`, [{ note_type: "common", params: { text: wordsOf(order) } }]).catch((error) => console.error("amo izoh:", error));
  return String(deal.id);
}
