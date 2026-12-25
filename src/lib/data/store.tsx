"use client";

import {
  createContext,
  startTransition,
  useContext,
  Fragment,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import { createSeed, SAMPLE_OWNER } from "./seed";
import { buildTemplate, type TemplateInfo } from "@/lib/templates";
import { isTrial } from "./types";
import type { AppState, NicheId, Order, OrderStatus, PlanId, Product, Promo, Section, SiteContent, SiteStyle } from "./types";

const KEY = "saytstudio-state-v5";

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
  | { type: "note"; id: string; note: string }
  | { type: "upsert-promo"; promo: Promo }
  | { type: "toggle-promo"; id: string }
  | { type: "remove-promo"; id: string }
  | { type: "publish"; slug: string; online?: boolean; token?: string }
  | { type: "hold"; slug: string; token: string }
  | { type: "open-site"; id: string }
  | { type: "delete-site"; id: string }
  | { type: "rename-site"; name: string }
  | { type: "add-order"; order: Order }
  | { type: "set-orders"; siteId: string; orders: Order[] }
  | { type: "domain"; domain: string; status: AppState["domainStatus"] }
  | { type: "support"; support: AppState["support"] }
  | { type: "set-plan"; plan: PlanId }
  | { type: "add-site"; niche: NicheId; name: string }
  | { type: "link-site"; site: ServerSite }
  | { type: "restore-sites"; sites: ServerSite[]; phone: string }
  | { type: "apply-template"; id: string; title: string; info: TemplateInfo; primary?: string }
  | { type: "create-site"; pack: NewSite }
  | { type: "remove-order"; id: string }
  | { type: "set-site"; sections: Section[]; style: SiteStyle; products: Product[]; promos?: Promo[] };

/** A finished site from the "Saytimni yaratish" flow: the template already filled with the owner's facts. */
export type NewSite = { id: string; name: string; slug: string; niche: NicheId; template: string; sections: Section[]; style: SiteStyle; products: Product[]; owner: string; phone: string };

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

const LAST = "saytstudio-mening-saytim";

const contentOf = (state: AppState): SiteContent => ({
  sections: state.sections, style: state.style, products: state.products, orders: state.orders, promos: state.promos,
  published: state.published, slug: state.slug, domain: state.domain, domainStatus: state.domainStatus, online: state.online, token: state.token,
});

/** Older saved states mixed the sample shops with the owner's own sites; only the open own site had its content. */
/** The old demo profile ("Ibrohim Hasanov") that every visitor used to see before logging in. */
const OLD_DEMO = new Set(["Ibrohim Hasanov", "ibrohim@modauz.uz"]);

function cleanOld(state: AppState): AppState {
  if (OLD_DEMO.has(state.account.name) || OLD_DEMO.has(state.account.email)) {
    state = { ...state, account: { ...state.account, name: OLD_DEMO.has(state.account.name) ? "" : state.account.name, email: OLD_DEMO.has(state.account.email) ? "" : state.account.email, phone: state.own ? state.account.phone : "" } };
  }
  const mine = state.sites.find((site) => site.id === state.activeSiteId && site.id.startsWith("site-"));
  if (state.own || !mine) return state;
  return {
    ...state, own: true, sites: [mine], saved: {}, orders: [], customers: [], promos: [], domain: "", domainStatus: "idle",
    account: { ...state.account, name: "", phone: state.onboarding.phone, email: "", plan: "start" },
  };
}

/** A site the owner published from another device, as the login answer gives it. */
export type ServerSite = { slug: string; name: string; token: string; data: { sections?: Section[]; style?: SiteStyle; products?: Product[]; promos?: Promo[]; niche?: NicheId; template?: string } };

/** After an SMS login: the owner's published sites that this browser does not have yet are added; nothing here is overwritten. */
function restoreSites(state: AppState, list: ServerSite[], phone: string): AppState {
  const missing = list.filter((one) => one.data?.sections && one.data.style && one.data.products && !(state.own && state.sites.some((site) => site.slug === one.slug && site.status === "published")));
  if (!missing.length) return state;
  const base: AppState = state.own ? state : { ...state, own: true, sites: [], saved: {}, orders: [], customers: [], promos: [], domain: "", domainStatus: "idle" };
  const cards = missing.map((one) => ({ id: uid("site"), name: one.name, slug: one.slug, status: "published" as const, niche: one.data.niche ?? "boshqa", template: one.data.template ?? "Shablon" }));
  const contents: Record<string, SiteContent> = Object.fromEntries(missing.map((one, index) => [cards[index].id, {
    sections: one.data.sections!, style: one.data.style!, products: one.data.products!, promos: one.data.promos ?? [], orders: [],
    published: true, slug: one.slug, domain: "", domainStatus: "idle" as const, online: true, token: one.token,
  }]));
  if (state.own) return { ...base, sites: [...base.sites, ...cards], saved: { ...base.saved, ...contents } };
  const [first] = cards;
  const rest = Object.fromEntries(Object.entries(contents).filter(([id]) => id !== first.id));
  return {
    ...base, ...contents[first.id], sites: cards, saved: rest, activeSiteId: first.id, selectedSectionId: "hero",
    account: { ...base.account, name: first.name, phone, email: "" },
  };
}

/** The owner opened the shop from another device: its server copy becomes the open site here. */
function linkSite(state: AppState, one: ServerSite): AppState {
  const { sections, style, products } = one.data;
  if (!sections || !style || !products) return state;
  const old = state.own ? state.sites.find((site) => site.slug === one.slug && site.status === "published") : undefined;
  const id = old?.id ?? uid("site");
  const card = { id, name: one.name, slug: one.slug, status: "published" as const, niche: one.data.niche ?? old?.niche ?? "boshqa", template: one.data.template ?? old?.template ?? "Shablon" };
  const content: SiteContent = { sections, style, products, promos: one.data.promos ?? [], orders: [], published: true, slug: one.slug, domain: "", domainStatus: "idle", online: true, token: one.token };
  if (!state.own) return { ...state, ...content, own: true, sites: [card], saved: {}, customers: [], activeSiteId: id, selectedSectionId: "hero", account: { ...state.account, name: "", phone: "", email: "" } };
  const saved = { ...state.saved, ...(state.activeSiteId === id ? {} : { [state.activeSiteId]: contentOf(state) }) };
  delete saved[id];
  return { ...state, ...content, sites: [card, ...state.sites.filter((site) => site.id !== id)], saved, activeSiteId: id, selectedSectionId: "hero" };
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
    case "note": {
      const rest = state.customers.filter((customer) => customer.id !== action.id);
      return { ...state, customers: [...rest, { id: action.id, name: "", phone: action.id, orders: 0, spent: 0, lastOrder: "", tags: [], note: action.note }] };
    }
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
    // The site waits on the server for its payment: the owner already holds its key, visitors do not see it yet.
    case "hold":
      return { ...state, token: action.token, slug: action.slug, sites: state.sites.map((site) => (site.id === state.activeSiteId ? { ...site, slug: action.slug } : site)) };
    case "publish":
      return {
        ...state,
        // Real customers start here: the trial must not stand among their orders and sums.
        orders: state.orders.filter((order) => !isTrial(order)),
        published: true,
        online: action.online ?? state.online,
        token: action.token ?? state.token,
        slug: action.slug,
        sites: state.sites.map((site) =>
          site.id === state.activeSiteId ? { ...site, slug: action.slug, status: "published" } : site,
        ),
      };
    case "open-site": {
      const next = state.saved[action.id];
      if (action.id === state.activeSiteId || !next) return state;
      return { ...state, ...next, saved: { ...state.saved, [state.activeSiteId]: contentOf(state) }, activeSiteId: action.id, selectedSectionId: "hero" };
    }
    case "delete-site": {
      const sites = state.sites.filter((site) => site.id !== action.id);
      const saved = { ...state.saved };
      delete saved[action.id];
      if (action.id !== state.activeSiteId) return { ...state, sites, saved };
      const next = sites.find((site) => saved[site.id]);
      // Oxirgi sayt o'chirilsa, kabinet yana bo'sh holatga qaytadi.
      if (!next) return { ...createSeed(), toasts: state.toasts };
      return { ...state, ...saved[next.id], sites, saved, activeSiteId: next.id, selectedSectionId: "hero" };
    }
    case "rename-site":
      return { ...state, sites: state.sites.map((site) => (site.id === state.activeSiteId ? { ...site, name: action.name } : site)) };
    case "add-order":
      return { ...state, orders: [action.order, ...state.orders] };
    case "set-orders": {
      if (action.siteId !== state.activeSiteId) return state;
      // The server knows nothing of the owner's trial, so its list must not wipe it out.
      const trial = state.orders.filter((order) => isTrial(order) && Date.now() - Date.parse(order.at ?? "") < 86_400_000);
      const orders = [...trial, ...action.orders];
      return JSON.stringify(state.orders) === JSON.stringify(orders) ? state : { ...state, orders };
    }
    case "domain":
      return { ...state, domain: action.domain, domainStatus: action.status };
    case "support":
      return { ...state, support: action.support };
    case "set-plan":
      return { ...state, account: { ...state.account, plan: action.plan } };
    case "apply-template": {
      // Tayyor shablon: yangi sayt ochiladi va muharrir shu shablon bilan to'ladi.
      const pack = buildTemplate(action.id, action.info);
      const id = uid("site");
      const name = action.info.name?.trim() || action.title;
      const base = name.toLowerCase().replace(/['‘’ʻ`]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 36).replace(/-$/, "");
      const wanted = base.length < 3 ? `${base || "sayt"}-${id.slice(-4)}` : base;
      // Namuna saytlar faqat dizayn uchun: egasining birinchi sayti ochilganda ular yo'qoladi.
      // Shu nomdagi chop etilmagan qoralama almashtiriladi, nusxasi ko'paymaydi.
      const twin = (site: AppState["sites"][number]) => site.status === "draft" && site.name === name;
      const mine = state.own ? state.sites.filter((site) => !twin(site)) : [];
      const kept = Object.fromEntries(Object.entries(state.saved).filter(([key]) => mine.some((site) => site.id === key)));
      const slug = mine.some((site) => site.slug === wanted) ? `${wanted}-${mine.length + 1}` : wanted;
      return {
        ...state,
        own: true,
        online: false,
        token: "",
        saved: mine.some((site) => site.id === state.activeSiteId) ? { ...kept, [state.activeSiteId]: contentOf(state) } : kept,
        orders: [],
        customers: [],
        promos: [],
        domain: "",
        domainStatus: "idle",
        account: state.own ? state.account : { ...state.account, name, phone: action.info.phone ?? "", email: "", plan: "start" },
        sections: pack.sections,
        style: action.primary ? { ...pack.style, primary: action.primary } : pack.style,
        products: pack.products,
        selectedSectionId: "hero",
        sites: [{ id, name, slug, status: "draft", niche: pack.niche, template: action.title }, ...mine],
        activeSiteId: id,
        slug,
        published: false,
      };
    }
    case "create-site": {
      // Faqat egasining o'z saytlari qoladi; namuna do'kon ma'lumotlari o'chadi. Shu nomdagi qoralama almashtiriladi.
      const pack = action.pack;
      const mine = state.own ? state.sites.filter((site) => !(site.status === "draft" && (site.name === pack.name || site.id === pack.id))) : [];
      const kept = Object.fromEntries(Object.entries(state.saved).filter(([key]) => mine.some((site) => site.id === key)));
      const taken = (slug: string) => mine.some((site) => site.slug === slug);
      let slug = pack.slug;
      for (let n = 2; taken(slug); n++) slug = `${pack.slug}-${n}`;
      return {
        ...state,
        own: true, online: false, token: "",
        saved: mine.some((site) => site.id === state.activeSiteId) ? { ...kept, [state.activeSiteId]: contentOf(state) } : kept,
        orders: [], customers: [], promos: [], domain: "", domainStatus: "idle",
        account: { ...state.account, name: pack.owner || (state.account.name !== SAMPLE_OWNER && state.account.name) || "", phone: pack.phone || state.account.phone, email: state.own ? state.account.email : "" },
        sections: pack.sections, style: pack.style, products: pack.products, selectedSectionId: "hero",
        sites: [{ id: pack.id, name: pack.name, slug, status: "draft", niche: pack.niche, template: pack.template }, ...mine],
        activeSiteId: pack.id, slug, published: false,
      };
    }
    case "set-site":
      return { ...state, sections: action.sections, style: action.style, products: action.products, promos: action.promos ?? state.promos };
    case "remove-order":
      return { ...state, orders: state.orders.filter((order) => order.id !== action.id) };
    case "link-site":
      return linkSite(state, action.site);
    case "restore-sites":
      return restoreSites(state, action.sites, action.phone);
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

/** What "Orqaga" brings back: the site itself, never orders or notices. */
type Snap = Pick<AppState, "sections" | "style" | "products">;
type History = { now: AppState; past: Snap[]; future: Snap[]; last: string };
const snap = ({ sections, style, products }: AppState): Snap => ({ sections, style, products });

function timeline(old: History, action: Action | { type: "undo" } | { type: "redo" }): History {
  if (action.type === "undo" || action.type === "redo") {
    const back = action.type === "undo";
    const from = back ? old.past : old.future;
    const target = from.at(-1);
    if (!target) return old;
    const rest = from.slice(0, -1);
    const other = [...(back ? old.future : old.past), snap(old.now)];
    return { now: { ...old.now, ...target }, past: back ? rest : other, future: back ? other : rest, last: "" };
  }
  const now = reducer(old.now, action);
  if (now === old.now) return old;
  if (["hydrate", "open-site", "delete-site", "apply-template", "create-site", "link-site"].includes(action.type)) return { now, past: [], future: [], last: "" };
  if (now.sections === old.now.sections && now.style === old.now.style && now.products === old.now.products) return { ...old, now };
  // Bitta maydonga yozish yoki bitta surgichni surish bitta qadam hisoblanadi.
  const key = action.type === "patch-section" ? `${action.id}:${Object.keys(action.data)}` : action.type === "style" ? `style:${Object.keys(action.patch)}` : "";
  return { now, past: key && key === old.last ? old.past : [...old.past, snap(old.now)].slice(-50), future: [], last: key };
}

export type Store = AppState & {
  undo: () => void;
  redo: () => void;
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
  /** Saves a note about a customer, sample or real. */
  upsertNote: (id: string, note: string) => void;
  upsertPromo: (promo: Promo) => void;
  togglePromo: (id: string) => void;
  removePromo: (id: string) => void;
  hold: (slug: string, token: string) => void;
  publish: (slug: string, server?: { online: boolean; token: string }) => void;
  openSite: (id: string) => void;
  deleteSite: (id: string) => void;
  renameSite: (name: string) => void;
  addOrder: (order: Order) => void;
  setOrders: (siteId: string, orders: Order[]) => void;
  setDomain: (domain: string, status: AppState["domainStatus"]) => void;
  setSupport: (support: AppState["support"]) => void;
  setPlan: (plan: PlanId) => void;
  addSite: (niche: NicheId, name: string) => void;
  restoreSites: (sites: ServerSite[], phone: string) => void;
  /** Opens the shop taken from another device. */
  linkSite: (site: ServerSite) => void;
  applyTemplate: (id: string, title: string, info: TemplateInfo, primary?: string) => void;
  createSite: (pack: NewSite) => void;
  removeOrder: (id: string) => void;
  /** Applies an approved AI Editor change in one step, so "Orqaga" brings back the whole change. */
  setSite: (site: { sections: Section[]; style: SiteStyle; products: Product[]; promos?: Promo[] }) => void;
  newId: (prefix: string) => string;
};

const Ctx = createContext<Store | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [{ now: state, past, future }, dispatch] = useReducer(timeline, undefined, (): History => ({ now: createSeed(), past: [], future: [], last: "" }));
  const canUndo = past.length > 0;
  const canRedo = future.length > 0;
  const seed = useRef(state);
  const full = useRef(false);
  const [restored, markRestored] = useReducer(() => true, false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY) ?? localStorage.getItem(LAST);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        if (parsed?.sections && parsed?.products) {
          // Daraxt saqlangan ma'lumot bilan qayta o'rnatiladi: kech ulanadigan qismlar server HTML bilan to'qnashmaydi.
          // "Transition": panelning o'z fayli yetib kelguncha oraliqda bo'sh oyna ko'rinmaydi.
          startTransition(() => { dispatch({ type: "hydrate", state: cleanOld({ ...createSeed(), ...parsed }) }); markRestored(); });
        }
      }
    } catch {
      /* ignore broken session */
    }
  }, []);

  // Yozish har harfda emas, qisqa tanaffusda bajariladi: rasmi ko'p saytda ham yozish va bosish silliq qoladi. Oyna yopilsa, darrov yoziladi.
  const keep = useRef<(() => void) | null>(null);
  useEffect(() => {
    const flush = () => { keep.current?.(); keep.current = null; };
    const hide = () => { if (document.hidden) flush(); };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", hide);
    return () => { flush(); window.removeEventListener("pagehide", flush); document.removeEventListener("visibilitychange", hide); };
  }, []);
  useEffect(() => {
    if (state === seed.current) return;
    const save = () => {
    const text = JSON.stringify({ ...state, toasts: [] });
    try {
      sessionStorage.setItem(KEY, text);
      // Egasining sayti brauzer yopilsa ham qoladi; namuna do'kon esa faqat shu oynada.
      if (state.own) localStorage.setItem(LAST, text);
      else localStorage.removeItem(LAST);
      full.current = false;
    } catch {
      if (full.current) return;
      full.current = true;
      dispatch({ type: "toast", tone: "error", text: "Brauzer xotirasi to'ldi: oxirgi o'zgarish saqlanmadi. Bir nechta rasmni o'chiring." });
    }
    };
    keep.current = save;
    const timer = window.setTimeout(() => { if (keep.current === save) keep.current = null; save(); }, 220);
    return () => window.clearTimeout(timer);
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
      undo: () => {
        dispatch({ type: "undo" });
        dispatch({ type: "toast", tone: "info", text: canUndo ? "Oxirgi o'zgarish qaytarildi" : "Qaytaradigan o'zgarish yo'q" });
      },
      redo: () => {
        dispatch({ type: "redo" });
        dispatch({ type: "toast", tone: "info", text: canRedo ? "Qayta qo'llandi" : "Qayta qo'llaydigan o'zgarish yo'q" });
      },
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
      upsertNote: (id, note) => dispatch(state.own ? { type: "note", id, note } : { type: "customer-note", id, note }),
      upsertPromo: (promo) => dispatch({ type: "upsert-promo", promo }),
      togglePromo: (id) => dispatch({ type: "toggle-promo", id }),
      removePromo: (id) => dispatch({ type: "remove-promo", id }),
      hold: (slug, token) => dispatch({ type: "hold", slug, token }),
      publish: (slug, server) => dispatch({ type: "publish", slug, ...server }),
      openSite: (id) => dispatch({ type: "open-site", id }),
      deleteSite: (id) => dispatch({ type: "delete-site", id }),
      renameSite: (name) => dispatch({ type: "rename-site", name }),
      addOrder: (order) => dispatch({ type: "add-order", order }),
      setOrders: (siteId, orders) => dispatch({ type: "set-orders", siteId, orders }),
      setDomain: (domain, status) => dispatch({ type: "domain", domain, status }),
      setSupport: (support) => dispatch({ type: "support", support }),
      setPlan: (plan) => dispatch({ type: "set-plan", plan }),
      addSite: (niche, name) => dispatch({ type: "add-site", niche, name }),
      restoreSites: (sites, phone) => dispatch({ type: "restore-sites", sites, phone }),
      linkSite: (site) => dispatch({ type: "link-site", site }),
      applyTemplate: (id, title, info, primary) => dispatch({ type: "apply-template", id, title, info, primary }),
      createSite: (pack) => dispatch({ type: "create-site", pack }),
      removeOrder: (id) => dispatch({ type: "remove-order", id }),
      setSite: (site) => dispatch({ type: "set-site", ...site }),
      newId: uid,
    }),
    [state, canUndo, canRedo],
  );

  return <Ctx.Provider value={api}><Fragment key={restored ? "saved" : "seed"}>{children}</Fragment></Ctx.Provider>;
}

/** Shows other orders or promo codes to the screens inside, without touching the saved state. */
export function AppLayer({ patch, children }: { patch: Partial<Store> | null; children: ReactNode }) {
  const base = useContext(Ctx);
  const value = useMemo(() => (base && patch ? { ...base, ...patch } : base), [base, patch]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useApp provider yo'q");
  return value;
}
