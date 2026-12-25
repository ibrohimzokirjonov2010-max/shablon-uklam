import { amoHost, amoName, amoToken, type AmoSecret } from "@/lib/crm";
import { db, dbOn } from "@/lib/db";
import { patchLink, seal, secretOf, type Row } from "@/lib/links-db";

/** The owner comes back here from amoCRM's window with a one-time code. */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const back = (how: string) => new Response(null, { status: 302, headers: { Location: `${origin}/kabinet/connector?amo=${how}`, "Set-Cookie": "ss_amo=; Path=/api/ulanish; HttpOnly; Secure; SameSite=Lax; Max-Age=0", "Cache-Control": "no-store" } });
  const [id, nonce] = (searchParams.get("state") ?? "").split(".");
  const cookie = request.headers.get("cookie")?.split(/;\s*/).find((part) => part.startsWith("ss_amo="))?.slice(7);
  const host = amoHost(searchParams.get("referer"));
  const code = searchParams.get("code") ?? "";
  if (searchParams.get("error")) return back("rad");
  if (!dbOn || !/^[0-9a-f-]{36}$/.test(id) || !nonce || cookie !== nonce || !host || !code) return back("xato");
  try {
    let row: Row | undefined;
    let secret: AmoSecret = {};
    // Kalitlar alohida xabarda keladi, u bir-ikki soniya kechikishi mumkin.
    for (let at = 0; at < 8; at += 1) {
      [row] = await db<Row>(`ss_links?id=eq.${id}&kind=eq.amocrm&select=*`);
      if (!row) return back("xato");
      secret = secretOf<AmoSecret>(row);
      if (secret.nonce !== nonce) return back("xato");
      if (secret.id && secret.key) break;
      await new Promise((done) => setTimeout(done, 700));
    }
    if (!row || !secret.id || !secret.key) return back("xato");
    const ready = await amoToken({ ...secret, host }, origin, code);
    await patchLink(row.id, { secret: seal(ready), title: (await amoName(ready).catch(() => host)).slice(0, 200), problem: "" });
    return back("ok");
  } catch (error) {
    console.error("amo ulanishi:", error instanceof Error ? error.message : error);
    return back("xato");
  }
}
