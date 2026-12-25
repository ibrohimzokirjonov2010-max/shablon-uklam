/** Domains, for both the browser and the server: what may be written, what it costs and how it is called. */
export type DomainKind = "oz" | "uz" | "com";
export type DomainState = "tolov" | "olinmoqda" | "band" | "kutilmoqda" | "ulandi";
export type DnsRow = { type: "A" | "CNAME" | "TXT"; name: string; value: string };
export type DomainRow = { id: string; name: string; kind: DomainKind; state: DomainState; gift: boolean; until: string | null; created_at: string; records: DnsRow[] };
export type DomainsAnswer = { list: DomainRow[]; pay: boolean; gift: boolean };

export const DOMAIN_YEAR = { uz: 99_000, com: 349_000 } as const;
/** Second-level zones where a shop's own name is the third part: dokon.com.uz. */
const ZONES = /^(com|net|org|co|biz|info)\.uz$/;

/** "https://www.Dokon.uz/page" → "dokon.uz"; empty when it is not a domain. */
export function cleanDomain(value: unknown) {
  if (typeof value !== "string") return "";
  const name = value.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/[/?#:].*$/, "").replace(/^www\./, "").replace(/\.$/, "");
  const parts = name.split(".");
  if (name.length > 100 || parts.length < 2 || parts.length > 5 || !/^[a-z]{2,24}$/.test(parts.at(-1)!)) return "";
  return parts.every((part) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part)) && !ZONES.test(name) ? name : "";
}
/** The name part the owner wants to buy: "Oltin Lavash.uz" → "oltinlavash". */
export const cleanLabel = (value: string) => value.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/^www\./, "").replace(/\..*$/, "").replace(/['‘’ʻʼ`\s]/g, "").replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "").slice(0, 40);
export const goodLabel = (label: string) => /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/.test(label) && !label.includes("--");

export function isRoot(name: string) {
  const parts = name.split(".");
  return parts.length === 2 || (parts.length === 3 && ZONES.test(parts.slice(1).join(".")));
}
/** What is written in the registrar's DNS page when Vercel has not named its own numbers. */
export function recordsOf(name: string, proof?: { type: string; name: string; value: string }[] | null, ip = "76.76.21.21", cname = "cname.vercel-dns.com"): DnsRow[] {
  const root = isRoot(name);
  const zone = root ? name : name.split(".").slice(1).join(".");
  const rows: DnsRow[] = root ? [{ type: "A", name: "@", value: ip }, { type: "CNAME", name: "www", value: cname }] : [{ type: "CNAME", name: name.slice(0, -zone.length - 1), value: cname }];
  for (const one of proof ?? []) if (one.type === "TXT") rows.push({ type: "TXT", name: one.name.endsWith(`.${zone}`) ? one.name.slice(0, -zone.length - 1) : one.name, value: one.value });
  return rows;
}
