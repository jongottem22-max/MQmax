"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Globe, Menu, Phone, X } from "lucide-react";
import type { SiteCopy } from "@/content/en";
import { languages, localePath, office, sections, type Language } from "@/lib/office";
import { Brand } from "./Brand";
import { CallLink } from "./CallLink";

type HeaderCopy = Pick<SiteCopy, "nav" | "navigation" | "descriptor" | "callLabel" | "menu" | "close" | "language">;
const languageNames = { fr: "Français", en: "English" };
type Section = (typeof sections)[number];

export function SiteHeader({ language, copy }: { language: Language; copy: HeaderCopy }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState<Section>("overview");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const anchors = sections.map((id) => ({ id, element: document.getElementById(id) }));
    const update = () => {
      const threshold = Math.max(115, window.innerHeight * 0.3);
      let id: Section = "overview";
      for (const anchor of anchors) {
        if (anchor.element && anchor.element.getBoundingClientRect().top <= threshold) id = anchor.id;
      }
      setCurrent(id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // Anchor clicks change the hash before scrolling, so keep the translation
    // link in step even if someone switches language immediately afterwards.
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  // The translation tab keeps visitors in the same part of the page.
  const languageHref = (item: Language) => {
    const base = localePath(item);
    return current === "overview" ? base : `${base}#${current}`;
  };

  return (
    <header ref={header} className="site-header" onClick={(event) => {
      if ((event.target as Element).closest("a")) setMenuOpen(false);
    }}>
      <div className="wrap header-inner">
        <Brand descriptor={copy.descriptor} />
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={copy.language}>
            <Globe size={17} strokeWidth={2.1} aria-hidden="true" />
            {languages.map((item) => (
              item === language ? (
                <span key={item} lang={item} className="language-tab" aria-current="true" title={languageNames[item]} aria-label={languageNames[item]}>
                  {item.toUpperCase()}
                </span>
              ) : (
                <a key={item} lang={item} hrefLang={item} href={languageHref(item)} className="language-tab" title={languageNames[item]} aria-label={`${languageNames[item]}`}>
                  {item.toUpperCase()}
                </a>
              )
            ))}
          </div>
          <CallLink language={language} placement="header" className="button button-navy header-phone" label={`${copy.callLabel} ${office.local}`}>
            <Phone size={19} aria-hidden="true" /><span className="phone-number">{office.local}</span>
          </CallLink>
          <button
            ref={menuButton} type="button" className="menu-trigger"
            aria-expanded={menuOpen} aria-controls="navigation"
            aria-label={menuOpen ? copy.close : copy.menu}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav aria-label={copy.navigation} id="navigation" className={`main-navigation${menuOpen ? " is-open" : ""}`}>
          {sections.map((section) => (
            <a key={section} href={`#${section}`} aria-current={section === current ? "location" : undefined}>
              {copy.nav[section]}<ArrowDownRight size={18} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
