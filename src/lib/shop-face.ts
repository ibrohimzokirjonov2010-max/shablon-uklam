import { cache } from "react";
import { db, dbOn, goodSlug } from "./db";

/** Name, colour and logo of a published site. Server only. */
export const shopFace = cache(async (slug: string) => {
  if (!dbOn || !goodSlug(slug)) return null;
  const [row] = await db<{ name: string; primary: string | null; sections: { type?: string; data?: Record<string, unknown> }[] | null }>(`ss_sites?slug=eq.${slug}&published=is.true&select=name,primary:data->style->>primary,sections:data->sections`).catch(() => []);
  if (!row) return null;
  const of = (type: string) => row.sections?.find((one) => one?.type === type)?.data ?? {};
  const logo = String(of("header").logoImage || "");
  const text = String(of("hero").text || of("hero").subtitle || "").trim().slice(0, 160);
  return { name: row.name, logo, photo: /^data:image\/(png|jpe?g|webp)|^https:.*\.(png|jpe?g|webp)/i.test(logo), color: /^#[0-9a-f]{6}$/i.test(row.primary ?? "") ? row.primary! : "#160E3A", text: text || `${row.name}: rasmiy sayt` };
});
