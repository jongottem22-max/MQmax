import Image from "next/image";
import { Check, CircleEuro, MessagesSquare, PhoneCall, Presentation } from "lucide-react";
import { office } from "@/lib/office";
import { CallButton, type ContentProps } from "./Actions";
import { Brush, Rays, StepArrow } from "./Accents";
import { CallLink } from "./CallLink";

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((point) => <li key={point}><span><Check size={15} strokeWidth={3} aria-hidden="true" /></span>{point}</li>)}
    </ul>
  );
}

export function Orientation({ language, copy }: ContentProps) {
  const { orientation } = copy;
  return (
    <section className="orientation content-band" id="orientation" aria-labelledby="orientation-heading">
      <div className="wrap split">
        <div className="band-photo orientation-photo">
          <Image src="/images/orientation.webp" alt={orientation.alt} fill quality={85} sizes="(max-width: 850px) 94vw, (max-width: 1260px) 63vw, 850px" />
          <Rays />
        </div>
        <div className="band-copy">
          <p className="eyebrow"><CircleEuro size={21} strokeWidth={2.25} aria-hidden="true" />{orientation.label}</p>
          <h2 id="orientation-heading">
            {orientation.before}{" "}<span className="accent-word">{orientation.emphasis}<Brush /></span>{" "}{orientation.after}
          </h2>
          <p>{orientation.intro}</p>
          <Checklist items={orientation.points} />
          <CallButton language={language} text={orientation.call} label={orientation.callLabel} placement="orientation" color="gold" />
          <p className="conditions">{orientation.note}</p>
        </div>
      </div>
    </section>
  );
}

export function Steps({ language, copy }: ContentProps) {
  const { steps } = copy;
  const items = [
    { title: steps.first, text: steps.firstBody, icon: PhoneCall },
    { title: steps.second, text: steps.secondBody, icon: MessagesSquare },
    { title: steps.third, text: steps.thirdBody, icon: Presentation },
  ];
  return (
    <section className="steps wrap content-band" id="how-it-works" aria-labelledby="steps-heading">
      <h2 className="section-heading" id="steps-heading">{steps.title}</h2>
      <ol className="step-list">
        {items.map(({ title, text, icon: Icon }, index) => (
          <li key={title}>
            <div className="step-icon" aria-hidden="true"><Icon size={37} strokeWidth={1.85} /><span>{index + 1}</span></div>
            <div>
              <h3>{title}</h3>
              <p>
                {text}{index === 0 && <>{" "}<CallLink className="text-phone" language={language} placement="steps">{office.local}</CallLink>.</>}
              </p>
            </div>
            {index < 2 && <StepArrow />}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Eligibility({ language, copy }: ContentProps) {
  const { eligibility } = copy;
  return (
    <section className="eligibility content-band" id="who-can-apply" aria-labelledby="eligibility-heading">
      <div className="wrap split">
        <div className="band-copy">
          <h2 id="eligibility-heading">{eligibility.title}</h2>
          <p>{eligibility.intro}</p>
          <Checklist items={eligibility.points} />
          <p>{eligibility.detail}</p>
          <CallButton language={language} text={eligibility.call} label={eligibility.call} placement="eligibility" withNumber={false} />
        </div>
        <div className="band-photo eligibility-photo">
          <Image src="/images/remote-work.webp" alt={eligibility.alt} fill quality={85} sizes="(max-width: 850px) 94vw, (max-width: 1260px) 63vw, 850px" />
        </div>
      </div>
    </section>
  );
}
