"use client";

/** Calls the AI agents on the server. Null means "no AI now": the page goes on with its own rules. */
let off: boolean | null = null;

export async function aiOn() {
  if (off !== null) return !off;
  const answer = await fetch("/api/studio-ai").then((response) => response.json()).catch(() => null);
  off = !answer?.ai;
  return !off;
}

export async function askStudio<T>(op: "tahlil" | "savollar" | "matn" | "menyu" | "tahrir", payload: Record<string, unknown>, timeout = 45_000): Promise<T | null> {
  if (off) return null;
  try {
    const response = await fetch("/api/studio-ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ op, ...payload }), signal: AbortSignal.timeout(timeout) });
    if (response.status === 503) off = true;
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}
