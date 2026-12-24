import type { Metadata } from "next";
import { AuthBack } from "@/components/auth-back";

export const metadata: Metadata = { title: "Google bilan kirish: Sayt Studio", robots: { index: false } };
export default function GoogleBackPage() { return <AuthBack />; }
