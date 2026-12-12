import type { MetadataRoute } from "next";
import { languageAlternates, siteUrl } from "@/lib/site";

export const revalidate = false;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = await siteUrl();
  const languages = Object.fromEntries(
    Object.entries(languageAlternates()).map(([code, path]) => [code, new URL(path, url).toString()]),
  );
  return ["fr", "en"].map((code) => ({ url: languages[code], alternates: { languages } }));
}
