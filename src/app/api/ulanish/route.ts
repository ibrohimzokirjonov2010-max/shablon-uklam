import { after } from "next/server";
import { randomBytes } from "node:crypto";
import { billzGoods, billzLogin, billzLook, lessHeld, LinkError, type BillzSecret } from "@/lib/billz";
import { amoWindow, bitrixTry, bitrixUrl } from "@/lib/crm";
import { db, dbFail, dbOn, fail, goodToken, hashOf, sameOrigin, tooMany } from "@/lib/db";
import { addEvents } from "@/lib/events";
import { cancelPayment, openPayment } from "@/lib/hamyon";
import { followBillz, heldOf, holdInBillz, linkOf, linksOf, patchLink, putLink, seal, sendOrders, settleOpenPays, troubled, billzAccess, type Row } from "@/lib/links-db";
import type { Link, LinkKind } from "@/lib/links";
import type { Product, SiteStyle } from "@/lib/data/types";

/**
 * The owner's "Connector" section. The site's secret token proves the owner; keys go in and never come back out.
 * GET: what is connected. POST {act}: "kalit" checks a key and keeps it, "amo" opens amoCRM's own window, "tovar" reads the till's goods,
 * "rozi" turns the connection on after the owner agreed. DELETE {kind}: forgets the key.
 */
export const maxDuration = 120;
type Site = { id: string; name: string; person_id: string | null; data: { products: Product[]; style?: SiteStyle } };
const KINDS = ["hamyon", "billz", "amocrm", "bitrix"];
const NAMES: Record<LinkKind, string> = { hamyon: "HamyonAPI", billz: "BILLZ", amocrm: "amoCRM", bitrix: "Bitrix24" };
const siteOf = async (request: Request) => {
  const token = request.headers.get("x-sayt-token");
  return goodToken(token) ? (await db<Site>(`ss_sites?edit_hash=eq.${hashOf(token)}&select=id,name,person_id,data&limit=1`))[0] : undefined;
};
const open = ({ kind, state, title, problem, info, synced_at }: Row): Link => ({ kind, state, title, problem, info, synced_at });
const line = (value: unknown, limit: number) => (typeof value === "string" ? value.trim().slice(0, limit) : "");
const answerOf = (body: unknown) => Response.json(body, { headers: { "Cache-Control": "no-store" } });

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    const { origin } = new URL(request.url);
    after(() => Promise.all([followBillz(site.id), holdInBillz(site.id), sendOrders(site.id, origin), settleOpenPays(site.id)]));
    const links = await linksOf(site.id);
    const counts = await Promise.all(links.map((row) => (row.kind === "amocrm" || row.kind === "bitrix" ? db(`ss_sent?site_id=eq.${site.id}&kind=eq.${row.kind}&ext_id=not.is.null&select=order_id&limit=1000`).then((sent) => sent.length, () => undefined) : undefined)));
    return answerOf({ links: links.map((row, at) => ({ ...open(row), info: { ...row.info, ...(counts[at] === undefined ? {} : { sent: counts[at] }) } })), site: site.id });
  } catch (error) {
    return dbFail(error);
  }
}

