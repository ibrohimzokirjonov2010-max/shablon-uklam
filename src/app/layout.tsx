import type { Metadata } from "next";
import { Inter, Manrope, Montserrat, Playfair_Display, Roboto } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
});

const roboto = Roboto({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Sayt Studio — biznesingiz uchun sayt",
  description:
    "O'zbekiston kichik bizneslari uchun sayt konstruktori. Shablonni tanlang, ma'lumotlarni kiriting, 10 daqiqada chop eting.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="uz"
      className={`${inter.variable} ${montserrat.variable} ${playfair.variable} ${manrope.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-body">
        <Providers>
          <Suspense fallback={null}>{children}</Suspense>
        </Providers>
      </body>
    </html>
  );
}
