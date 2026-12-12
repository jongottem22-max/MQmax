import { ArrowUp, MapPin, Phone, Plus } from "lucide-react";
import { office } from "@/lib/office";
import { Brand } from "./Brand";
import { CallLink } from "./CallLink";
import { CallButton, type ContentProps } from "./Actions";

export function Faq({ language, copy }: ContentProps) {
  const { faq } = copy;
  return (
    <section className="faq content-band wrap" id="faq" aria-labelledby="faq-heading">
      <div className="faq-intro">
        <h2 id="faq-heading">{faq.title}</h2>
        <p>{faq.intro}</p>
        <CallLink language={language} placement="faq" className="inline-phone" label={`${copy.callLabel} ${office.local}`}>
          <Phone size={21} strokeWidth={2.1} aria-hidden="true" />{office.local}
        </CallLink>
      </div>
      <div className="questions">
        {faq.items.map(({ question, answer }) => (
          <details key={question} name="frequently-asked">
            <summary>{question}<span aria-hidden="true"><Plus size={20} strokeWidth={2} /></span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Closing({ language, copy }: ContentProps) {
  return (
    <section className="closing" aria-labelledby="closing-heading" id="contact">
      <div className="wrap">
        <h2 id="closing-heading">{copy.closing.title}</h2>
        <p>{copy.closing.intro}</p>
        <CallButton language={language} text={copy.callNow} placement="closing" />
      </div>
    </section>
  );
}

export function SiteFooter({ language, copy }: ContentProps) {
  const { footer } = copy;
  return (
    <footer className="site-footer wrap" aria-label="Réunion Online Work">
      <div className="footer-main">
        <Brand descriptor={copy.descriptor} />
        <address>
          <span><MapPin size={19} aria-hidden="true" />{copy.location}</span>
          <CallLink language={language} placement="footer"><Phone size={18} aria-hidden="true" />{office.international}</CallLink>
        </address>
        <a className="back-link" href="#overview">{footer.back}<span><ArrowUp size={18} aria-hidden="true" /></span></a>
      </div>
      <div className="footer-legal">
        <p>{footer.note}</p>
        <p className="footer-legal-labels">
          <span>{footer.privacy.title}</span>
          <span>{footer.legal.title}</span>
        </p>
      </div>
    </footer>
  );
}
