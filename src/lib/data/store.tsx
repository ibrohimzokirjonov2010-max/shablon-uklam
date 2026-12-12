"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import { createSeed } from "./seed";
import type { AppState, NicheId, OrderStatus, PlanId, Product, Promo, Section, SiteStyle } from "./types";

const KEY = "saytstudio-state-v1";

type Action =
  | { type: "hydrate"; state: AppState }
  | { type: "toast"; tone: "success" | "error" | "info"; text: string }
  | { type: "dismiss-toast"; id: string }
  | { type: "auth"; patch: Partial<AppState["auth"]> }
  | { type: "onboarding"; patch: Partial<AppState["onboarding"]> }
  | { type: "account"; patch: Partial<AppState["account"]> }
  | { type: "select-section"; id: string | null }
  | { type: "patch-section"; id: string; data: Section["data"] }
  | { type: "toggle-section"; id: string }
  | { type: "move-section"; id: string; dir: -1 | 1 }
  | { type: "reorder-section"; from: string; to: string }
  | { type: "add-section"; section: Section; afterId?: string }
  | { type: "remove-section"; id: string }
  | { type: "style"; patch: Partial<SiteStyle> }
  | { type: "order-status"; id: string; status: OrderStatus }
  | { type: "upsert-product"; product: Product }
  | { type: "remove-product"; id: string }
  | { type: "toggle-product"; id: string }
  | { type: "customer-note"; id: string; note: string }
  | { type: "upsert-promo"; promo: Promo }
  | { type: "toggle-promo"; id: string }
  | { type: "remove-promo"; id: string }
  | { type: "publish"; slug: string }
  | { type: "domain"; domain: string; status: AppState["domainStatus"] }
  | { type: "support"; support: AppState["support"] }
  | { type: "set-plan"; plan: PlanId }
  | { type: "add-site"; niche: NicheId; name: string };

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "toast":
      return {
        ...state,
        toasts: [...state.toasts, { id: uid("t"), tone: action.tone, text: action.text }].slice(-4),
      };
    case "dismiss-toast":
      return { ...state, toasts: state.toasts.filter((toast) => toast.id !== action.id) };
    case "auth":
      return { ...state, auth: { ...state.auth, ...action.patch } };
    case "onboarding":
      return { ...state, onboarding: { ...state.onboarding, ...action.patch } };
    case "account":
      return { ...state, account: { ...state.account, ...action.patch } };
    case "select-section":
      return { ...state, selectedSectionId: action.id };
    case "patch-section":
      return {
        ...state,
        sections: state.sections.map((section) =>
          section.id === action.id ? { ...section, data: { ...section.data, ...action.data } } : section,
        ),
      };
    case "toggle-section":
      return {
        ...state,
        sections: state.sections.map((section) =>
          section.id === action.id ? { ...section, hidden: !section.hidden } : section,
        ),
      };
    case "move-section": {
      const index = state.sections.findIndex((section) => section.id === action.id);
      const next = index + action.dir;
      if (index < 0 || next < 0 || next >= state.sections.length) return state;
      const sections = state.sections.slice();
      const [item] = sections.splice(index, 1);
      sections.splice(next, 0, item);
      return { ...state, sections };
    }
    case "reorder-section": {
      const from = state.sections.findIndex((section) => section.id === action.from);
      const to = state.sections.findIndex((section) => section.id === action.to);
      if (from < 0 || to < 0 || from === to) return state;
      const sections = state.sections.slice();
      const [item] = sections.splice(from, 1);
      sections.splice(to, 0, item);
      return { ...state, sections };
    }
    case "add-section": {
      const sections = state.sections.slice();
      const index = action.afterId ? sections.findIndex((section) => section.id === action.afterId) : sections.length - 1;
      sections.splice(index < 0 ? sections.length : index + 1, 0, action.section);
      return { ...state, sections, selectedSectionId: action.section.id };
    }
    case "remove-section":
      return {
        ...state,
        sections: state.sections.filter((section) => section.id !== action.id),
        selectedSectionId: state.selectedSectionId === action.id ? null : state.selectedSectionId,
      };
    case "style":
      return { ...state, style: { ...state.style, ...action.patch } };
    case "order-status":
      return {
        ...state,
        orders: state.orders.map((order) => (order.id === action.id ? { ...order, status: action.status } : order)),
      };
    case "upsert-product": {
      const exists = state.products.some((product) => product.id === action.product.id);
      return {
        ...state,
        products: exists
          ? state.products.map((product) => (product.id === action.product.id ? action.product : product))
          : [action.product, ...state.products],
      };
    }
    case "remove-product":
      return { ...state, products: state.products.filter((product) => product.id !== action.id) };
    case "toggle-product":
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.id ? { ...product, active: !product.active } : product,
        ),
      };
    case "customer-note":
      return {
        ...state,
        customers: state.customers.map((customer) =>
          customer.id === action.id ? { ...customer, note: action.note } : customer,
        ),
      };
    case "upsert-promo": {
      const exists = state.promos.some((promo) => promo.id === action.promo.id);
      return {
        ...state,
        promos: exists
          ? state.promos.map((promo) => (promo.id === action.promo.id ? action.promo : promo))
          : [action.promo, ...state.promos],
      };
    }
    case "toggle-promo":
      return {
        ...state,
        promos: state.promos.map((promo) => (promo.id === action.id ? { ...promo, active: !promo.active } : promo)),
      };
    case "remove-promo":
      return { ...state, promos: state.promos.filter((promo) => promo.id !== action.id) };
    case "publish":
      return {
        ...state,
        published: true,
        slug: action.slug,
        sites: state.sites.map((site) =>
          site.id === state.activeSiteId ? { ...site, slug: action.slug, status: "published" } : site,
        ),
      };
    case "domain":
      return { ...state, domain: action.domain, domainStatus: action.status };
    case "support":
      return { ...state, support: action.support };
    case "set-plan":
      return { ...state, account: { ...state.account, plan: action.plan } };
    case "add-site": {
      const id = uid("site");
      return {
        ...state,
        sites: [
          {
            id,
            name: action.name || "Yangi sayt",
            slug: action.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || id,
            status: "draft",
            niche: action.niche,
            template: "Yangi",
          },
          ...state.sites,
        ],
        activeSiteId: id,
      };
    }
    default:
      return state;
  }
}

