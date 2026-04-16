"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);

    // Safety fallback: if the element never intersects (e.g. headless capture
    // that never scrolls, print-mode, or misconfigured viewport), reveal it
    // after a short delay so content is never left permanently hidden.
    const fallback = window.setTimeout(() => {
      setVisible(true);
      observer.disconnect();
    }, 1400);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const mergedClass = ["reveal", className].filter(Boolean).join(" ");
  const style = { "--reveal-delay": `${delay}ms` } as Record<string, string>;

  return (
    <div
      ref={ref}
      className={mergedClass}
      data-reveal={visible ? "shown" : "hidden"}
      style={style}
    >
      {children}
    </div>
  );
}
