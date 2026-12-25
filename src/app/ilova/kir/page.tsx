"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogoMark } from "@/components/logo";
import { useApp } from "@/lib/data/store";

/** The app opens here: an owner goes to the panel, anyone else to the sign-in page. */
export default function Page() {
  const router = useRouter();
  const { own, sites } = useApp();
  const [ready, setReady] = useState(false);
  useEffect(() => { const timer = window.setTimeout(() => setReady(true), 60); return () => window.clearTimeout(timer); }, []);
  useEffect(() => { if (ready) router.replace(!own ? "/kirish" : sites.length ? "/kabinet" : "/panel"); }, [ready, own, sites.length, router]);
  return <main aria-label="Ochilmoqda" className="grid min-h-screen place-items-center bg-[#5312CC]"><LogoMark size={112} /></main>;
}
