export type PlanId = "start" | "biznes" | "pro";
export type NicheId = "kiyim" | "atir" | "kafe" | "klinika" | "salon" | "boshqa";
export type OrderStatus = "yangi" | "jarayonda" | "yolda" | "yakunlangan" | "bekor";
export type PaymentMethod = "click" | "payme" | "uzum" | "naqd";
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
  heroLayout: "right" | "left" | "full" | "center" | "slider" | "video";
  heroOverlay: number;
  heroHeight: "small" | "mid" | "screen";
  heroAlign: "left" | "center";
  heroBg: "color" | "image" | "gradient";
  heroColor: string;
  heroAnim: string;
};

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  salePrice?: number;
  stock: number;
  active: boolean;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
};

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
};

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

export type AppState = {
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
