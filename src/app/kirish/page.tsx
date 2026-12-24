import type { Metadata } from "next";
import { Auth } from "@/components/auth";
import { googleId } from "@/lib/google";

export const metadata: Metadata = { title: "Kirish: Sayt Studio", description: "Sayt Studio hisobingizga Google yoki telefon raqam bilan kiring." };
export default function LoginPage() { return <Auth register={false} google={googleId} />; }
