import type { Metadata } from "next";
import { Auth } from "@/components/auth";
import { googleId } from "@/lib/google";

export const metadata: Metadata = { title: "Ro'yxatdan o'tish: Sayt Studio", description: "Google yoki telefon raqam bilan ro'yxatdan o'ting va biznesingizga sayt oching." };
export default function RegisterPage() { return <Auth register google={googleId} />; }
