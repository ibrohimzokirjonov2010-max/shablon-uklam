/** Server only: Sayt Studio's own project on Vercel. A name added here starts to open this app, with its own certificate. */
const TOKEN = process.env.DOMAIN_TOKEN?.trim() ?? "";
const TEAM = process.env.DOMAIN_TEAM?.trim() || "ibrohimzokirjonov2010-4969s-projects";
const PROJECT = process.env.VERCEL_PROJECT_ID?.trim() || "sayt-studio";
const BASE = (process.env.DOMAIN_API || "https://api.vercel.com").replace(/\/$/, "");
/** Without the key the team adds a name by hand. */
export const autoOn = Boolean(TOKEN);
export type Proof = { type: string; name: string; value: string }[];

async function ask(method: string, path: string, body?: unknown) {
  const response = await fetch(`${BASE}${path}${path.includes("?") ? "&" : "?"}slug=${encodeURIComponent(TEAM)}`, { method, headers: { Authorization: `Bearer ${TOKEN}`, ...(body ? { "Content-Type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined, cache: "no-store", signal: AbortSignal.timeout(12_000) });
  const answer = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  return { status: response.status, ok: response.ok, answer, code: String((answer?.error as { code?: string } | undefined)?.code ?? "") };
}
const at = (name = "") => `/v10/projects/${encodeURIComponent(PROJECT)}/domains${name ? `/${encodeURIComponent(name)}` : ""}`;

/** Adds the name, and "www." leading to it. True when it stands in the project. */
export async function attach(name: string, www: boolean) {
  const put = async (body: Record<string, unknown>) => {
    const done = await ask("POST", at(), body);
    if (done.ok || done.code === "domain_already_in_use" || done.code === "domain_already_exists") return done.ok || (await ask("GET", at(String(body.name)))).ok;
    console.error("domen:", body.name, done.status, done.code);
    return false;
  };
  const done = await put({ name });
  if (done && www) await put({ name: `www.${name}`, redirect: name, redirectStatusCode: 308 });
  return done;
}
export async function detach(name: string, www: boolean) {
  for (const one of www ? [`www.${name}`, name] : [name]) await ask("DELETE", at(one)).catch(() => null);
}
/** Whether the name already leads here, and what else Vercel wants to see in its DNS. */
export async function look(name: string): Promise<{ live: boolean; proof: Proof | null }> {
  const seen = await ask("GET", at(name));
  if (!seen.ok) throw new Error(`vercel ${seen.status} ${seen.code}`);
  let one = seen.answer as { verified?: boolean; verification?: Proof };
  if (!one.verified) one = ((await ask("POST", `${at(name)}/verify`)).answer as typeof one | null) ?? one;
  const config = await ask("GET", `/v6/domains/${encodeURIComponent(name)}/config`);
  return { live: Boolean(one.verified) && config.ok && config.answer?.misconfigured === false, proof: one.verified ? null : one.verification ?? null };
}
