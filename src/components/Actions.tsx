import { Phone } from "lucide-react";
import type { SiteCopy } from "@/content/en";
import { office, type Language, type CallPlacement } from "@/lib/office";
import { CallLink } from "./CallLink";

export type ContentProps = { language: Language; copy: SiteCopy };

type ButtonProps = {
  language: Language;
  placement: CallPlacement;
  text: string;
  color?: "teal" | "gold" | "navy";
  label?: string;
  withNumber?: boolean;
};

export function MobileCallBar({ language, label }: { language: Language; label: string }) {
  return (
    <div className="mobile-call-bar">
      <CallLink language={language} placement="mobile-bar" className="button button-teal" label={`${label} ${office.local}`}>
        <Phone size={20} strokeWidth={2.2} aria-hidden="true" />
        <span>{label} <span className="number">{office.local}</span></span>
      </CallLink>
    </div>
  );
}

export function CallButton({ language, placement, text, color = "teal", label, withNumber = true }: ButtonProps) {
  return (
    <CallLink
      className={`button button-${color} call-button`}
      language={language} placement={placement}
      label={label ? `${label} – ${office.local}` : undefined}
    >
      <Phone size={21} strokeWidth={2.2} aria-hidden="true" />
      <span>{text}{withNumber && <>{language === "en" ? " – " : " "}<span className="number">{office.local}</span></>}</span>
    </CallLink>
  );
}
