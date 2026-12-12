import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import { languages, localePath } from "./office";

const translations = { en, fr };
export type RouteProps = { params: Promise<{ locale?: string[] }> };

export async function localizedPage(params: RouteProps["params"]) {
  const { locale = [] } = await params;
  const language = languages.find((code) => code === (locale[0] ?? "fr"));
  if (!language || locale.length > 1) notFound();
  return { language, copy: translations[language] };
}

export { localePath };

export function languageAlternates() {
  return { fr: localePath("fr"), en: localePath("en"), "x-default": localePath("fr") };
}

// Use the public site origin when configured; previews also get valid absolute links.
export async function siteUrl() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL).origin;
  const requestHeaders = await headers();
  const host = (requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000").split(",")[0].trim();
  const protocol = /^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? "http" : "https";
  return new URL(`${protocol}://${host}`).origin;
}
