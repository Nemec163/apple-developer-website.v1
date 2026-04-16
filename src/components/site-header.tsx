"use client";

import { useEffect, useState } from "react";

const navItems = [
  ["About", "about"],
  ["Services", "services"],
  ["Work", "work"],
  ["Founder", "founder"],
  ["Contact", "contact"],
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("top");
  const [open, setOpen] = useState(false);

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

    if (nodes.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell site-header-shell">
        <a className="site-logo" href="#top" onClick={() => setOpen(false)}>
          NMC
        </a>

        <nav aria-label="Primary" className="site-nav">
          {navItems.map(([label, id]) => (
            <a
              className="site-nav-link"
              data-active={active === id}
              href={`#${id}`}
              key={id}
            >
              {label}
            </a>
          ))}
          <a className="button button-primary site-nav-cta" href="#contact">
            Start a project
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 8h8m0 0L8 4m4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </nav>

        <button
          aria-controls="mobile-nav-panel"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="mobile-nav-trigger"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span className="mobile-nav-bars" data-open={open} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        className="mobile-nav-panel"
        data-open={open}
        id="mobile-nav-panel"
        role="dialog"
        aria-label="Primary navigation"
      >
        <nav aria-label="Mobile primary">
          {navItems.map(([label, id]) => (
            <a
              data-active={active === id}
              href={`#${id}`}
              key={id}
              onClick={() => setOpen(false)}
            >
              <span>{label}</span>
              <span aria-hidden="true" className="mobile-nav-arrow">↗</span>
            </a>
          ))}
          <a
            className="button button-primary"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Start a project
          </a>
        </nav>
      </div>
    </header>
  );
}
