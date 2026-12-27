import { db } from "@/lib/db";
import type { Booking, Repo } from "./core";

/** Server only: bookings of one club in the database. Places are checked and written by one function under the club's lock. */
type Row = { id: number; rev: number; data: Omit<Booking, "id" | "rev"> };
const bookingOf = (row: Row): Booking => ({ ...row.data, id: row.id, rev: row.rev });
const time = (ms: number) => encodeURIComponent(new Date(ms).toISOString());
const PAGE = 1000;

export function clubRepo(site: string): Repo {
  return {
    async list(ask) {
      const plain = ask.text?.replace(/[^\p{L}\p{N}\s-]/gu, "").trim() ?? "", digits = plain.replace(/\D/g, "");
      if (ask.text !== undefined && !plain) return [];
      const where = [
        ask.from === undefined ? "" : `ends=gt.${time(ask.from)}`, ask.to === undefined ? "" : `starts=lt.${time(ask.to)}`, ask.code === undefined ? "" : `code=eq.${encodeURIComponent(ask.code)}`, ask.id === undefined ? "" : `id=eq.${ask.id}`,
        ask.phone === undefined ? "" : `phone=eq.${encodeURIComponent(ask.phone)}`, ask.phones === undefined ? "" : `phone=in.(${ask.phones.slice(0, 300).map(encodeURIComponent).join(",")})`,
        plain ? `or=(${[`code.ilike.*${encodeURIComponent(plain)}*`, `name.ilike.*${encodeURIComponent(plain)}*`, ...(digits.length > 1 ? [`phone.like.*${digits}*`] : [])].join(",")})` : "",
      ].filter(Boolean).join("&");
      const limit = ask.limit ?? 5000, rows: Row[] = [];
      while (rows.length < limit) {
        const size = Math.min(PAGE, limit - rows.length), part = await db<Row>(`ss_klub?site_id=eq.${site}${where ? `&${where}` : ""}&select=id,rev,data&order=id.desc&limit=${size}&offset=${rows.length}`);
        rows.push(...part);
        if (part.length < size) break;
      }
      return rows.map(bookingOf);
    },
    async put(one) {
      const { id, rev, ...data } = one;
      const answer = (await db<never>("rpc/ss_klub_put", { method: "POST", body: { p_site: site, p_id: id, p_rev: rev ?? 0, p_data: data } })) as unknown as { lost?: number[]; old?: boolean; row?: Row };
      return answer.lost ? { lost: answer.lost } : answer.row ? { row: bookingOf(answer.row) } : { old: true };
    },
  };
}
