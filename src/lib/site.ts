import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import type { Language } from "./office";

const translations = { en, fr };
export type RouteProps = { params: Promise<{ locale?: string[] }> };

export async function localizedPage(params: RouteProps["params"]) {
  const { locale = [] } = await params;
  if (locale.length > 1 || (locale.length === 1 && locale[0] !== "en")) notFound();
  // French is the primary language of Réunion Island, so it lives at the root.
  const language: Language = locale.length ? "en" : "fr";
  return { language, copy: translations[language] };
}

export { localePath } from "./office";

export function languageAlternates() {
  return { fr: "/", en: "/en", "x-default": "/" };
}

// Use the public site origin when configured; previews also get valid absolute links.
export async function siteUrl() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL).origin;
  const requestHeaders = await headers();
  const host = (requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000").split(",")[0].trim();
  const protocol = /^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? "http" : "https";
  return new URL(`${protocol}://${host}`).origin;
}
