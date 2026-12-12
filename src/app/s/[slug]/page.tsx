"use client";

import { Storefront } from "@/components/storefront";
import { useApp } from "@/lib/data/store";

export default function PublicSite() {
  const { sites, slug } = useApp();
  const site = sites.find((item) => item.slug === slug) ?? sites[0];
  return (
    <div className="min-h-screen bg-white">
      <Storefront />
      <p className="sr-only">{site.name}</p>
    </div>
  );
}
