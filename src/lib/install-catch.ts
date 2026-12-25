/** Runs before React: the browser may offer the question earlier than the page is ready. Customers' sites are left alone. */
export const CATCH = `addEventListener("beforeinstallprompt",function(e){if(location.pathname.indexOf("/s/")===0)return;e.preventDefault();window.ssInstall=e;dispatchEvent(new Event("ss-install"))})`;
