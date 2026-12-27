"use client";

import { useApp } from "@/lib/data/store";

/** Which panel the open site has. Kept apart from the panels themselves, so a page can ask without loading all of them. */
const useNiche = () => { const { own, sites, activeSiteId } = useApp(); return own ? sites.find((site) => site.id === activeSiteId)?.niche : undefined; };
/** True when the open site is a cafe or fast food: the cabinet then takes the restaurant look. */
export const useFood = () => useNiche() === "kafe";
/** True when the open site is a beauty salon: the cabinet then takes the salon look. */
export const useSalon = () => useNiche() === "salon";
/** True when that salon is a men's barber: the salon's panel then speaks of a barber's shop and turns navy. */
export const useBarber = () => { const { style } = useApp(); return useNiche() === "salon" && Boolean(style.design?.startsWith("sartarosh")); };
/** True when the open site is a clinic: the cabinet then becomes the doctor's panel. */
export const useClinic = () => useNiche() === "klinika";
/** True when the open site is a perfume shop: the cabinet then takes the perfume look. */
export const useAtir = () => useNiche() === "atir";
/** True when the open site is a computer club: the cabinet then becomes the club's own panel. */
export const useKlub = () => useNiche() === "klub";
/** True for the shops without a panel of their own: clothes, shoes, watches and the rest. */
export const useShopPanel = () => { const niche = useNiche(); return niche === "kiyim" || niche === "boshqa"; };
