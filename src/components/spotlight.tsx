"use client";

import { useEffect, useRef } from "react";

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;

    const container = el.parentElement;
    if (!container) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;

    const handle = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.setProperty("--spot-x", `${targetX}px`);
          el.style.setProperty("--spot-y", `${targetY}px`);
          el.style.setProperty("--spot-opacity", "1");
          raf = 0;
        });
      }
    };

    const leave = () => {
      el.style.setProperty("--spot-opacity", "0");
    };

    container.addEventListener("pointermove", handle);
    container.addEventListener("pointerleave", leave);

    return () => {
      container.removeEventListener("pointermove", handle);
      container.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}
