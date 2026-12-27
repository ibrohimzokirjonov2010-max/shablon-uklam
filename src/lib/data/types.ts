export type PlanId = "start" | "biznes" | "pro";
export type NicheId = "kiyim" | "atir" | "kafe" | "klinika" | "salon" | "klub" | "boshqa";
export type OrderStatus = "yangi" | "jarayonda" | "tayyor" | "yolda" | "yakunlangan" | "bekor";
export type PaymentMethod = "click" | "payme" | "uzum" | "naqd" | "karta";
export type ProductGroup = "erkak" | "ayol" | "poyabzal" | "aksessuar" | "sumka" | "bosh";
export type SectionType =
  | "header"
  | "hero"
  | "categories"
  | "products"
  | "promo"
  | "about"
  | "features"
  | "testimonials"
  | "faq"
  | "gallery"
  | "contact"
  | "footer";

export type SiteStatus = "published" | "draft" | "paused";

export type Section = {
  id: string;
  type: SectionType;
  label: string;
  hidden: boolean;
  data: Record<string, string | number | boolean | string[]>;
};

export type SiteStyle = {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  paletteId: string;
  font: "Inter" | "Montserrat" | "Playfair" | "Manrope";
  headingSize: number;
  bodySize: number;
  radius: number;
  buttonStyle: "solid" | "outline" | "pill";
  density: "compact" | "normal" | "wide";
  heroLayout: "right" | "left" | "full" | "center" | "slider" | "video" | "art";
  heroOverlay: number;
  heroHeight: "small" | "mid" | "screen";
  heroAlign: "left" | "center";
  heroBg: "color" | "image" | "gradient";
  heroColor: string;
  heroAnim: string;
  /** Page background, set by the ready-made templates. */
  page?: string;
  /** One of the 40 drawn designs (public/designs/<id>.json), e.g. "atir-c3"; the sections then only carry the owner's facts. */
  design?: string;
  /** Drawn texts of the design that the owner changed; "" hides the text on the site. */
  texts?: Record<string, string>;
  /** When visitors may book a visit: days ahead, minutes between times, visits at once, hours from Monday to Sunday. */
  booking?: { on: boolean; ahead: number; step: number; seats: number; auto: boolean; set: boolean; week: [string, string][] };
  /** Delivery, payment and working hours, set in the cabinet. */
  checkout?: Checkout;
  /** Admin modules switched on by the functions chosen when the site was made; missing = on. */
  modules?: { orders?: boolean; delivery?: boolean; promos?: boolean; booking?: boolean };
  /** Timed discounts of a shop: the site counts them by itself while they run. */
  deals?: Deal[];
  /** Currency of all prices on the site; missing = so'm. */
  currency?: "uzs" | "usd";
  /** Clinic blocks the owner fills in the cabinet; a block shows on the site only when it has real entries. */
  people?: SitePeople;
  /** Ready looks of a clothes shop: goods worn together and sold together; missing = the looks the design came with. */
  looks?: SiteLook[];
  /** A computer club: its halls, prices and rules (lib/klub/catalog.ts). */
  klub?: unknown;
};

/** `image` is a cut-out for the first screen, `photo` the picture as it is; x and y (percent) say where on the picture each thing is. */
export type SiteLook = { id: string; name: string; image?: string; photo: string; hero?: boolean; items: { id: string; x?: number; y?: number }[] };

/** Doctors, before/after photos and patient reviews: only what the owner typed or uploaded. */
export type SitePeople = {
  doctors: { id: string; name: string; job: string; years: string; photo: string; /** Ids of the services this doctor does; empty = all. */ services?: string[] }[];
  cases: { id: string; title: string; before: string; after: string }[];
  reviews: { id: string; name: string; text: string; date: string }[];
};

export type Rate = { name: string; price: number; free: number; on: boolean };

/** "Qishki kolleksiya, -30%": a percent off one category ("" = all goods) between two days (dd.mm.yyyy). */
export type Deal = { id: string; title: string; percent: number; category: string; from: string; to: string; active: boolean; /** A line at the top of the site. */ banner: boolean };

