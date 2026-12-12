import { SiteHeader } from "@/components/SiteHeader";
import { MobileCallBar } from "@/components/Actions";
import { Hero, Benefits } from "@/components/Opening";
import { Orientation, Steps, Eligibility } from "@/components/Opportunity";
import { Faq, Closing, SiteFooter } from "@/components/Contact";
import { languages } from "@/lib/office";
import { localizedPage, type RouteProps } from "@/lib/site";

// GitHub Pages cannot issue the server redirect, so also serve old /fr/ links
// with the root as their canonical URL.
export function generateStaticParams() {
  return [{ locale: [] }, ...languages.map((code) => ({ locale: [code] }))];
}

export default async function Home({ params }: RouteProps) {
  const { language, copy } = await localizedPage(params);
  const { nav, navigation, descriptor, callLabel, menu, close } = copy;
  const page = { language, copy };
  const questions = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: language,
    mainEntity: copy.faq.items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <a className="skip-link" href="#main">{copy.skip}</a>
      <SiteHeader language={language} copy={{ nav, navigation, descriptor, callLabel, menu, close, language: copy.language }} />
      <main id="main">
        <Hero {...page} />
        <Benefits copy={copy.benefits} />
        <Orientation {...page} />
        <Steps {...page} />
        <Eligibility {...page} />
        <Faq {...page} />
        <Closing {...page} />
      </main>
      <SiteFooter {...page} />
      <MobileCallBar language={language} label={copy.callNow} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(questions).replace(/</g, "\\u003c") }} />
    </>
  );
}
