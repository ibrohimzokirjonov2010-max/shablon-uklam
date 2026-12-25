/** Addresses this app answers at. Shared by the proxy, the server and the browser. */
export const MAIN_HOST = process.env.NEXT_PUBLIC_SITE_HOST || "sayt-studio.vercel.app";
/** Set when the platform has its own domain (saytstudio.uz): then every shop gets <name>.saytstudio.uz. */
export const SITES_ROOT = process.env.NEXT_PUBLIC_SITES_ROOT || "";

/** A shop's own address: neither the platform's pages nor a preview. */
export function isShopHost(host: string) {
  const name = host.toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  if (!name || name === MAIN_HOST || name === SITES_ROOT || name === `www.${SITES_ROOT}` || name === "localhost" || /^[\d.]+$/.test(name) || name.startsWith("[")) return false;
  return !name.endsWith(".vercel.app");
}
/** <name>.saytstudio.uz → name. */
export function slugOfHost(host: string) {
  const name = host.toLowerCase().replace(/:\d+$/, "");
  return SITES_ROOT && name.endsWith(`.${SITES_ROOT}`) ? name.slice(0, -SITES_ROOT.length - 1) : "";
}