type Store = AppState & {
  toast: (tone: "success" | "error" | "info", text: string) => void;
  dismissToast: (id: string) => void;
  patchAuth: (patch: Partial<AppState["auth"]>) => void;
  patchOnboarding: (patch: Partial<AppState["onboarding"]>) => void;
  patchAccount: (patch: Partial<AppState["account"]>) => void;
  selectSection: (id: string | null) => void;
  patchSection: (id: string, data: Section["data"]) => void;
  toggleSection: (id: string) => void;
  moveSection: (id: string, dir: -1 | 1) => void;
  reorderSection: (from: string, to: string) => void;
  addSection: (section: Section, afterId?: string) => void;
  removeSection: (id: string) => void;
  patchStyle: (patch: Partial<SiteStyle>) => void;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  upsertProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  toggleProduct: (id: string) => void;
  setCustomerNote: (id: string, note: string) => void;
  upsertPromo: (promo: Promo) => void;
  togglePromo: (id: string) => void;
  removePromo: (id: string) => void;
  publish: (slug: string) => void;
  setDomain: (domain: string, status: AppState["domainStatus"]) => void;
  setSupport: (support: AppState["support"]) => void;
  setPlan: (plan: PlanId) => void;
  addSite: (niche: NicheId, name: string) => void;
  newId: (prefix: string) => string;
};

const Ctx = createContext<Store | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createSeed);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        if (parsed?.sections && parsed?.products) dispatch({ type: "hydrate", state: { ...createSeed(), ...parsed } });
      }
    } catch {
      /* ignore broken session */
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    sessionStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (!state.toasts.length) return;
    const timers = state.toasts.map((toast) =>
      window.setTimeout(() => dispatch({ type: "dismiss-toast", id: toast.id }), 3200),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [state.toasts]);

  const api = useMemo<Store>(
    () => ({
      ...state,
      toast: (tone, text) => dispatch({ type: "toast", tone, text }),
      dismissToast: (id) => dispatch({ type: "dismiss-toast", id }),
      patchAuth: (patch) => dispatch({ type: "auth", patch }),
      patchOnboarding: (patch) => dispatch({ type: "onboarding", patch }),
      patchAccount: (patch) => dispatch({ type: "account", patch }),
      selectSection: (id) => dispatch({ type: "select-section", id }),
      patchSection: (id, data) => dispatch({ type: "patch-section", id, data }),
      toggleSection: (id) => dispatch({ type: "toggle-section", id }),
      moveSection: (id, dir) => dispatch({ type: "move-section", id, dir }),
      reorderSection: (from, to) => dispatch({ type: "reorder-section", from, to }),
      addSection: (section, afterId) => dispatch({ type: "add-section", section, afterId }),
      removeSection: (id) => dispatch({ type: "remove-section", id }),
      patchStyle: (patch) => dispatch({ type: "style", patch }),
      setOrderStatus: (id, status) => dispatch({ type: "order-status", id, status }),
      upsertProduct: (product) => dispatch({ type: "upsert-product", product }),
      removeProduct: (id) => dispatch({ type: "remove-product", id }),
      toggleProduct: (id) => dispatch({ type: "toggle-product", id }),
      setCustomerNote: (id, note) => dispatch({ type: "customer-note", id, note }),
      upsertPromo: (promo) => dispatch({ type: "upsert-promo", promo }),
      togglePromo: (id) => dispatch({ type: "toggle-promo", id }),
      removePromo: (id) => dispatch({ type: "remove-promo", id }),
      publish: (slug) => dispatch({ type: "publish", slug }),
      setDomain: (domain, status) => dispatch({ type: "domain", domain, status }),
      setSupport: (support) => dispatch({ type: "support", support }),
      setPlan: (plan) => dispatch({ type: "set-plan", plan }),
      addSite: (niche, name) => dispatch({ type: "add-site", niche, name }),
      newId: uid,
    }),
    [state],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useApp() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useApp provider yo'q");
  return value;
}
