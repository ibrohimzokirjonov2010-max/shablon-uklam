import { resolve4, resolveCname, resolveNs } from "node:dns/promises";
import { connect } from "node:net";
import { db } from "@/lib/db";
import { isRoot, recordsOf, type DomainKind, type DomainRow, type DomainState } from "@/lib/domain";
import { attach, autoOn, look, type Proof } from "@/lib/vercel";

/** Server only: a domain's life in the database. */
export type Domain = { id: string; site_id: string; name: string; kind: DomainKind; state: DomainState; gift: boolean; attached: boolean; proof: Proof | null; until: string | null; created_at: string; checked_at: string | null };
export const patchDomain = async (id: string, body: Partial<Domain>) => (await db<Domain>(`ss_domains?id=eq.${id}&select=*`, { method: "PATCH", body }))[0];
export const shown = (one: Domain): DomainRow => ({ id: one.id, name: one.name, kind: one.kind, state: one.state, gift: one.gift, until: one.until, created_at: one.created_at, records: one.state === "kutilmoqda" && one.kind === "oz" ? recordsOf(one.name, one.proof) : [] });

/** Puts the name into the project when it is not there yet, then looks whether visitors already come here by it. */
export async function follow(one: Domain): Promise<Domain> {
  if (one.state !== "kutilmoqda") return one;
  const checked_at = new Date().toISOString();
  if (!autoOn) return patchDomain(one.id, { checked_at });
  const attached = one.attached || (await attach(one.name, isRoot(one.name)));
  if (!attached) return patchDomain(one.id, { checked_at });
  const now = await look(one.name);
  return patchDomain(one.id, { attached, checked_at, proof: now.proof, ...(now.live ? { state: "ulandi" as const } : {}) });
}

/** Whether the name's DNS already leads to Vercel, for the team when the key is not set. */
export async function pointed(name: string) {
  const [ip, cname] = await Promise.all([resolve4(name).catch(() => []), resolveCname(name).catch(() => [])]);
  return ip.some((one) => /^(76\.76\.21\.|216\.150\.|216\.198\.79\.|64\.29\.17\.)/.test(one)) || cname.some((one) => /vercel-dns/.test(one));
}

const whois = (host: string, name: string) => new Promise<string>((done, bad) => {
  const line = connect(43, host);
  let text = "";
  line.setTimeout(5000, () => line.destroy(new Error("vaqt")));
  line.on("connect", () => line.write(`${name}\r\n`)).on("data", (part) => { text += part; if (text.length > 20_000) line.destroy(); }).on("close", () => done(text)).on("error", bad);
});
/** Asks the zone's own register. "bilmadik": it did not answer, the team looks by hand. */
export async function freeName(name: string): Promise<"bosh" | "band" | "bilmadik"> {
  // Yozuvlari bor domen aniq band; yo'qligi esa bo'sh degani emas.
  if ((await resolveNs(name).catch(() => [])).length) return "band";
  try {
    if (name.endsWith(".com")) {
      const answer = await fetch(`https://rdap.verisign.com/com/v1/domain/${name}`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
      return answer.status === 404 ? "bosh" : answer.ok ? "band" : "bilmadik";
    }
    const text = await whois("whois.cctld.uz", name);
    if (/not found|no match|no entries/i.test(text)) return "bosh";
    return /domain name:|registrar|creation date/i.test(text) ? "band" : "bilmadik";
  } catch {
    return "bilmadik";
  }
}
