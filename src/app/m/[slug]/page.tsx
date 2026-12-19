"use client";

import { notFound, useParams } from "next/navigation";
import { FullPhone } from "@/components/device";
import { PhoneBoard } from "@/components/phone-board";
import { phoneMap } from "@/components/phones";

/** Short addresses of the owner app: each opens one full phone screen. */
const screens: Record<string, [string, string]> = {
  kirish: ["52", "1"], boshlash: ["53", "1"], buyurtmalar: ["32", "1"], sayt: ["55", "1"], mahsulotlar: ["59", "1"], mahsulot: ["60", "1"],
  mijozlar: ["62", "1"], statistika: ["63", "1"], chop: ["64", "1"], yordam: ["65", "1"], yana: ["66", "1"], holat: ["67", "1"],
  ommaviy: ["68", "1"], saytlar: ["69", "1"], rang: ["58", "1"], muharrir: ["31", "1"], ovoz: ["50", "1"], aksiya: ["81", "1"],
};

/** These addresses have their own three-phone sheet on a wide screen. */
const sheets = ["buyurtmalar", "muharrir", "ovoz", "aksiya"];

export default function MobileSlug() {
  const { slug } = useParams<{ slug: string }>();
  const screen = screens[slug];
  if (!screen) notFound();
  const Screen = phoneMap[screen[0]][screen[1]];
  if (!sheets.includes(slug)) return <FullPhone><Screen /></FullPhone>;
  return <><div className="md:hidden"><FullPhone><Screen /></FullPhone></div><div className="hidden md:block"><PhoneBoard id={screen[0]} /></div></>;
}
