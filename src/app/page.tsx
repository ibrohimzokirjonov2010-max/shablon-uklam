import type { Metadata } from "next";
import { Landing } from "@/components/landing";
import { MarketingShell } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Sayt Studio: biznesingizga sayt va buyurtmalar paneli",
  description: "Biznesingiz nomini yozing va saytingizni shu zahoti ko'ring. Fast-food, stomatologiya, salon, atir, kiyim va boshqa yo'nalishlar uchun. Yasab ko'rish bepul.",
};

export default function HomePage() {
  return <MarketingShell><Landing /></MarketingShell>;
}
