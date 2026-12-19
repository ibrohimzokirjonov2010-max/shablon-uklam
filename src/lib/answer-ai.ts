/** Asks the server to tidy one answer. Null: no AI available, the caller goes on with the free rules. */
let off = false;
const asked = new Map<string, { value: string; clear: boolean }>();

export async function askAi(id: string, text: string) {
  const key = `${id}:${text.toLowerCase()}`;
  const before = asked.get(key);
  if (before) return before;
  if (off) return null;
  try {
    const response = await fetch("/api/javob", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, text }), signal: AbortSignal.timeout(12_000) });
    if (response.status === 503) off = true;
    if (!response.ok) return null;
    const result = (await response.json()) as { value: string; clear: boolean };
    asked.set(key, result);
    return result;
  } catch {
    return null;
  }
}
