import Image from "next/image";
import { ArrowDown, BriefcaseBusiness, Clock3, House, MapPin, MessagesSquare } from "lucide-react";
import type { SiteCopy } from "@/content/en";
import { CallButton, type ContentProps } from "./Actions";
import { Brush, EuroCoins, Rays, Shoreline } from "./Accents";

export function Hero({ language, copy }: ContentProps) {
  const { hero } = copy;
  return (
    <section id="overview" aria-labelledby="headline" className="hero">
      <div className="hero-visual">
        <Image
          src="/images/reunion-work-from-home.webp" alt={hero.alt} fill preload quality={90}
          sizes="(max-width: 850px) 100vw, (max-width: 1660px) 80vw, 1290px"
        />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="location"><MapPin aria-hidden="true" size={17} strokeWidth={2.3} />{copy.location}</div>
          <h1 id="headline">
            {hero.firstLine}<br />{hero.secondLine}{" "}
            <span className="accent-word">{hero.island}<Brush /></span>
          </h1>
          <p className="hero-hook"><EuroCoins />{hero.hook}</p>
          <p className="hero-intro">{hero.intro}</p>
          <div className="hero-actions">
            <CallButton language={language} text={copy.callNow} placement="hero" />
            <a className="button more-link" href="#orientation">
              {hero.more}<ArrowDown size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <Shoreline />
    </section>
  );
}

const benefitIcons = [House, Clock3, BriefcaseBusiness, MessagesSquare];

export function Benefits({ copy }: { copy: SiteCopy["benefits"] }) {
  return (
    <section className="benefits wrap" aria-labelledby="benefits-heading">
      <h2 className="section-heading" id="benefits-heading"><span>{copy.title}<Rays /></span></h2>
      <ul className="benefit-list">
        {copy.items.map((item, index) => {
          const Icon = benefitIcons[index];
          return (
            <li key={item.title}>
              <div className="benefit-icon"><Icon aria-hidden="true" size={34} strokeWidth={1.9} /></div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
