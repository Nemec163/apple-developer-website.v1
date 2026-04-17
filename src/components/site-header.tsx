"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";

import { MagneticLink } from "@/components/magnetic-link";

const navItems = [
  ["Services", "services"],
  ["Workflow", "workflow"],
  ["AI & Automation", "ai"],
  ["Why NMC", "why"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("top");
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sentinel = document.getElementById("top-sentinel");

    if (!sentinel || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      {
        threshold: 0,
        rootMargin: "-96px 0px 0px 0px",
      },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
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
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header" data-open={open} data-scrolled={scrolled}>
      <div className="shell site-header-shell">
        <a className="site-mark" href="#top" onClick={() => setOpen(false)}>
          <span className="site-mark-word">NMC</span>
          <span className="site-mark-meta">software studio</span>
        </a>

        <nav aria-label="Primary" className="site-nav">
          {navItems.map(([label, id]) => (
            <a
              className="site-nav-link mono-link"
              data-active={active === id}
              href={`#${id}`}
              key={id}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="site-header-actions">
          <MagneticLink className="button button-accent site-header-cta" href="#contact">
            <span>Start a project</span>
            <ArrowUpRight size={16} weight="bold" />
          </MagneticLink>

          <button
            aria-controls="mobile-nav-panel"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="mobile-nav-trigger"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-label="Primary navigation"
            className="mobile-nav-panel"
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -18 }}
            role="dialog"
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.42, ease: easing }}
          >
            <div className="mobile-nav-meta">
              <span className="eyebrow">Navigation</span>
              <span className="mobile-nav-note">Services, delivery, and contact</span>
            </div>
            <nav aria-label="Mobile primary">
              {navItems.map(([label, id]) => (
                <a
                  className="mobile-nav-link"
                  data-active={active === id}
                  href={`#${id}`}
                  key={id}
                  onClick={() => setOpen(false)}
                >
                  <span>{label}</span>
                  <ArrowUpRight size={16} weight="bold" />
                </a>
              ))}
            </nav>
            <MagneticLink className="button button-accent mobile-nav-cta" href="#contact">
              <span>Start a project</span>
              <ArrowUpRight size={16} weight="bold" />
            </MagneticLink>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
