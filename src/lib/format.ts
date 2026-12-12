export function som(value: number, withUnit = true) {
  const negative = value < 0;
  const digits = Math.abs(Math.round(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const core = `${negative ? "−" : ""}${digits}`;
  return withUnit ? `${core} so'm` : core;
}

export function pct(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toLocaleString("uz-UZ", { maximumFractionDigits: 1 })}%`;
}

export const DNS = {
  aRecord: "76.76.21.21",
  cnameHost: "www",
  cnameValue: "cname.saytstudio.uz",
} as const;

export const RENEWAL = "10.01.2027";

export const PLANS = [
  {
    id: "start" as const,
    name: "Start",
    monthly: 89_000,
    sites: "1 ta sayt",
    products: "50 ta mahsulot",
    domain: false,
    orders: true,
    telegram: false,
    popular: false,
  },
  {
    id: "biznes" as const,
    name: "Biznes",
    monthly: 720_000,
    sites: "3 ta sayt",
    products: "500 ta mahsulot",
    domain: true,
    orders: true,
    telegram: true,
    popular: true,
  },
  {
    id: "pro" as const,
    name: "Pro",
    monthly: 1_490_000,
    sites: "10 ta sayt",
    products: "Cheksiz mahsulot",
    domain: true,
    orders: true,
    telegram: true,
    popular: false,
  },
];

export function yearlyPrice(monthly: number) {
  return Math.round((monthly * 12 * 0.8) / 12);
}
