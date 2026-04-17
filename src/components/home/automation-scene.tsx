"use client";

import { memo, useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, GitBranch, Pulse, Sparkle } from "@phosphor-icons/react";

import { PromptTicker } from "@/components/home/prompt-ticker";

const orchestrationPrompts = [
  "map the workflow before automating the loudest complaint",
  "rank automation targets by time saved and error rate",
  "wire agents, logging, and rollback into one auditable path",
];

const orchestrationNodes = [
  {
    label: "01",
    value: "process audit",
    icon: <Sparkle size={16} weight="bold" />,
  },
  {
    label: "02",
    value: "value targeting",
    icon: <Cpu size={16} weight="bold" />,
  },
  {
    label: "03",
    value: "architecture",
    icon: <GitBranch size={16} weight="bold" />,
  },
  {
    label: "04",
    value: "build & integrate",
    icon: <Pulse size={16} weight="bold" />,
  },
];

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

const SignalLane = memo(function SignalLane({ delay }: { delay: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="automation-signal-lane">
      {shouldReduceMotion ? (
        <span className="automation-signal-dot" />
      ) : (
        <motion.span
          animate={{ x: ["-8%", "104%"], opacity: [0, 1, 1, 0] }}
          className="automation-signal-dot"
          transition={{
            delay,
            duration: 3.8,
            ease: easing,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      )}
    </div>
  );
});

export function AutomationScene() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [shouldLoadMedia, setShouldLoadMedia] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const node = ref.current;

    if (!node || !("IntersectionObserver" in window)) {
      const frame = window.requestAnimationFrame(() => {
        setShouldLoadMedia(true);
      });

      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMedia(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "240px 0px",
        threshold: 0.1,
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  return (
    <div className="automation-scene" ref={ref}>
      {shouldReduceMotion || !shouldLoadMedia ? (
        <div className="automation-scene-media automation-scene-media-static" aria-hidden="true" />
      ) : (
        <video
          aria-hidden="true"
          autoPlay
          className="automation-scene-media"
          loop
          muted
          playsInline
          poster="/motion/studio-signal-loop-poster.png"
          preload="metadata"
          src="/motion/studio-signal-loop.mp4"
        />
      )}

      <div className="automation-scene-shade" aria-hidden="true" />
      <div className="automation-scene-grid" aria-hidden="true" />

      <div className="automation-scene-panel">
        <div className="automation-scene-head">
          <span className="eyebrow">Automation system</span>
          <span className="automation-scene-meta">audit → target → architecture → build</span>
        </div>

        <PromptTicker className="automation-prompt" prompts={orchestrationPrompts} />

        <div className="automation-lanes">
          <div className="automation-lane-row">
            <span>audit</span>
            <SignalLane delay={0.1} />
          </div>
          <div className="automation-lane-row">
            <span>value</span>
            <SignalLane delay={0.6} />
          </div>
          <div className="automation-lane-row">
            <span>build</span>
            <SignalLane delay={1.1} />
          </div>
        </div>

        <div className="automation-node-grid">
          {orchestrationNodes.map((node, index) => (
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [-5, 5, -5],
                    }
              }
              className="automation-node"
              key={node.label}
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      delay: index * 0.18,
                      duration: 4.2 + index * 0.35,
                      ease: easing,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "mirror",
                    }
              }
            >
              <span className="automation-node-icon" aria-hidden="true">
                {node.icon}
              </span>
              <span className="automation-node-label">{node.label}</span>
              <strong>{node.value}</strong>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
