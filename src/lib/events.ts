import { db } from "@/lib/db";

/** The history the admin panel shows. A missing table or a slow base must never stop the owner's own action. Server only. */
export async function addEvents(rows: { person_id?: string | null; site_id?: string | null; kind: string; text?: string }[]) {
  if (!rows.length) return;
  try {
    await db("ss_events?select=id", { method: "POST", body: rows.map((row) => ({ person_id: row.person_id ?? null, site_id: row.site_id ?? null, kind: row.kind, text: (row.text ?? "").slice(0, 200) })) });
  } catch (error) {
    console.error("tarix:", error);
  }
}