/** Keys are tried on the real service before they are kept. */
async function check(site: Site, kind: LinkKind, body: Record<string, unknown>) {
  if (kind === "hamyon") {
    const shop = { id: line(body.id, 40), key: line(body.key, 200) };
    if (!/^[\w-]{1,40}$/.test(shop.id) || shop.key.length < 6) return fail("input", 400);
    try {
      const opened = await openPayment(`SINOV-${Date.now().toString(36)}`, 1000, shop);
      await cancelPayment(opened.payment_id, shop).catch(() => null);
      return answerOf({ link: open(await putLink(site.id, kind, { secret: seal(shop), state: "kutilmoqda", title: `Do'kon ${shop.id}`, info: { card: opened.card.replace(/\D/g, "").slice(-4) } })) });
    } catch (error) {
      console.error("ulanish: hamyon", error instanceof Error ? error.message : error);
      return error instanceof Error && error.message.startsWith("hamyon:") ? Response.json({ error: "key", text: error.message.slice(8) }, { status: 422 }) : fail("down", 502);
    }
  }
  if (kind === "billz") {
    const token = line(body.key, 600);
    if (token.length < 16 || /\s/.test(token)) return fail("input", 400);
    const secret = await billzLogin({ token } satisfies BillzSecret);
    const look = await billzLook(secret.access!);
    return answerOf({ link: open(await putLink(site.id, kind, { secret: seal(secret), state: "kutilmoqda", title: "BILLZ", info: look })) });
  }
  const found = bitrixUrl(body.key);
  if (kind !== "bitrix" || !found) return fail("input", 400);
  await bitrixTry({ url: found.url });
  return answerOf({ link: open(await putLink(site.id, kind, { secret: seal({ url: found.url }), state: "kutilmoqda", title: found.title, info: {} })) });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "ulanish", 60)) return fail("limit", 429);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const kind = body?.kind as LinkKind;
  if (!body || !KINDS.includes(kind)) return fail("input", 400);
  const { origin } = new URL(request.url);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    if (body.act === "amo" && kind === "amocrm") {
      const nonce = randomBytes(18).toString("base64url");
      const row = await putLink(site.id, kind, { secret: seal({ nonce }), state: "kutilmoqda", title: "", info: {} });
      // Oynani ochgan brauzer bilan qaytgan brauzer bitta ekanini shu belgi isbotlaydi.
      return Response.json({ url: amoWindow(origin, `${row.id}.${nonce}`) }, { headers: { "Cache-Control": "no-store", "Set-Cookie": `ss_amo=${nonce}; Path=/api/ulanish; HttpOnly; Secure; SameSite=Lax; Max-Age=1800` } });
    }
    if (body.act === "kalit") return await check(site, kind, body);
    const row = await linkOf(site.id, kind);
    if (!row) return fail("none", 404);
    if (body.act === "tovar" && kind === "billz") {
      const shop = line(body.shop, 80);
      if (shop && !row.info.shops?.some((one) => one.id === shop)) return fail("input", 400);
      const start = new Date().toISOString();
      const answer = await billzGoods(await billzAccess(row), shop, site.data.style?.currency === "usd" ? "usd" : "uzs", new Set(site.data.products.flatMap((one) => one.ext ?? [])));
      await patchLink(row.id, { problem: "", synced_at: start, info: { ...row.info, shop, since: start, goods: answer.goods.length } });
      const held = row.agreed_at ? await heldOf(row) : new Map<string, number>();
      return answerOf({ ...answer, goods: answer.goods.map((one) => lessHeld(one, held)) });
    }
    if (body.act === "rozi") {
      if (kind === "amocrm" && !row.title) return fail("none", 409);
      const past = body.past === true;
      const now = new Date().toISOString();
      const info = kind === "amocrm" || kind === "bitrix" ? { ...row.info, from: past ? new Date(Date.now() - 30 * 86_400_000).toISOString() : now } : row.info;
      await patchLink(row.id, { state: "ulangan", problem: "", agreed_at: now, info });
      await addEvents([{ person_id: site.person_id, site_id: site.id, kind: "ulandi", text: NAMES[kind] }]);
      if (kind === "amocrm" || kind === "bitrix") after(() => sendOrders(site.id, origin));
      return answerOf({ link: open({ ...row, state: "ulangan", problem: "", info }) });
    }
    return fail("input", 400);
  } catch (error) {
    if (!(error instanceof LinkError)) return dbFail(error);
    console.error("ulanish:", kind, error.message);
    if (body.act === "tovar") { const row = await linkOf((await siteOf(request))?.id ?? "", kind).catch(() => undefined); if (row) await troubled(row, error); }
    return fail(error.why, error.why === "key" ? 422 : 502);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const kind = ((await request.json().catch(() => null)) as { kind?: LinkKind } | null)?.kind;
  if (!kind || !KINDS.includes(kind)) return fail("input", 400);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    const row = await linkOf(site.id, kind);
    if (row) {
      await db(`ss_links?id=eq.${row.id}&select=id`, { method: "DELETE" });
      if (row.agreed_at) await addEvents([{ person_id: site.person_id, site_id: site.id, kind: "uzildi", text: NAMES[kind] }]);
    }
    return answerOf({ ok: true });
  } catch (error) {
    return dbFail(error);
  }
}
