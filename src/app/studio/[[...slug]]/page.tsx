"use client";

import { useParams } from "next/navigation";
import { StudioWorkspace } from "@/components/studio-workspace";
import {
  AccountScreen,
  AnalyticsScreen,
  BillingScreen,
  CustomersScreen,
  DomainScreen,
  HelpScreen,
  MediaScreen,
  OrdersScreen,
  PagesScreen,
  PreviewScreen,
  ProductForm,
  ProductsScreen,
  PublishScreen,
  SettingsScreen,
  StatesScreen,
} from "@/components/business-screens";

const workspace = new Set([
  undefined,
  "bolim",
  "kontent",
  "ranglar",
  "shrift",
  "sarlavha",
  "hero",
  "mahsulot-bolim",
  "afzalliklar",
  "haqida",
  "galereya",
  "savol",
  "aloqa",
  "aksiya",
  "footer",
]);

export default function StudioPage() {
  const params = useParams<{ slug?: string[] }>();
  const slug = params.slug?.[0];
  if (!slug || workspace.has(slug)) return <StudioWorkspace view={slug ?? "structure"} />;
  if (slug === "sahifalar") return <PagesScreen />;
  if (slug === "mahsulotlar") return <ProductsScreen />;
  if (slug === "mahsulot") return <ProductForm />;
  if (slug === "rasmlar") return <MediaScreen />;
  if (slug === "sozlamalar") return <SettingsScreen />;
  if (slug === "korish") return <PreviewScreen />;
  if (slug === "yordam") return <HelpScreen />;
  if (slug === "chop-etish") return <PublishScreen />;
  if (slug === "domen") return <DomainScreen />;
  if (slug === "buyurtmalar") return <OrdersScreen />;
  if (slug === "mijozlar") return <CustomersScreen />;
  if (slug === "statistika") return <AnalyticsScreen />;
  if (slug === "tarif") return <BillingScreen />;
  if (slug === "akkaunt") return <AccountScreen />;
  if (slug === "holatlar") return <StatesScreen />;
  return <StudioWorkspace view="structure" />;
}
