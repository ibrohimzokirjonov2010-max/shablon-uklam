/** Runs before React: the browser may offer the question earlier than the page is ready. Customers' sites are left alone. */
import { MAIN_HOST, SITES_ROOT } from "./shop-host";

export const CATCH = `addEventListener("beforeinstallprompt",function(e){var h=location.hostname;if(location.pathname.indexOf("/s/")===0||!(h==="${MAIN_HOST}"||h==="${SITES_ROOT || MAIN_HOST}"||h==="localhost"||/\\.vercel\\.app$/.test(h)))return;e.preventDefault();window.ssInstall=e;dispatchEvent(new Event("ss-install"))})`;
