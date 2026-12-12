export const office = {
  local: "0692 50 46 09",
  international: "+262 692 50 46 09",
  href: "tel:+262692504609",
} as const;

// French is the primary site language; English is available from the header tab.
export const languages = ["fr", "en"] as const;
export type Language = (typeof languages)[number];

export const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export function localePath(language: Language) {
  if (language === "fr") return "/";
  return staticExport ? "/en/" : "/en";
}

export const sections = ["overview", "orientation", "how-it-works", "who-can-apply", "faq"] as const;
export const callPlacements = [
  "header", "hero", "orientation", "steps", "eligibility", "faq", "closing", "footer", "notice", "mobile-bar",
] as const;
export type CallPlacement = (typeof callPlacements)[number];
