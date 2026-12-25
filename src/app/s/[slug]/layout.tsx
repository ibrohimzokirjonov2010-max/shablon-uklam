import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { preload } from "react-dom";
import { goodSlug } from "@/lib/db";
import { shopFace } from "@/lib/shop-face";

/** A customer's site carries its own name and logo in the tab, on the phone's home screen and in shared links. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const face = await shopFace(slug);
  if (!face) return {};
  const icon = face.logo.startsWith("https://") ? face.logo : `/s/${slug}/belgi`;
  return {
    title: face.name,
    description: face.text,
    applicationName: face.name,
    manifest: `/s/${slug}/manifest.json`,
    icons: { icon, apple: `/s/${slug}/belgi?o=180` },
    appleWebApp: { title: face.name },
    openGraph: { type: "website", siteName: face.name, locale: "uz_UZ", title: face.name, description: face.text, images: face.photo ? [icon] : [] },
    twitter: { card: "summary", images: face.photo ? [icon] : [] },
  };
}

// Do'kon sahifasining tepasi binafsha emas, oq.
export const viewport: Viewport = { themeColor: "#ffffff" };

/** The shop's goods are asked for together with the page's own files, not after them. */
async function Early({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (goodSlug(slug)) preload(`/api/sayt?slug=${encodeURIComponent(slug)}`, { as: "fetch", crossOrigin: "anonymous" });
  return null;
}

export default function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  return <><Suspense><Early params={params} /></Suspense>{children}</>;
}