export type Checkout = {
  delivery: boolean;
  pickup: boolean;
  /** Delivery price, the smallest order to deliver and the sum from which delivery is free; 0 = none. */
  price: number;
  min: number;
  free: number;
  zones: string[];
  /** Price and free limit of single zones; a zone without a row uses the common ones. */
  rates?: Rate[];
  /** Where an order can be picked up. */
  points?: { name: string; address: string }[];
  pay: PaymentMethod[];
  /** Mon–Fri, Saturday, Sunday; empty strings = closed. */
  hours: [string, string][];
};

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  /** Admin catalogue group, used by the product list in the studio. */
  group?: ProductGroup;
  price: number;
  salePrice?: number;
  stock: number;
  active: boolean;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  /** Count by size and colour; `stock` is then their sum. */
  variants?: Variant[];
  /** Cafe dishes: portions with their own price, paid extras, cooking time, more photos and marks. */
  portions?: Extra[];
  extras?: Extra[];
  prep?: string;
  images?: string[];
  featured?: boolean;
  promo?: boolean;
  /** Beauty services: length and rest in minutes, who does it and where; goods are sold at the desk. */
  minutes?: number;
  gap?: number;
  kind?: "mahsulot";
  masters?: string[];
  room?: string;
  offline?: boolean;
  /** A starting price: the site writes "dan" after it. */
  from?: boolean;
  /** Clinic services: the site shows "narxini so'rang" instead of the price. */
  hidePrice?: boolean;
  /** The "new" mark is shown until this day. */
  newTill?: string;
  /** Perfume shops: brand, bottle size, concentration, the stock that warns, search tags, the badge and an unfinished card. */
  brand?: string;
  volume?: string;
  concentration?: string;
  minStock?: number;
  /** Hide the card from the site by itself once the stock runs out. */
  autoOut?: boolean;
  tags?: string[];
  badge?: string;
  /** "2+1": two pieces bring a third one free. */
  gift?: boolean;
  /** A 3D model (GLB) of a shoe: the pair can be turned and tried on. */
  model?: string;
  draft?: boolean;
  /** Came from a connected till, e.g. "billz:<id>": its price and count follow that till. */
  ext?: string;
};

/** One size and colour of a product with its own count. */
export type Variant = { size: string; color: string; sku: string; stock: number; /** The till's own number of this size. */ ext?: string };

/** What an order took out of the stock; the server writes it when the order comes. */
export type Taken = { id: string; size: string; color: string; qty: number; ext?: string };

export type Extra = { name: string; price: number };

export type OrderItem = { name: string; qty: number; price: number; image: string; meta: string };

export type Order = {
  id: string;
  number: string;
  customer: string;
  phone: string;
  items: OrderItem[];
  total: number;
  payment: PaymentMethod;
  status: OrderStatus;
  time: string;
  address: string;
  note?: string;
  /** ISO time, only on real orders. */
  at?: string;
  /** ISO time the money came to the shop's card through HamyonAPI. */
  paidAt?: string;
  /** The server has already taken these out of the stock. */
  taken?: Taken[];
};

/** The owner's own trial made before opening the site (from the wizard "TB-…", from the site itself "S…"): it lives in this browser only, is not counted and is dropped after a day. */
export const isTrial = (order: Pick<Order, "number">) => /^(TB-|S\d)/.test(order.number);

export type Customer = {
  id: string;
  name: string;
  phone: string;
  orders: number;
  spent: number;
  lastOrder: string;
  tags: string[];
  note: string;
};

export type SiteCard = {
  id: string;
  name: string;
  slug: string;
  domain?: string;
  status: SiteStatus;
  niche: NicheId;
  template: string;
};

export type Promo = {
  id: string;
  code: string;
  type: "foiz" | "summa" | "yetkazish";
  value: number;
  used: number;
  limit: number;
  from: string;
  to: string;
  active: boolean;
  minOrder: number;
  newOnly: boolean;
};

export type Ticket = {
  id: string;
  client: string;
  subject: string;
  channel: "telegram" | "chat" | "call";
  priority: "yuqori" | "orta" | "past";
  status: "yangi" | "jarayonda" | "kutilmoqda" | "yopilgan";
  time: string;
  sla: string;
};

export type AdminClient = {
  id: string;
  name: string;
  url: string;
  owner: string;
  phone: string;
  niche: string;
  plan: PlanId;
  status: "faol" | "sinov" | "muddati" | "tolamagan" | "blok";
  mrr: number;
  sites: number;
  activity: string;
  trialEnds: string;
};

/** Everything that belongs to one site; kept for the sites that are not open right now. */
export type SiteContent = Pick<AppState, "sections" | "style" | "products" | "orders" | "promos" | "published" | "slug" | "domain" | "domainStatus" | "online" | "token">;

export type AppState = {
  /** True once the owner made a site of their own: the sample shop's orders, customers and names are gone. */
  own: boolean;
  /** The site is in the database, so everyone can open it. */
  online: boolean;
  /** Secret that proves the ownership of the published site. */
  token: string;
  saved: Record<string, SiteContent>;
  account: {
    name: string;
    phone: string;
    email: string;
    plan: PlanId;
    language: "uz" | "ru";
  };
  onboarding: {
    step: 1 | 2 | 3 | 4;
    niche: NicheId | null;
    name: string;
    about: string;
    phone: string;
    social: string;
    address: string;
    logo?: string;
    template: string;
    color: string;
  };
  auth: { mode: "register" | "login"; phone: string; codeSent: boolean; code: string };
  sites: SiteCard[];
  activeSiteId: string;
  sections: Section[];
  style: SiteStyle;
  selectedSectionId: string | null;
  products: Product[];
  orders: Order[];
  customers: Customer[];
  promos: Promo[];
  published: boolean;
  slug: string;
  slugAvailable: boolean;
  domain: string;
  domainStatus: "idle" | "checking" | "pending" | "ok";
  support: null | { client: string; reason: string; permission: "view" | "edit" };
  toasts: { id: string; tone: "success" | "error" | "info"; text: string }[];
};
