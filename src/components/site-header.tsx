"use client";

import { useEffect, useState } from "react";

import { ArrowUpRight } from "@phosphor-icons/react";

const navItems = [
  ["Services", "services"],
  ["Workflow", "workflow"],
  ["AI & Automation", "ai"],
  ["Why NMC", "why"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...navItems.map(([, id]) => id)];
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
  }, []);

  return (
    <header className="hdr" data-scrolled={scrolled}>
      <div className="shell hdr-row">
        <a className="hdr-mark" href="#top" data-cursor="link">
          <span className="hdr-mark-bug">N</span>
          <span>NMC / software studio</span>
        </a>

        <nav className="hdr-nav" aria-label="Primary">
          {navItems.map(([label, id]) => (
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
            aria-label="Start a project"
            className="hdr-cta"
            href="#contact"
            data-cursor="mag"
            data-cursor-label="Write"
          >
            <span className="hdr-cta-dot" />
            <span className="hdr-cta-text">Start a project</span>
            <ArrowUpRight size={14} weight="bold" />
          </a>
        </div>
      </div>
    </header>
  );
}
