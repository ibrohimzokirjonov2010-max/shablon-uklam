"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ClassicEditor } from "@/components/studio-classic";
import { MediaScreen } from "@/components/studio-media";
import { ProductForm, ProductsScreen } from "@/components/studio-products";
import { SettingsScreen } from "@/components/studio-settings";
import { StudioWorkspace } from "@/components/studio-workspace";
import { AccountScreen, BillingScreen, StatesScreen } from "@/components/studio-account";
import { DomainCard, DomainScreen, HelpScreen, PreviewScreen, PublishScreen } from "@/components/studio-publish";
import { PanelBilling } from "@/components/pricing";
import { Mine, OwnAccount, OwnAnalytics, OwnSettings } from "@/components/studio-own";
import { AnalyticsScreen, CustomersScreen, OrdersScreen } from "@/components/studio-sales";

const workspace = new Set([
  undefined,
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

/** The address has its own page in the panel. */
function ToDomains() {
  const router = useRouter();
  useEffect(() => { router.replace("/kabinet/domen"); }, [router]);
  return null;
}

export default function StudioPage() {
  const params = useParams<{ slug?: string[] }>();
  const slug = params.slug?.[0];
  if (slug === "kontent" || slug === "sahifalar") return <Mine own={<StudioWorkspace view="structure" />} sample={<ClassicEditor key="kontent" view="kontent" />} />;
  if (slug === "bolim" || slug === "ranglar" || slug === "shrift") return <ClassicEditor key={slug} view={slug} />;
  if (!slug || workspace.has(slug)) return <StudioWorkspace view={slug ?? "structure"} />;
  if (slug === "mahsulotlar") return <ProductsScreen />;
  if (slug === "mahsulot") return <ProductForm />;
  if (slug === "rasmlar") return <MediaScreen />;
  if (slug === "sozlamalar") return <Mine own={<OwnSettings />} sample={<SettingsScreen domain={<DomainCard />} />} />;
  if (slug === "korish") return <PreviewScreen />;
  if (slug === "yordam") return <HelpScreen />;
  if (slug === "chop-etish") return <PublishScreen />;
  if (slug === "domen") return <Mine own={<ToDomains />} sample={<DomainScreen />} />;
  if (slug === "buyurtmalar") return <OrdersScreen />;
  if (slug === "mijozlar") return <CustomersScreen />;
  if (slug === "statistika") return <Mine own={<OwnAnalytics />} sample={<AnalyticsScreen />} />;
  if (slug === "tarif") return <Mine own={<PanelBilling />} sample={<BillingScreen />} />;
  if (slug === "akkaunt") return <Mine own={<OwnAccount />} sample={<AccountScreen />} />;
  if (slug === "holatlar") return <StatesScreen />;
  return <StudioWorkspace view="structure" />;
}
