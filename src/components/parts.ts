"use client";

import { createElement, lazy, useState, type ComponentProps, type ComponentType } from "react";

/** Parts of the panel that come with their own files. Each owner gets only the files of his own panel. */
const FILES = {
  "atir-account": () => import("./atir-account"),
  "atir-goods": () => import("./atir-goods"),
  "atir-kit": () => import("./atir-kit"),
  "atir-marketing": () => import("./atir-marketing"),
  "atir-orders": () => import("./atir-orders"),
  "atir-people": () => import("./atir-people"),
  "atir-sites": () => import("./atir-sites"),
  "atir-stats": () => import("./atir-stats"),
  "clinic-home": () => import("./clinic-home"),
  "clinic-kit": () => import("./clinic-kit"),
  "clinic-patients": () => import("./clinic-patients"),
  "clinic-services": () => import("./clinic-services"),
  "clinic-settings": () => import("./clinic-settings"),
  "clinic-site": () => import("./clinic-site"),
  "clinic-visits": () => import("./clinic-visits"),
  "connectors": () => import("./connectors"),
  "domains": () => import("./domains"),
  "food-admin": () => import("./food-admin"),
  "food-categories": () => import("./food-categories"),
  "food-guests": () => import("./food-guests"),
  "food-kit": () => import("./food-kit"),
  "food-kitchen": () => import("./food-kitchen"),
  "food-marketing": () => import("./food-marketing"),
  "food-menu": () => import("./food-menu"),
  "food-money": () => import("./food-money"),
  "food-orders": () => import("./food-orders"),
  "food-settings": () => import("./food-settings"),
  "food-site": () => import("./food-site"),
  "food-stats": () => import("./food-stats"),
  "food-team": () => import("./food-team"),
  "owner-sync": () => import("./owner-sync"),
  "pricing": () => import("./pricing"),
  "salon-admin": () => import("./salon-admin"),
  "salon-calendar": () => import("./salon-calendar"),
  "salon-guests": () => import("./salon-guests"),
  "salon-marketing": () => import("./salon-marketing"),
  "salon-services": () => import("./salon-services"),
  "salon-settings": () => import("./salon-settings"),
  "salon-stats": () => import("./salon-stats"),
  "shop-looks": () => import("./shop-looks"),
  "shop-cats": () => import("./shop-cats"),
  "shop-deals": () => import("./shop-deals"),
  "shop-goods": () => import("./shop-goods"),
  "klub-panel": () => import("./klub-panel"),
  "shop-help": () => import("./shop-help"),
  "shop-home": () => import("./shop-home"),
  "shop-orders": () => import("./shop-orders"),
  "shop-people": () => import("./shop-people"),
  "shop-settings": () => import("./shop-settings"),
  "shop-shell": () => import("./shop-shell"),
  "shop-stats": () => import("./shop-stats"),
  "shop-stock": () => import("./shop-stock"),
  "sites-list": () => import("./sites-list"),
  "studio-account": () => import("./studio-account"),
  "studio-own": () => import("./studio-own"),
  "studio-products": () => import("./studio-products"),
  "studio-publish": () => import("./studio-publish"),
  "studio-sales": () => import("./studio-sales"),
};
export type Part = keyof typeof FILES;
type Module<P extends Part> = Awaited<ReturnType<(typeof FILES)[P]>>;
const here: Partial<Record<Part, unknown>> = {};
export const fetchPart = <P extends Part>(part: P) => FILES[part]().then((file) => { here[part] = file; return file as Module<P>; });

/** Draws a part at once when its file is already here: React's own "lazy" would still show an empty place for a moment. */
export function later<P extends Part, N extends keyof Module<P>>(part: P, name: N) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  type One = Extract<Module<P>[N], ComponentType<any>>;
  const Wait = lazy(() => fetchPart(part).then((file) => ({ default: file[name] as unknown as One })));
  return function Later(props: ComponentProps<One>) {
    const [Draw] = useState(() => ((here[part] as Module<P> | undefined)?.[name] ?? Wait) as ComponentType<ComponentProps<One>>);
    return createElement(Draw, props);
  };
}
