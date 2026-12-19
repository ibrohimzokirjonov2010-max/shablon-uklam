/** SMS through Eskiz (notify.eskiz.uz). Server only; it is off until the account's keys are set. */
const EMAIL = process.env.ESKIZ_EMAIL;
const PASSWORD = process.env.ESKIZ_PASSWORD;
const FROM = process.env.ESKIZ_FROM || "4546";
const API = "https://notify.eskiz.uz/api";
export const smsOn = Boolean(EMAIL && PASSWORD);

let cached: { token: string; until: number } | null = null;

async function token(fresh = false) {
  if (!fresh && cached && cached.until > Date.now()) return cached.token;
  const form = new FormData();
  form.set("email", EMAIL!);
  form.set("password", PASSWORD!);
  const response = await fetch(`${API}/auth/login`, { method: "POST", body: form, cache: "no-store" });
  const answer = (await response.json().catch(() => null)) as { data?: { token?: string } } | null;
  if (!response.ok || !answer?.data?.token) throw new Error(`eskiz login ${response.status}`);
  // Eskiz tokeni 30 kun yashaydi; xavfsizlik uchun har kuni yangilanadi.
  cached = { token: answer.data.token, until: Date.now() + 86_400_000 };
  return cached.token;
}

/** Sends one text to "+998901234567". The text must match a template approved in the Eskiz cabinet. */
export async function sendSms(phone: string, text: string) {
  const send = async (fresh: boolean) => {
    const form = new FormData();
    form.set("mobile_phone", phone.replace(/^\+/, ""));
    form.set("message", text);
    form.set("from", FROM);
    return fetch(`${API}/message/sms/send`, { method: "POST", body: form, headers: { Authorization: `Bearer ${await token(fresh)}` }, cache: "no-store" });
  };
  let response = await send(false);
  if (response.status === 401) response = await send(true);
  if (!response.ok) throw new Error(`eskiz send ${response.status} ${await response.text().catch(() => "")}`.slice(0, 300));
}

export const codeText = (code: string) => `Sayt Studio tasdiqlash kodi: ${code}. Kodni hech kimga bermang.`;
