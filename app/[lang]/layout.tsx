import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/Header";
import { getDict, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400"],
  variable: "--font-sans",
  display: "swap",
});

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL("https://katera.example"), // замініть на свій домен
    title: t.meta.title,
    description: t.meta.description,
    alternates: { languages: { en: "/en", ru: "/ru" } },
    openGraph: { title: t.meta.title, description: t.meta.description, images: ["/og.jpg"], type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);

  return (
    <html lang={lang} className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Header lang={lang} t={{ header: t.header, nav: t.nav }} />
        {children}
      </body>
    </html>
  );
}
