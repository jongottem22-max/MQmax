import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { languageAlternates, localePath, localizedPage, siteUrl, type RouteProps } from "@/lib/site";
import "../globals.css";

const jakarta = localFont({
  src: "../../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-heading",
  display: "swap",
});
const dmSans = localFont({
  src: "../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { copy, language } = await localizedPage(params);
  const path = localePath(language);
  const image = {
    url: `/images/share-${language}.jpg`,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: copy.shareImageAlt,
  };
  return {
    ...copy.meta,
    metadataBase: new URL(await siteUrl()),
    alternates: { canonical: path, languages: languageAlternates() },
    icons: { icon: { url: "/island.svg", type: "image/svg+xml" } },
    formatDetection: { telephone: false },
    openGraph: {
      ...copy.meta,
      type: "website",
      siteName: `Réunion – ${copy.descriptor}`,
      url: path,
      locale: language === "en" ? "en_RE" : "fr_RE",
      alternateLocale: language === "en" ? "fr_RE" : "en_RE",
      images: [image],
    },
    twitter: { ...copy.meta, card: "summary_large_image", images: [image] },
  };
}

export default async function RootLayout({ children, params }: RouteProps & { children: ReactNode }) {
  const { language } = await localizedPage(params);
  return (
    <html lang={language} className={`${jakarta.variable} ${dmSans.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
