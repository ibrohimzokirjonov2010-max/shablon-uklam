import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Montserrat, Playfair_Display, Roboto } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { CATCH } from "@/lib/install-catch";
import { Providers } from "@/components/providers";

// Faqat asosiy shriftning lotin qismi oldindan yuklanadi. Kirill va boshqa shriftlar sahifada kerak bo'lgandagina keladi.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  preload: false,
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  preload: false,
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  preload: false,
});

const roboto = Roboto({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-roboto",
  preload: false,
});

const title = "Sayt Studio: biznesingizga sayt va buyurtmalar paneli";
const description = "Saytingizni telefoningizdan ham yaratasiz. Buyurtma va yozilishlar bitta panelga tushadi.";
export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.NEXT_PUBLIC_SITE_HOST || "sayt-studio.vercel.app"}`),
  title,
  description,
  applicationName: "Sayt Studio",
  manifest: "/manifest.json",
  // Belgilar shu yerda yoziladi: mijozlar sayti (/s/...) ularni o'z logotipiga almashtiradi.
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/brand/icon.svg", type: "image/svg+xml" }], apple: "/brand/apple-icon.png" },
  appleWebApp: { title: "Sayt Studio" },
  openGraph: { type: "website", siteName: "Sayt Studio", locale: "uz_UZ", title, description, images: [{ url: "/brand/share.png", width: 1200, height: 630, alt: "Sayt Studio" }] },
  twitter: { card: "summary_large_image", images: ["/brand/share.png"] },
};
export const viewport: Viewport = { themeColor: "#0B5A3C", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="uz"
      className={`${inter.variable} ${montserrat.variable} ${playfair.variable} ${manrope.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-body">
        <script dangerouslySetInnerHTML={{ __html: CATCH }} />
        <Providers>
          <Suspense fallback={null}>{children}</Suspense>
        </Providers>
      </body>
    </html>
  );
}
