/** The browser's half of the Google sign-in: goes to Google's page and reads what it brings back. */
const KEY = "saytstudio-google";
const random = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), (one) => one.toString(16).padStart(2, "0")).join("");

/** Google does not let people sign in inside the browsers of these apps. */
export const inApp = () => /Instagram|FBAN|FBAV|FB_IAB|Telegram|TikTok|musical_ly|; wv\)/i.test(navigator.userAgent) || "TelegramWebviewProxy" in window;

export function goToGoogle(id: string, register: boolean) {
  const state = random();
  const nonce = random();
  sessionStorage.setItem(KEY, JSON.stringify({ state, nonce, register }));
  const query = new URLSearchParams({ client_id: id, redirect_uri: `${window.location.origin}/kirish/google`, response_type: "id_token", scope: "openid email profile", prompt: "select_account", hl: "uz", state, nonce });
  window.location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${query}`);
}

export type Back = { credential: string; nonce: string; register: boolean } | { problem: "closed" | "wrong"; register: boolean };
let kept: Back | null = null;
/** Read once: the token leaves the address bar and the history at once. */
export function backFromGoogle(): Back {
  const hash = new URLSearchParams(window.location.hash.slice(1));
  if (!window.location.hash && kept) return kept;
  let asked: { state?: string; nonce?: string; register?: boolean } = {};
  try { asked = JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { /* broken storage: treated as not asked */ }
  sessionStorage.removeItem(KEY);
  window.history.replaceState(null, "", window.location.pathname);
  const register = Boolean(asked.register);
  const credential = hash.get("id_token");
  if (hash.get("error") === "access_denied") kept = { problem: "closed", register };
  else if (!credential || !asked.nonce || hash.get("state") !== asked.state) kept = { problem: "wrong", register };
  else kept = { credential, nonce: asked.nonce, register };
  return kept;
}
export const forgetGoogle = () => { kept = null; };
