"use client";

import { useEffect, useState } from "react";

import { ArrowUpRight } from "@phosphor-icons/react";

import { useLocale } from "@/lib/i18n";

export function SiteHeader() {
  const { copy } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...copy.header.nav.map(({ id }) => id)];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (nodes.length === 0 || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);

        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [copy.header.nav]);

  return (
    <header className="hdr" data-scrolled={scrolled}>
      <div className="shell hdr-row">
        <a className="hdr-mark" href="#top" data-cursor="link">
          <span className="hdr-mark-bug">N</span>
          <span>{copy.header.brand}</span>
        </a>

        <nav className="hdr-nav" aria-label={copy.header.primaryNavAria}>
          {copy.header.nav.map(({ label, id }) => (
            <a
              href={`#${id}`}
              key={id}
              data-active={active === id}
              data-cursor="link"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hdr-actions">
          <a
            aria-label={copy.header.ctaAria}
            className="hdr-cta"
            href="#contact"
            data-cursor="mag"
            data-cursor-label={copy.header.cursorWrite}
          >
            <span className="hdr-cta-dot" />
            <span className="hdr-cta-text">{copy.header.cta}</span>
            <ArrowUpRight size={14} weight="bold" />
          </a>
        </div>
      </div>
    </header>
  );
}
