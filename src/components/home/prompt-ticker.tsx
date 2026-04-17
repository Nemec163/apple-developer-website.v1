"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type PromptTickerProps = {
  prompts: string[];
  className?: string;
};

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PromptTicker({ prompts, className }: PromptTickerProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || prompts.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % prompts.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, [prompts.length, shouldReduceMotion]);

  return (
    <div className={["prompt-ticker", className].filter(Boolean).join(" ")}>
      <span className="prompt-ticker-label">prompt</span>
      <div className="prompt-ticker-window" aria-live="polite">
        {shouldReduceMotion ? (
          <span className="prompt-ticker-text">{prompts[0]}</span>
        ) : (
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              animate={{ opacity: 1, y: 0 }}
              className="prompt-ticker-text"
              exit={{ opacity: 0, y: -10 }}
              initial={{ opacity: 0, y: 10 }}
              key={prompts[index]}
              transition={{ duration: 0.36, ease: easing }}
            >
              {prompts[index]}
            </motion.span>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
