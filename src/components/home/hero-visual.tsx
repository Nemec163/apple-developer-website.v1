"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BracketsCurly, Pulse, StackSimple, Waves } from "@phosphor-icons/react";

import { PromptTicker } from "@/components/home/prompt-ticker";

const floatingCards = [
  {
    title: "Web platforms",
    value: "from zero or rebuild",
    className: "hero-floating-card hero-floating-card-a",
  },
  {
    title: "Mobile apps",
    value: "offline / sync / release",
    className: "hero-floating-card hero-floating-card-b",
  },
  {
    title: "AI operations",
    value: "automation with guardrails",
    className: "hero-floating-card hero-floating-card-c",
  },
];

const prompts = [
  "scope the business problem before writing the first ticket",
  "ship web and mobile software from one accountable delivery lane",
  "design automation that stays auditable after launch",
];

const metrics = [
  {
    label: "domains",
    value: "web / mobile / AI / consulting",
    icon: <BracketsCurly size={16} weight="bold" />,
  },
  {
    label: "delivery",
    value: "one senior crew",
    icon: <Pulse size={16} weight="bold" />,
  },
  {
    label: "posture",
    value: "ship / harden / support",
    icon: <Waves size={16} weight="bold" />,
  },
];

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="hero-visual">
      {shouldReduceMotion ? (
        <div className="hero-visual-media hero-visual-media-static" aria-hidden="true" />
      ) : (
        <video
          aria-hidden="true"
          autoPlay
          className="hero-visual-media"
          loop
          muted
          playsInline
          poster="/motion/studio-hero-loop-poster.png"
          preload="metadata"
          src="/motion/studio-hero-loop.mp4"
        />
      )}

      <div className="hero-visual-shade" aria-hidden="true" />
      <div className="hero-visual-grid" aria-hidden="true" />

      <div className="hero-visual-panel">
        <div className="hero-visual-topline">
          <span className="eyebrow">Delivery system</span>
          <span className="hero-visual-note">
            <StackSimple size={16} weight="bold" />
            plan / ship / harden
          </span>
        </div>

        <PromptTicker prompts={prompts} />

        <div className="hero-metric-strip">
          {metrics.map((metric) => (
            <div className="hero-metric-card" key={metric.label}>
              <span className="hero-metric-icon" aria-hidden="true">
                {metric.icon}
              </span>
              <span className="hero-metric-label">{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
      </div>

      {floatingCards.map((card, index) => (
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [-6, 6, -6],
                  opacity: [0.88, 1, 0.88],
                }
          }
          className={card.className}
          key={card.title}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  delay: index * 0.24,
                  duration: 5.2 + index * 0.6,
                  ease: easing,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "mirror",
                }
          }
        >
          <span>{card.title}</span>
          <strong>{card.value}</strong>
        </motion.div>
      ))}
    </div>
  );
}
