"use client";

import {
  type CSSProperties,
  type Dispatch,
  type MouseEvent as ReactMouseEvent,
  type SetStateAction,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { SiteHeader } from "@/components/site-header";
import { TweakButton } from "@/components/tweak-button";
import { CONTACT_EMAIL } from "@/lib/contact";

const capabilities = [
  {
    index: "01",
    title: "Web development",
    description:
      "SaaS platforms, internal tools, client portals, marketplaces. Built to carry real load and pass real audits.",
    meta: "Product design · frontend · backend · infra",
    focus: [
      "From scratch or rebuild",
      "High-load & data-heavy UIs",
      "Payments, auth, permissions",
      "Integrations with internal systems",
    ],
  },
  {
    index: "02",
    title: "Mobile development",
    description:
      "iOS and Android apps that hold up in the field — offline, sync, push, payments, release pipelines.",
    meta: "React Native · Swift · Kotlin · CI/CD",
    focus: [
      "Consumer apps",
      "Field / logistics / operations apps",
      "Store submission & release flow",
      "Device-specific performance work",
    ],
  },
  {
    index: "03",
    title: "AI solutions & automation",
    description:
      "We map your real business processes, find where AI actually returns value, then design and build the automation layer around it.",
    meta: "Process mapping · agents · integrations · guardrails",
    focus: [
      "Business process analysis",
      "Agentic workflows & RAG systems",
      "Tool-calling integrations (CRM, ERP, internal APIs)",
      "Human-in-the-loop review states",
    ],
  },
  {
    index: "04",
    title: "IT consulting & optimization",
    description:
      "Architecture review, technical due diligence, SOC 2-focused technical audits, refactor planning, and performance and cost optimization of existing systems.",
    meta: "Audits · architecture · security · cost & performance",
    focus: [
      "Architecture & code audits",
      "SOC 2 technical audits & refactor scope",
      "Cloud cost optimization",
      "Legacy modernization & technical debt reduction",
    ],
  },
];

const processSteps = [
  {
    index: "01",
    title: "Discovery & business framing",
    summary:
      "We map business goals, constraints, and the real cost of the problem before touching any tooling.",
    detail:
      "Outputs: problem frame, success metrics, and a short list of what's actually worth building.",
    cadence: "goals · constraints · risks",
  },
  {
    index: "02",
    title: "Planning & architecture",
    summary:
      "Scope split into working increments, technical architecture, data model, integrations, and release plan.",
    detail:
      "You see the full shape of the build before we start — no black boxes, no surprise rewrites.",
    cadence: "scope · architecture · milestones",
  },
  {
    index: "03",
    title: "Design & UX",
    summary:
      "Interfaces modeled on the real user path, not on a moodboard. Designed together with the engineers who'll ship it.",
    detail:
      "We work in Figma with a design system so the UI can survive feature growth without falling apart.",
    cadence: "flows · system · prototypes",
  },
  {
    index: "04",
    title: "Engineering",
    summary:
      "Working software in short increments, behind a real CI pipeline with tests, reviews, and observability from day one.",
    detail: "You can check progress in staging any time — there's no 'reveal at the end' phase.",
    cadence: "increments · reviews · staging",
  },
  {
    index: "05",
    title: "Security, hardening & release",
    summary:
      "Threat modeling, dependency and secret audits, load tests, and technical hardening of systems that need cleanup before external compliance work.",
    detail:
      "We ship with a production runbook — on-call steps, rollback plan, and a documented recovery path.",
    cadence: "audit · load · runbook",
  },
  {
    index: "06",
    title: "Support & evolution",
    summary:
      "After launch we stay on the system: monitoring, incident response, iteration on real usage data.",
    detail:
      "You choose the engagement — a fixed support window, a retainer, or a clean handoff to your in-house team.",
    cadence: "monitor · iterate · handoff",
  },
];

const automationPhases = [
  {
    step: "01",
    title: "Process audit",
    copy:
      "We sit with your operators and map the actual workflow — where time leaks, where errors cost the most, where people are copying data between systems.",
  },
  {
    step: "02",
    title: "Value targeting",
    copy:
      "Not every process is worth automating. We rank candidates by hours saved, error rate, and downstream impact — then cut the list to what's worth shipping first.",
  },
  {
    step: "03",
    title: "Architecture",
    copy:
      "Agents, tools, retries, guardrails, human-in-the-loop review, observability. Designed so the system is auditable, not a black box.",
  },
  {
    step: "04",
    title: "Build & integrate",
    copy:
      "Wired into your existing stack — CRM, ERP, data warehouse, internal APIs — with access control, logging, and a rollback path.",
  },
];

const whyItems = [
  {
    index: "01",
    title: "8 years of product work",
    copy:
      "Long enough to have seen what breaks in production and early enough to still care about the details.",
  },
  {
    index: "02",
    title: "Senior-only team",
    copy: "No junior handoffs. The people scoping the work are the people writing the code.",
  },
  {
    index: "03",
    title: "One accountable lead",
    copy: "You talk to the person who owns delivery, not to a rotating account manager.",
  },
  {
    index: "04",
    title: "Security and stability first",
    copy:
      "Threat modeling, dependency hygiene, and technical audit work for compliance-sensitive systems — done during the build, not after a breach.",
  },
  {
    index: "05",
    title: "Cost and performance discipline",
    copy: "We profile, we measure, we cut waste. Optimization is part of the build, not a separate sales line.",
  },
  {
    index: "06",
    title: "Worldwide, async-friendly",
    copy: "We work across time zones. You get written updates, clear handoffs, and real progress between calls.",
  },
];

const faqItems = [
  {
    question: "Do you work with existing products or only from scratch?",
    answer:
      "Both. About half of our engagements are rebuilds or optimization of systems already in production.",
  },
  {
    question: "What does a typical engagement look like?",
    answer:
      "A fixed-scope discovery phase (1–3 weeks), then iterative delivery. You get working software in staging from week one of engineering.",
  },
  {
    question: "How do you price work?",
    answer:
      "Fixed-scope phases after discovery. Retainers for long-running support. We don't bill hourly for output — we bill for outcomes.",
  },
  {
    question: "Can you help us become SOC 2 compliant?",
    answer:
      "We only handle the technical side: codebase audits, infrastructure review, and refactor work to remove obvious blockers before a formal compliance engagement. We do not run the compliance program or prepare the full audit package.",
  },
  {
    question: "Which AI stack do you actually use?",
    answer:
      "Model-agnostic. We pick per task — frontier models for reasoning, open-weights for controlled on-prem work, vector stores for retrieval. No vendor loyalty, only fit.",
  },
  {
    question: "Do you sign NDAs and work under our contracts?",
    answer:
      "Yes. NDA before discovery, then your MSA or ours, whichever is faster for legal.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Three options: fixed support window, monthly retainer, or clean handoff to your team with full documentation.",
  },
  {
    question: "Where is the team based?",
    answer:
      "We operate worldwide, async-first. Location is a legal formality; delivery is not tied to a time zone.",
  },
];

const socReadinessItems = [
  "Codebase and infrastructure technical audit",
  "Refactor plan for security and compliance blockers",
  "Access control, SSO, and least-privilege roles",
  "Centralized audit logging and monitoring",
  "Backup, disaster recovery, and incident response runbooks",
  "Developer workflow fixes aligned with change-management controls",
];

const marqueeItems = [
  "Web development",
  "Mobile development",
  "AI & automation",
  "Technical audits",
  "IT consulting",
  "Worldwide · async",
  "Senior-only crew",
  "Since 2018",
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const stackBestStorageKey = "nmc:perfect-build-best";
const stackBaseWidth = 0.76;
const stackMinWidth = 0.045;
const stackPerfectThreshold = 0.024;
const stackBaseSpeed = 0.72;
const stackMaxSpeed = 1.58;

type StackPhase = "ready" | "playing" | "over";

type StackBlock = {
  id: number;
  x: number;
  width: number;
  layer: number;
  perfect?: boolean;
};

type MovingStackBlock = StackBlock & {
  direction: number;
};

type StackCut = {
  id: number;
  x: number;
  width: number;
  layer: number;
  side: "left" | "right";
};

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = clamp((value - edge0) / (edge1 - edge0));

  return x * x * (3 - 2 * x);
}

function mix(start: number, end: number, amount: number) {
  return start + (end - start) * amount;
}

function mapRange(value: number, fromStart: number, fromEnd: number, toStart: number, toEnd: number) {
  return toStart + clamp((value - fromStart) / (fromEnd - fromStart)) * (toEnd - toStart);
}

type MotionStyle = CSSProperties & {
  [key: `--${string}`]: string | number;
};

function setMotionProgress(update: Dispatch<SetStateAction<number>>, value: number) {
  update((current) => (Math.abs(current - value) < 0.001 ? current : value));
}

function usePageProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const next = maxScroll <= 0 ? 0 : clamp(window.scrollY / maxScroll);

      setMotionProgress(setProgress, next);
    };

    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return progress;
}

function useElementScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const next = rect.height <= 0 ? 0 : clamp(-rect.top / rect.height);

      setMotionProgress(setProgress, next);
    };

    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return [ref, progress] as const;
}

function useEnterProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const next = clamp((window.innerHeight - rect.top) / (window.innerHeight * 0.85));

      setMotionProgress(setProgress, next);
    };

    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return [ref, progress] as const;
}

function subscribeToMotionPreference(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", callback);

  return () => mediaQuery.removeEventListener("change", callback);
}

function getCanPlayMotion() {
  return typeof window !== "undefined" && !window.matchMedia(reducedMotionQuery).matches;
}

function getCanvasTweakRgb() {
  if (typeof window === "undefined") {
    return "245,245,240";
  }

  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--tweak-canvas-rgb")
    .trim();

  return /^\d{1,3},\d{1,3},\d{1,3}$/.test(value) ? value : "245,245,240";
}

function StudioRuntime() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let lastScrollY = window.scrollY;
    let lastScrollAt = performance.now();
    let scrollFrame = 0;

    const updateScrollMotion = () => {
      scrollFrame = 0;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = window.scrollY / maxScroll;
      const viewportProgress = window.scrollY / Math.max(1, window.innerHeight);
      const timeline = clamp(progress * 1.08);
      const now = performance.now();
      const elapsed = Math.max(16, now - lastScrollAt);
      const velocity = Math.max(-1.2, Math.min(1.2, (window.scrollY - lastScrollY) / elapsed));

      document.documentElement.style.setProperty("--motion-scroll", progress.toFixed(4));
      document.documentElement.style.setProperty("--motion-page", viewportProgress.toFixed(4));
      document.documentElement.style.setProperty("--motion-timeline", timeline.toFixed(4));
      document.documentElement.style.setProperty("--motion-velocity", velocity.toFixed(4));
      document.documentElement.dataset.motionScrolled = window.scrollY > 24 ? "true" : "false";

      lastScrollY = window.scrollY;
      lastScrollAt = now;
    };

    const scheduleScrollMotion = () => {
      if (scrollFrame === 0) {
        scrollFrame = window.requestAnimationFrame(updateScrollMotion);
      }
    };

    window.addEventListener("scroll", scheduleScrollMotion, { passive: true });
    window.addEventListener("resize", scheduleScrollMotion);

    updateScrollMotion();

    return () => {
      window.removeEventListener("scroll", scheduleScrollMotion);
      window.removeEventListener("resize", scheduleScrollMotion);

      if (scrollFrame !== 0) {
        window.cancelAnimationFrame(scrollFrame);
      }
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cursor = document.getElementById("cursor");
    const label = document.getElementById("cursor-label");

    if (!cursor || !label || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let frame = 0;

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      document.documentElement.style.setProperty("--motion-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--motion-y", `${event.clientY}px`);
      document.documentElement.style.setProperty(
        "--motion-pan-x",
        `${(event.clientX / window.innerWidth - 0.5).toFixed(4)}`,
      );
      document.documentElement.style.setProperty(
        "--motion-pan-y",
        `${(event.clientY / window.innerHeight - 0.5).toFixed(4)}`,
      );
      document.documentElement.style.setProperty(
        "--motion-pan-x-px",
        `${((event.clientX / window.innerWidth - 0.5) * -42).toFixed(1)}px`,
      );
      document.documentElement.style.setProperty(
        "--motion-pan-y-px",
        `${((event.clientY / window.innerHeight - 0.5) * -26).toFixed(1)}px`,
      );
      document.documentElement.style.setProperty("--motion-intensity", "1");
    };

    const onLeave = () => {
      document.documentElement.style.setProperty("--motion-intensity", "0.42");
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        cursor.dataset.hover = "";
        label.textContent = "";
        return;
      }

      const interactive = target.closest<HTMLElement>("[data-cursor]");

      cursor.dataset.hover = interactive?.dataset.cursor ?? "";
      label.textContent = interactive?.dataset.cursorLabel ?? "";
    };

    const tick = () => {
      x += (targetX - x) * 0.22;
      y += (targetY - y) * 0.22;
      cursor.style.transform = `translate(${x}px, ${y}px)`;
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("mouseover", onOver);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseover", onOver);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");

    if (nodes.length === 0 || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return null;
}

function UtcTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const utc = new Date(now.getTime() + now.getTimezoneOffset() * 60_000);
      setTime(`${utc.toTimeString().slice(0, 5)} UTC`);
    };

    update();
    const interval = window.setInterval(update, 30_000);

    return () => window.clearInterval(interval);
  }, []);

  return <span className="mono">{time}</span>;
}

type MotionPoint = {
  x: number;
  y: number;
};

function drawBezierSegment(
  context: CanvasRenderingContext2D,
  points: [MotionPoint, MotionPoint, MotionPoint, MotionPoint],
  amount: number,
) {
  const drawAmount = clamp(amount);

  if (drawAmount <= 0.001) {
    return;
  }

  const steps = Math.max(2, Math.floor(96 * drawAmount));

  context.beginPath();

  for (let index = 0; index <= steps; index += 1) {
    const time = (index / steps) * drawAmount;
    const inverse = 1 - time;
    const x =
      inverse ** 3 * points[0].x +
      3 * inverse ** 2 * time * points[1].x +
      3 * inverse * time ** 2 * points[2].x +
      time ** 3 * points[3].x;
    const y =
      inverse ** 3 * points[0].y +
      3 * inverse ** 2 * time * points[1].y +
      3 * inverse * time ** 2 * points[2].y +
      time ** 3 * points[3].y;

    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  }
}

function drawRoundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const safeRadius = Math.min(radius, width / 2, height / 2);

  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.lineTo(x + width - safeRadius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  context.lineTo(x + width, y + height - safeRadius);
  context.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  context.lineTo(x + safeRadius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  context.lineTo(x, y + safeRadius);
  context.quadraticCurveTo(x, y, x + safeRadius, y);
  context.closePath();
}

function drawLineSegment(
  context: CanvasRenderingContext2D,
  from: MotionPoint,
  to: MotionPoint,
  amount: number,
) {
  const drawAmount = clamp(amount);

  if (drawAmount <= 0.001) {
    return;
  }

  context.beginPath();
  context.moveTo(from.x, from.y);
  context.lineTo(mix(from.x, to.x, drawAmount), mix(from.y, to.y, drawAmount));
}

function SiteMotionBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canPlayMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getCanPlayMotion,
    () => false,
  );

  useEffect(() => {
    if (!canPlayMotion) {
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });

    if (!canvas || !context) {
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let lastRenderTime = 0;
    let pointerX = window.innerWidth * 0.72;
    let pointerY = window.innerHeight * 0.28;
    let smoothPointerX = pointerX;
    let smoothPointerY = pointerY;
    let tweakRgb = getCanvasTweakRgb();

    const resize = () => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastRenderTime = 0;
    };

    const getTimeline = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      return clamp(window.scrollY / maxScroll);
    };

    const onPointerMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };

    const updateTweakRgb = () => {
      tweakRgb = getCanvasTweakRgb();
      lastRenderTime = 0;
    };

    const rootStyle = getComputedStyle(document.documentElement);
    const displayFont = rootStyle.getPropertyValue("--font-display").trim() || "system-ui";
    const serifFont = rootStyle.getPropertyValue("--font-serif").trim() || "Georgia";

    const drawField = (timeline: number, seconds: number) => {
      const cursorX = smoothPointerX / Math.max(1, width);
      const cursorY = smoothPointerY / Math.max(1, height);
      const unit = Math.min(width, height);
      const heroReveal = smoothstep(0, 0.12, timeline);
      const servicesReveal = smoothstep(0.11, 0.28, timeline);
      const processReveal = smoothstep(0.26, 0.5, timeline);
      const automationReveal = smoothstep(0.48, 0.72, timeline);
      const closingReveal = smoothstep(0.68, 0.94, timeline);
      const cursorPulse = (Math.sin(seconds * 1.12) + 1) / 2;
      const tint = (alpha: number) => `rgba(${tweakRgb},${alpha})`;

      const drawRule = (
        fromX: number,
        fromY: number,
        toX: number,
        toY: number,
        amount: number,
        alpha: number,
        lineWidth = 1,
      ) => {
        const drawAmount = clamp(amount);

        if (drawAmount <= 0.001) {
          return;
        }

        context.save();
        context.globalAlpha = alpha;
        context.strokeStyle = tint(0.82);
        context.lineWidth = lineWidth;
        context.lineCap = "butt";
        drawLineSegment(
          context,
          { x: width * fromX, y: height * fromY },
          { x: width * toX, y: height * toY },
          drawAmount,
        );
        context.stroke();
        context.restore();
      };

      const drawTicks = (
        x: number,
        y: number,
        count: number,
        gap: number,
        vertical: boolean,
        amount: number,
        alpha: number,
      ) => {
        const visible = Math.floor(count * clamp(amount));

        context.save();
        context.globalAlpha = alpha;
        context.strokeStyle = tint(0.74);
        context.lineWidth = 1;

        for (let index = 0; index < visible; index += 1) {
          const offset = index * gap;
          context.beginPath();

          if (vertical) {
            context.moveTo(x, y + offset);
            context.lineTo(x + (index % 4 === 0 ? 14 : 7), y + offset);
          } else {
            context.moveTo(x + offset, y);
            context.lineTo(x + offset, y + (index % 5 === 0 ? 14 : 7));
          }

          context.stroke();
        }

        context.restore();
      };

      const drawGhostGlyph = (
        glyph: string,
        x: number,
        y: number,
        size: number,
        amount: number,
        alpha: number,
        font: "display" | "serif",
        rotation = 0,
      ) => {
        const reveal = clamp(amount);

        if (reveal <= 0.001) {
          return;
        }

        context.save();
        context.translate(x, y);
        context.rotate(rotation);
        context.globalAlpha = alpha * reveal;
        context.fillStyle = tint(1);
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font =
          font === "serif"
            ? `italic ${size}px ${serifFont}, Georgia, serif`
            : `900 ${size}px ${displayFont}, system-ui, sans-serif`;
        context.beginPath();
        context.rect(-size * 0.56, -size * 0.62, size * 1.12 * reveal, size * 1.24);
        context.clip();
        context.fillText(glyph, 0, 0);
        context.restore();
      };

      const drawPanel = (
        x: number,
        y: number,
        panelWidth: number,
        panelHeight: number,
        amount: number,
        alpha: number,
      ) => {
        const reveal = clamp(amount);

        if (reveal <= 0.001) {
          return;
        }

        context.save();
        context.globalAlpha = alpha * reveal;
        context.fillStyle = tint(0.08);
        context.strokeStyle = tint(0.34);
        context.lineWidth = 1;
        drawRoundedRect(context, x, y, panelWidth, panelHeight * reveal, 8);
        context.fill();
        context.stroke();
        context.restore();
      };

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "source-over";

      const base = context.createLinearGradient(0, 0, width, height);
      base.addColorStop(0, "#080808");
      base.addColorStop(0.46, "#0a0a0a");
      base.addColorStop(1, "#101010");
      context.fillStyle = base;
      context.fillRect(0, 0, width, height);

      context.globalCompositeOperation = "screen";

      const ambient = context.createRadialGradient(width * 0.78, height * 0.42, 0, width * 0.78, height * 0.42, unit * 0.8);
      ambient.addColorStop(0, tint(0.035 + heroReveal * 0.025));
      ambient.addColorStop(0.48, tint(0.018 + automationReveal * 0.018));
      ambient.addColorStop(1, tint(0));
      context.fillStyle = ambient;
      context.fillRect(0, 0, width, height);

      drawGhostGlyph("s", width * 0.9, height * 0.15, unit * 0.82, heroReveal, 0.05, "serif", -0.04);
      drawGhostGlyph("8", width * 0.82, height * 0.56, unit * 0.9, processReveal, 0.042, "display", 0.02);
      drawGhostGlyph("a", width * 0.18, height * 0.82, unit * 0.72, automationReveal, 0.046, "serif", -0.12);
      drawGhostGlyph("/", width * 0.67, height * 0.56, unit * 1.08, closingReveal, 0.038, "display", -0.02);

      drawRule(0.04, 0.2, 0.72, 0.2, heroReveal, 0.13);
      drawRule(0.08, 0.86, 0.94, 0.86, smoothstep(0.04, 0.22, timeline), 0.11);
      drawRule(0.72, 0.02, 0.72, 0.78, servicesReveal, 0.1);
      drawRule(0.86, 0.06, 0.86, 0.98, smoothstep(0.16, 0.42, timeline), 0.08);
      drawRule(0.12, 0.42, 0.96, 0.42, servicesReveal, 0.1);
      drawRule(0.3, 0.56, 0.98, 0.56, processReveal, 0.12);
      drawRule(0.42, 0.72, 0.98, 0.72, automationReveal, 0.11);
      drawRule(0.58, 0.93, 0.96, 0.93, closingReveal, 0.1);

      for (let index = 0; index < 6; index += 1) {
        const y = 0.64 + index * 0.032;
        const amount = smoothstep(0.3 + index * 0.02, 0.52 + index * 0.018, timeline);
        drawRule(0.52, y, 0.93, y, amount, 0.055 + amount * 0.035);
      }

      for (let index = 0; index < 5; index += 1) {
        const x = 0.48 + index * 0.085;
        const amount = smoothstep(0.5 + index * 0.018, 0.72 + index * 0.016, timeline);
        drawRule(x, 0.28, x, 0.78, amount, 0.048 + amount * 0.03);
      }

      context.save();
      context.globalAlpha = 0.14 * smoothstep(0.2, 0.48, timeline);
      context.strokeStyle = tint(0.52);
      context.lineWidth = 1;
      drawBezierSegment(
        context,
        [
          { x: width * 0.18, y: height * 0.82 },
          { x: width * 0.38, y: height * 0.38 },
          { x: width * 0.6, y: height * 0.22 },
          { x: width * 0.94, y: height * 0.44 },
        ],
        smoothstep(0.18, 0.54, timeline),
      );
      context.stroke();
      context.restore();

      context.save();
      context.globalAlpha = 0.1 * smoothstep(0.52, 0.82, timeline);
      context.strokeStyle = tint(0.58);
      context.lineWidth = 1;
      drawBezierSegment(
        context,
        [
          { x: width * 0.02, y: height * 0.62 },
          { x: width * 0.32, y: height * 0.36 },
          { x: width * 0.76, y: height * 0.72 },
          { x: width * 1.04, y: height * 0.36 },
        ],
        smoothstep(0.48, 0.88, timeline),
      );
      context.stroke();
      context.restore();

      drawPanel(width * 0.68, height * 0.32, width * 0.2, height * 0.22, servicesReveal, 0.16);
      drawPanel(width * 0.74, height * 0.64, width * 0.18, height * 0.18, processReveal, 0.13);
      drawPanel(width * 0.54, height * 0.74, width * 0.3, height * 0.16, closingReveal, 0.1);

      drawTicks(width * 0.72, height * 0.02, 22, 18, true, servicesReveal, 0.12);
      drawTicks(width * 0.86, height * 0.7, 18, 14, true, automationReveal, 0.1);
      drawTicks(width * 0.62, height * 0.92, 28, 9, false, closingReveal, 0.12);
      drawTicks(width * 0.74, height * 0.08, 24, 8, false, heroReveal, 0.11);

      for (let index = 0; index < 9; index += 1) {
        const amount = smoothstep(index * 0.075, index * 0.075 + 0.18, timeline);
        const x = width * (0.64 + (index % 3) * 0.1);
        const y = height * (0.2 + Math.floor(index / 3) * 0.22);

        context.save();
        context.globalAlpha = 0.09 * amount;
        context.strokeStyle = tint(0.78);
        context.lineWidth = 1;
        context.beginPath();
        context.arc(x, y, 4 + amount * 8, 0, Math.PI * 2);
        context.stroke();
        context.restore();
      }

      const cursorBloom = context.createRadialGradient(
        smoothPointerX,
        smoothPointerY,
        0,
        smoothPointerX,
        smoothPointerY,
        mix(260, 560, heroReveal),
      );
      cursorBloom.addColorStop(0, tint(0.28));
      cursorBloom.addColorStop(0.26, tint(0.08));
      cursorBloom.addColorStop(0.62, tint(0.028));
      cursorBloom.addColorStop(1, tint(0));
      context.fillStyle = cursorBloom;
      context.fillRect(0, 0, width, height);

      context.save();
      context.translate(smoothPointerX, smoothPointerY);
      context.strokeStyle = tint(0.08 + cursorPulse * 0.08);
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, 34 + cursorPulse * 14, 0, Math.PI * 2);
      context.stroke();
      context.globalAlpha = 0.12 + cursorPulse * 0.08;
      drawLineSegment(context, { x: -72, y: 0 }, { x: 72, y: 0 }, 1);
      context.stroke();
      drawLineSegment(context, { x: 0, y: -46 }, { x: 0, y: 46 }, 1);
      context.stroke();
      context.restore();

      context.globalCompositeOperation = "source-over";

      const contentShade = context.createRadialGradient(
        width * 0.28,
        height * 0.43,
        0,
        width * 0.28,
        height * 0.43,
        width * 0.74,
      );
      contentShade.addColorStop(0, "rgba(10,10,10,0.72)");
      contentShade.addColorStop(0.32, "rgba(10,10,10,0.34)");
      contentShade.addColorStop(1, "rgba(10,10,10,0)");
      context.fillStyle = contentShade;
      context.fillRect(0, 0, width, height);

      const edgeShade = context.createLinearGradient(0, 0, width, 0);
      edgeShade.addColorStop(0, "rgba(10,10,10,0.74)");
      edgeShade.addColorStop(0.48, "rgba(10,10,10,0.08)");
      edgeShade.addColorStop(1, "rgba(10,10,10,0.24)");
      context.fillStyle = edgeShade;
      context.fillRect(0, 0, width, height);

      const cursorSpot = context.createRadialGradient(
        width * cursorX,
        height * cursorY,
        0,
        width * cursorX,
        height * cursorY,
        Math.min(width, height) * 0.42,
      );
      cursorSpot.addColorStop(0, "rgba(10,10,10,0)");
      cursorSpot.addColorStop(0.62, "rgba(10,10,10,0.04)");
      cursorSpot.addColorStop(1, "rgba(10,10,10,0.24)");
      context.fillStyle = cursorSpot;
      context.fillRect(0, 0, width, height);
    };

    const render = (time: number) => {
      if (time - lastRenderTime >= 32) {
        smoothPointerX += (pointerX - smoothPointerX) * 0.14;
        smoothPointerY += (pointerY - smoothPointerY) * 0.14;
        drawField(getTimeline(), time / 1000);
        lastRenderTime = time;
      }

      frame = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("storage", updateTweakRgb);
    window.addEventListener("nmc:tweak-color-change", updateTweakRgb);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("storage", updateTweakRgb);
      window.removeEventListener("nmc:tweak-color-change", updateTweakRgb);
      window.cancelAnimationFrame(frame);
    };
  }, [canPlayMotion]);

  return (
    <div className="site-motion-bg" aria-hidden="true">
      {canPlayMotion ? <canvas className="site-motion-bg-canvas" data-motion-canvas ref={canvasRef} /> : null}
      <span className="site-motion-bg-interactive" />
      <span className="site-motion-bg-vignette" />
    </div>
  );
}

function PageProgress() {
  const progress = usePageProgress();

  return (
    <div className="page-prog" aria-hidden="true">
      <div className="page-prog-fill" style={{ transform: `scaleX(${progress})` }} />
      <div className="page-prog-num mono">
        {String(Math.round(progress * 100)).padStart(3, "0")}
      </div>
    </div>
  );
}

function GiantBackdrop() {
  const progress = usePageProgress();
  const x = mapRange(progress, 0, 1, 0, -40);
  const opacity = mapRange(progress, 0, 0.4, 0.04, 0.02);

  return (
    <div
      className="giant-bg"
      aria-hidden="true"
      style={{ opacity, transform: `translate3d(${x}vw, 0, 0)` }}
    >
      <span>NMC</span>
      <span className="serif">studio</span>
      <span>NMC</span>
    </div>
  );
}

function HeroSection() {
  const [ref, scrollProgress] = useElementScrollProgress<HTMLElement>();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setMounted(true), 50);

    return () => window.clearTimeout(timeout);
  }, []);

  const headingStyle: CSSProperties = {
    letterSpacing: `${mapRange(scrollProgress, 0, 0.4, -0.06, -0.02)}em`,
    opacity: mapRange(scrollProgress, 0.25, 0.5, 1, 0),
    transform: `translate3d(0, ${mapRange(scrollProgress, 0, 0.4, 0, -120)}px, 0)`,
  };
  const underStyle: CSSProperties = {
    opacity: mapRange(scrollProgress, 0.18, 0.7, 1, 0.62),
    transform: `translate3d(0, ${mapRange(scrollProgress, 0, 0.6, 0, -24)}px, 0)`,
  };
  const bgStyle: CSSProperties = {
    transform: `translate3d(0, ${mapRange(scrollProgress, 0, 0.5, 0, -160)}px, 0) scale(${mapRange(
      scrollProgress,
      0,
      0.5,
      1,
      1.6,
    )})`,
  };

  return (
    <section className="hero" id="top" data-screen-label="01 Hero" ref={ref}>
      <div className="hero-bg-mark" aria-hidden="true" style={bgStyle}>
        NMC
      </div>
      <div className="shell hero-shell">
        <div className="hero-status">
          <span className="hero-status-pill">
            <span className="hero-status-dot" />
            <span className="mono">Software studio · web · mobile · AI · automation</span>
          </span>
          <div className="hero-status-right">
            <UtcTime />
            <span className="mono">{"// worldwide, async"}</span>
          </div>
        </div>

        <h1 className="hero-h" data-mounted={mounted} style={headingStyle}>
          <span className="word">
            <span>Ship</span>
          </span>{" "}
          <span className="word">
            <span>the</span>
          </span>{" "}
          <span className="word">
            <span className="serif display-gap-after">software</span>
          </span>{" "}
          <span className="word">
            <span>your</span>
          </span>{" "}
          <span className="word">
            <span>business</span>
          </span>{" "}
          <span className="word">
            <span className="serif">needs.</span>
          </span>
        </h1>

        <div className="hero-under reveal" style={underStyle}>
          <p className="hero-lead">
            We design, build, and harden <em>web platforms</em>, <em>mobile apps</em>, and{" "}
            <em>AI automations</em> — whether you start from zero or fix what&apos;s already in
            production.
          </p>
          <div className="hero-meta">
            <span className="mono">[ 8 years · product engineering ]</span>
            <span>
              <b>Senior team</b> · one point of accountability
            </span>
            <span className="mono">One crew across four lanes</span>
          </div>
          <div className="hero-scroll-hint mono">Scroll to read</div>
        </div>

        <div className="hero-marker-row">
          {marqueeItems.slice(0, 5).map((marker) => (
            <span className="marker-pill" key={marker}>
              {marker}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarqueeBand({ items }: { items: string[] }) {
  const [ref, scrollProgress] = useElementScrollProgress<HTMLDivElement>();
  const trackStyle = {
    "--scroll-shift": `${mapRange(scrollProgress, 0, 1, 0, -25)}%`,
  } as MotionStyle;
  const repeatedItems = [...items, ...items];

  return (
    <div className="marquee" data-cursor="drag" data-cursor-label="Drag" ref={ref}>
      <div className="marquee-track" style={trackStyle}>
        {repeatedItems.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            <span>{item}</span>
            <span className="bullet" />
          </span>
        ))}
      </div>
    </div>
  );
}

type Capability = (typeof capabilities)[number];

function ServiceRow({ capability }: { capability: Capability }) {
  const [ref, enterProgress] = useEnterProgress<HTMLAnchorElement>();
  const words = capability.title.split(" ");
  const rowStyle = { "--row-progress": enterProgress } as MotionStyle;

  function handleServiceMove(event: ReactMouseEvent<HTMLAnchorElement>) {
    if (window.matchMedia("(max-width: 900px)").matches) {
      return;
    }

    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const preview = element.querySelector<HTMLElement>(".svc-preview");

    if (!preview) {
      return;
    }

    preview.style.setProperty("--mx", `${event.clientX - rect.left - 140}px`);
    preview.style.setProperty("--my", `${event.clientY - rect.top - 90}px`);
    preview.style.left = "0";
    preview.style.top = "0";
  }

  return (
    <a
      className="svc-row"
      href="#contact"
      data-cursor="link"
      onMouseMove={handleServiceMove}
      ref={ref}
      style={rowStyle}
    >
      <span className="svc-row-num">
        <span
          className="svc-row-num-track"
          style={{ transform: `translateY(-${enterProgress * 100}%)` }}
        >
          <span>00</span>
          <span>{capability.index}</span>
        </span>
      </span>
      <div>
        <h3 className="svc-row-title">
          {words.map((word, index) => (
            <span
              className="svc-word"
              key={`${capability.index}-${word}-${index}`}
              style={{
                opacity: clamp(enterProgress * 1.4 - index * 0.05),
                transform: `translateY(${(1 - enterProgress) * 40}px)`,
              }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h3>
        <ul className="svc-focus">
          {capability.focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <p className="svc-row-desc">{capability.description}</p>
      <span
        className="svc-row-arrow"
        aria-hidden="true"
        style={{ transform: `rotate(${enterProgress * 45 - 45}deg)` }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      </span>
      <span className="svc-preview">
        <span className="svc-preview-inner">
          <span className="svc-preview-label">{capability.meta}</span>
        </span>
      </span>
      <span className="svc-row-line" style={{ transform: `scaleX(${enterProgress})` }} />
    </a>
  );
}

function ServicesSection() {
  return (
    <section className="sec" id="services" data-screen-label="02 Services">
      <div className="shell">
        <div className="sec-label reveal">
          <span className="sec-label-num">02 / Services</span>
          <span className="sec-label-dot" />
          <span className="mono">What we do</span>
        </div>
        <h2 className="sec-title reveal">
          Four <span className="serif">directions</span>, one team behind them.
        </h2>
        <p className="sec-kicker reveal">
          Take a product from zero or rebuild the part that&apos;s slowing you down. You get one
          senior crew across all four.
        </p>
        <div className="svc-list">
          {capabilities.map((capability) => (
            <ServiceRow capability={capability} key={capability.index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const wrapRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const progressNumRef = useRef<HTMLSpanElement | null>(null);
  const [maxX, setMaxX] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const measure = () => {
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      setMaxX(Math.max(0, track.scrollWidth - viewportWidth));
    };

    measure();
    window.addEventListener("resize", measure);

    const observer = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    observer?.observe(track);

    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const wrap = wrapRef.current;
      const track = trackRef.current;

      if (!wrap || !track || maxX <= 0) {
        frame = window.requestAnimationFrame(update);
        return;
      }

      const rect = wrap.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const passed = clamp(-rect.top / total);
      const stepIndex = Math.min(
        processSteps.length - 1,
        Math.floor(passed * processSteps.length + 0.0001),
      );

      track.style.transform = `translate3d(${-passed * maxX}px, 0, 0)`;
      track.dataset.step = String(stepIndex + 1);

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${passed})`;
      }

      if (progressNumRef.current) {
        progressNumRef.current.textContent = `${String(stepIndex + 1).padStart(2, "0")} / ${String(
          processSteps.length,
        ).padStart(2, "0")}`;
      }

      frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [maxX]);

  return (
    <section
      className="proc-wrap"
      id="workflow"
      data-screen-label="03 Workflow"
      ref={wrapRef}
      style={{ height: `calc(100vh + ${maxX}px)` }}
    >
      <div className="proc-pin">
        <div className="shell proc-head">
          <div className="sec-label">
            <span className="sec-label-num">03 / Workflow</span>
            <span className="sec-label-dot" />
            <span className="mono">How we work</span>
          </div>
          <h2 className="sec-title proc-title">
            A <span className="serif display-gap-after">process</span> built over 8 years of
            shipping products.
          </h2>
          <div className="proc-progress">
            <span className="mono proc-progress-num" ref={progressNumRef}>
              01 / {String(processSteps.length).padStart(2, "0")}
            </span>
            <div className="proc-progress-track">
              <div className="proc-progress-fill" ref={progressFillRef} />
            </div>
            <span className="mono">Drag · scroll · keyboard</span>
          </div>
        </div>
        <div className="proc-track-wrap">
          <div className="proc-track-h" data-cursor="drag" data-cursor-label="Drag" ref={trackRef}>
            {processSteps.map((step) => (
              <article className="proc-card" key={step.index}>
                <span className="mono">{step.index} · Phase</span>
                <span className="proc-card-num">{step.index}</span>
                <h3 className="proc-card-title">{step.title}</h3>
                <p className="proc-card-desc">{step.summary}</p>
                <p className="proc-card-desc proc-card-detail">{step.detail}</p>
                <div className="proc-card-tags">
                  {step.cadence.split(" · ").map((tag) => (
                    <span className="proc-card-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AiSection() {
  const [ref, scrollProgress] = useElementScrollProgress<HTMLElement>();
  const lanes = ["audit", "value", "architecture", "build"];
  const laneFill = (index: number) => {
    const step = 1 / lanes.length;

    return clamp((scrollProgress - index * step) / step);
  };

  return (
    <section className="ai" id="ai" data-screen-label="04 AI & Automation" ref={ref}>
      <div className="shell">
        <div className="sec-label reveal">
          <span className="sec-label-num">04 / AI &amp; Automation</span>
          <span className="sec-label-dot" />
          <span className="mono">Deep dive</span>
        </div>

        <div className="ai-head">
          <h2 className="sec-title reveal">
            AI <span className="serif display-gap-after">automation</span> that actually returns
            money.
          </h2>
          <p className="sec-kicker reveal">
            Most &quot;AI projects&quot; fail because they automate the wrong thing. We start by
            finding the processes where automation has real ROI, then build the system around them.
          </p>
        </div>

        <div className="ai-steps reveal">
          {automationPhases.map((phase) => (
            <div className="ai-step" key={phase.step}>
              <span className="ai-step-num">{phase.step}</span>
              <h3 className="ai-step-title">{phase.title}</h3>
              <p className="ai-step-desc">{phase.copy}</p>
            </div>
          ))}
        </div>

        <div className="ai-viz reveal">
          <div className="ai-viz-label">
            <span className="mono">Signal lanes · scroll-driven</span>
            <span className="mono">audit → target → architecture → build</span>
          </div>
          <div className="ai-viz-lanes">
            {lanes.map((lane, index) => {
              const fill = laneFill(index);

              return (
                <div
                  className="ai-viz-lane"
                  data-state={fill >= 1 ? "done" : fill > 0 ? "run" : "idle"}
                  key={lane}
                >
                  <span className="mono">{lane}</span>
                  <div className="ai-viz-lane-bar">
                    <span style={{ transform: `scaleX(${fill})` }} />
                  </div>
                  <span className="mono ai-viz-lane-pct">
                    {String(Math.round(fill * 100)).padStart(3, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <article className="soc-card reveal">
          <div className="soc-copy">
            <span className="mono soc-label">SOC 2 technical audit</span>
            <h3>We handle the technical audit and refactor layer, not the compliance program.</h3>
            <p>
              If a system needs SOC 2-related cleanup, we audit the code and infrastructure,
              identify technical blockers, and refactor the risky parts. We do not sell readiness
              packages, policy programs, or audit-management work.
            </p>
          </div>
          <ul className="soc-list">
            {socReadinessItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

function StackGameModal({ onClose }: { onClose: () => void }) {
  const nextIdRef = useRef(1);
  const speedRef = useRef(stackBaseSpeed);
  const cutTimeoutsRef = useRef<number[]>([]);
  const [phase, setPhase] = useState<StackPhase>("ready");
  const [blocks, setBlocks] = useState<StackBlock[]>([
    { id: 0, x: 0.5, width: stackBaseWidth, layer: 0 },
  ]);
  const [moving, setMoving] = useState<MovingStackBlock | null>(null);
  const [cuts, setCuts] = useState<StackCut[]>([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    if (typeof window === "undefined") {
      return 0;
    }

    const saved = window.localStorage.getItem(stackBestStorageKey);
    const parsed = saved ? Number.parseInt(saved, 10) : 0;

    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  });
  const [combo, setCombo] = useState(0);
  const [impact, setImpact] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      cutTimeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, []);

  const startGame = useCallback(() => {
    const baseBlock = { id: 0, x: 0.5, width: stackBaseWidth, layer: 0 };

    nextIdRef.current = 1;
    speedRef.current = stackBaseSpeed;
    setBlocks([baseBlock]);
    setCuts([]);
    setScore(0);
    setCombo(0);
    setPhase("playing");
    setMoving({
      id: nextIdRef.current,
      x: stackBaseWidth / 2,
      width: stackBaseWidth,
      layer: 1,
      direction: 1,
    });
    nextIdRef.current += 1;
    setImpact((current) => current + 1);
  }, []);

  const finishGame = useCallback((finalScore: number) => {
    setPhase("over");
    setMoving(null);
    setCombo(0);
    setImpact((current) => current + 1);
    setBest((current) => {
      const nextBest = Math.max(current, finalScore);
      window.localStorage.setItem(stackBestStorageKey, String(nextBest));

      return nextBest;
    });
  }, []);

  const placeBlock = useCallback(() => {
    if (phase !== "playing" || !moving) {
      startGame();
      return;
    }

    const previousBlock = blocks[blocks.length - 1];
    const previousLeft = previousBlock.x - previousBlock.width / 2;
    const previousRight = previousBlock.x + previousBlock.width / 2;
    const movingLeft = moving.x - moving.width / 2;
    const movingRight = moving.x + moving.width / 2;
    const isPerfect =
      Math.abs(moving.x - previousBlock.x) <=
      Math.max(stackPerfectThreshold, previousBlock.width * 0.035);

    const placedLeft = isPerfect ? previousLeft : Math.max(previousLeft, movingLeft);
    const placedRight = isPerfect ? previousRight : Math.min(previousRight, movingRight);
    const placedWidth = placedRight - placedLeft;

    if (placedWidth <= stackMinWidth) {
      finishGame(score);
      return;
    }

    const placedBlock: StackBlock = {
      id: moving.id,
      x: (placedLeft + placedRight) / 2,
      width: isPerfect ? previousBlock.width : placedWidth,
      layer: moving.layer,
      perfect: isPerfect,
    };
    const nextScore = score + 1;
    const nextCombo = isPerfect ? combo + 1 : 0;

    if (!isPerfect) {
      const cutWidth = Math.max(0, moving.width - placedWidth);

      if (cutWidth > 0.01) {
        const cutOnLeft = moving.x < previousBlock.x;
        const cutLeft = cutOnLeft ? movingLeft : placedRight;
        const cutBlock: StackCut = {
          id: nextIdRef.current,
          x: cutLeft + cutWidth / 2,
          width: cutWidth,
          layer: moving.layer,
          side: cutOnLeft ? "left" : "right",
        };

        nextIdRef.current += 1;
        setCuts((current) => [...current, cutBlock]);
        const timeoutId = window.setTimeout(() => {
          setCuts((current) => current.filter((item) => item.id !== cutBlock.id));
          cutTimeoutsRef.current = cutTimeoutsRef.current.filter((item) => item !== timeoutId);
        }, 760);
        cutTimeoutsRef.current.push(timeoutId);
      }
    }

    setBlocks((current) => [...current, placedBlock]);
    setScore(nextScore);
    setCombo(nextCombo);
    setImpact((current) => current + 1);
    speedRef.current = Math.min(
      stackMaxSpeed,
      stackBaseSpeed + nextScore * 0.036 + nextCombo * 0.018,
    );

    const nextDirection = placedBlock.layer % 2 === 0 ? 1 : -1;
    setMoving({
      id: nextIdRef.current,
      x: nextDirection > 0 ? placedBlock.width / 2 : 1 - placedBlock.width / 2,
      width: placedBlock.width,
      layer: placedBlock.layer + 1,
      direction: nextDirection,
    });
    nextIdRef.current += 1;
  }, [blocks, combo, finishGame, moving, phase, score, startGame]);

  useEffect(() => {
    if (phase !== "playing") {
      return;
    }

    let frame = 0;
    let lastTime = performance.now();

    const tick = (time: number) => {
      const delta = Math.min(0.035, (time - lastTime) / 1000);
      lastTime = time;

      setMoving((current) => {
        if (!current) {
          return current;
        }

        const leftLimit = current.width / 2;
        const rightLimit = 1 - current.width / 2;
        let direction = current.direction;
        let nextX = current.x + direction * speedRef.current * delta;

        if (nextX >= rightLimit) {
          nextX = rightLimit;
          direction = -1;
        } else if (nextX <= leftLimit) {
          nextX = leftLimit;
          direction = 1;
        }

        return { ...current, x: nextX, direction };
      });

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [phase, moving?.id]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.code === "Space" || event.key === "Enter") {
        const target = event.target;

        if (
          target instanceof HTMLElement &&
          target.closest("button") &&
          !target.closest(".stack-stage")
        ) {
          return;
        }

        event.preventDefault();
        placeBlock();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, placeBlock]);

  const visibleBlocks = blocks.slice(-18);
  const firstVisibleLayer = visibleBlocks[0]?.layer ?? 0;
  const layerBottom = (layer: number) => `${(layer - firstVisibleLayer) * 18 + 24}px`;
  const renderBlockStyle = (block: StackBlock) =>
    ({
      "--stack-x": `${block.x * 100}%`,
      "--stack-width": `${block.width * 100}%`,
      "--stack-bottom": layerBottom(block.layer),
      "--stack-depth": `${(block.layer % 6) * 2}px`,
    }) as MotionStyle;
  const statusCopy =
    phase === "over" ? "missed build" : phase === "playing" ? "tap to place" : "tap to start";

  return (
    <div className="stack-overlay" role="dialog" aria-modal="true" aria-labelledby="stack-title">
      <div className="stack-modal">
        <div className="stack-modal-top">
          <div>
            <span className="mono stack-eyebrow">Mini game</span>
            <h3 id="stack-title">Perfect Build</h3>
          </div>
          <button className="stack-close" type="button" onClick={onClose} aria-label="Close game">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>

        <div className="stack-scorebar" aria-live="polite">
          <span>
            <strong>{score}</strong>
            <em>score</em>
          </span>
          <span>
            <strong>{best}</strong>
            <em>best</em>
          </span>
          <span data-hot={combo >= 3}>
            <strong>{combo}</strong>
            <em>combo</em>
          </span>
        </div>

        <button
          className="stack-stage"
          type="button"
          onClick={placeBlock}
          data-phase={phase}
          data-combo={combo >= 3 ? "hot" : "idle"}
          aria-label="Tap to place the moving block"
          autoFocus
        >
          <span className="stack-grid" aria-hidden="true" />
          <span className="stack-impact" key={impact} aria-hidden="true" />
          <span className="stack-tower" aria-hidden="true">
            {visibleBlocks.map((block) => (
              <span
                className="stack-block"
                data-perfect={block.perfect ? "true" : "false"}
                key={block.id}
                style={renderBlockStyle(block)}
              />
            ))}
            {moving ? (
              <span className="stack-block stack-block-moving" style={renderBlockStyle(moving)} />
            ) : null}
            {cuts.map((cut) => (
              <span
                className="stack-cut"
                data-side={cut.side}
                key={cut.id}
                style={renderBlockStyle(cut)}
              />
            ))}
          </span>
          <span className="mono stack-status">{statusCopy}</span>
          {phase === "over" ? <span className="stack-over">tap to rebuild</span> : null}
        </button>

        <div className="stack-actions">
          <button className="stack-reset" type="button" onClick={startGame}>
            Restart
          </button>
          <span className="mono">click · tap · space</span>
        </div>
      </div>
    </div>
  );
}

function PlaySection({ onOpenGame }: { onOpenGame: () => void }) {
  const handlePlayMove = useCallback(
    (event: ReactMouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty(
        "--play-mx",
        `${event.clientX - rect.left}px`,
      );
      event.currentTarget.style.setProperty(
        "--play-my",
        `${event.clientY - rect.top}px`,
      );
    },
    [],
  );

  return (
    <section className="play sec" id="play" data-screen-label="05 Play">
      <div className="shell">
        <button
          className="play-card reveal"
          type="button"
          onClick={onOpenGame}
          onMouseMove={handlePlayMove}
          data-cursor="mag"
          data-cursor-label="Play"
        >
          <span className="play-card-grid" aria-hidden="true" />
          <span className="play-card-glow" aria-hidden="true" />

          <span className="play-card-meta">
            <span className="play-card-meta-left">
              <span className="play-card-pulse" aria-hidden="true" />
              <span className="mono">Mini game · Perfect Build</span>
            </span>
            <span className="mono play-card-num">05 / Play</span>
          </span>

          <span className="play-card-body">
            <span className="play-card-headline">
              Play the <span className="serif display-gap-after">game</span> if you want.
            </span>
            <span className="play-card-tower" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </span>
          </span>

          <span className="play-card-foot">
            <span className="play-card-copy">
              Build clean. Hit perfect. Miss and the tower gets thinner.
            </span>
            <span className="play-card-cta">
              <span>Open Perfect Build</span>
              <span className="play-card-cta-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}

function WhySection() {
  const [ref, enterProgress] = useEnterProgress<HTMLElement>();

  return (
    <section className="sec" id="why" data-screen-label="06 Why NMC" ref={ref}>
      <div className="shell">
        <div className="sec-label reveal">
          <span className="sec-label-num">06 / Why NMC</span>
          <span className="sec-label-dot" />
          <span className="mono">The boring reasons</span>
        </div>
        <h2 className="sec-title reveal">
          The boring reasons that <span className="serif display-gap-after">actually</span> matter.
        </h2>
        <p className="sec-kicker reveal">
          No awards wall, no ping-pong table. Just the things that decide whether a project ships
          well.
        </p>
        <div className="why-grid">
          {whyItems.map((item, index) => {
            const staggerStart = index * 0.06;
            const itemProgress = clamp((enterProgress - staggerStart) / 0.35);

            return (
              <article
                className="why-card"
                key={item.index}
                style={{
                  opacity: itemProgress,
                  transform: `translate3d(0, ${(1 - itemProgress) * 60}px, 0) rotate(${(1 - itemProgress) * (index % 2 === 0 ? -1.5 : 1.5)}deg)`,
                }}
              >
                <span className="why-card-index">{item.index}</span>
                <h3 className="why-card-title">{item.title}</h3>
                <p className="why-card-copy">{item.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [headingRef, headingProgress] = useEnterProgress<HTMLHeadingElement>();
  const contactLines = [
    [{ text: "Tell" }, { text: "us" }, { text: "what" }],
    [{ text: "you're", serif: true }, { text: "trying" }, { text: "to" }, { text: "ship." }],
  ];

  return (
    <section className="contact sec" id="contact" data-screen-label="08 Contact">
      <div className="shell">
        <div className="sec-label">
          <span className="sec-label-num">08 / Contact</span>
          <span className="sec-label-dot" />
          <span className="mono">Start</span>
        </div>
        <h2 className="contact-h" ref={headingRef} aria-label="Tell us what you're trying to ship.">
          {contactLines.map((line, lineIndex) => (
            <span className="contact-line" aria-hidden="true" key={`contact-line-${lineIndex}`}>
              {line.map((word, wordIndex) => {
                const index = lineIndex === 0 ? wordIndex : contactLines[0].length + wordIndex;
                const itemProgress = clamp((headingProgress - index * 0.045) / 0.36);
                const direction = index % 2 === 0 ? -1 : 1;

                return (
                  <span
                    className="contact-word"
                    key={`${word.text}-${index}`}
                    style={{
                      opacity: itemProgress,
                      transform: `translate3d(${(1 - itemProgress) * 80 * direction}px, 0, 0)`,
                    }}
                  >
                    {word.serif ? <span className="serif">{word.text}</span> : word.text}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>
        <div className="contact-grid reveal">
          <div className="contact-left">
            <p className="sec-kicker contact-kicker">
              A short note is enough — current problem, rough timeline, what you&apos;ve already
              tried. We reply within one working day.
            </p>
            <div className="contact-direct">
              <a
                className="contact-mail-btn"
                href={`mailto:${CONTACT_EMAIL}`}
                data-cursor="mag"
                data-cursor-label="Write"
              >
                <span>{CONTACT_EMAIL}</span>
                <span className="contact-mail-btn-arrow" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
              <CopyEmail />
            </div>
            <p className="mono contact-note">Working worldwide · usually reply within one working day</p>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="faq sec" id="faq" data-screen-label="07 FAQ">
      <div className="shell">
        <div className="sec-label reveal">
          <span className="sec-label-num">07 / FAQ</span>
          <span className="sec-label-dot" />
          <span className="mono">Q&amp;A</span>
        </div>
        <h2 className="sec-title reveal">
          Answers <span className="serif display-gap-after">before</span> you ask.
        </h2>
        <div className="faq-list reveal">
          {faqItems.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary className="faq-q" data-cursor="link">
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="faq-a">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="shell ftr-row">
        <span>© 2026 NMC · Software, mobile and AI engineering studio</span>
        <span>Working worldwide</span>
        <a href={`mailto:${CONTACT_EMAIL}`} data-cursor="link">
          {CONTACT_EMAIL}
        </a>
        <span className="ftr-legal">
          Aleksandr Nemkov, IE · Registered address: N 31g, floor 0, office space N3, Meskheti str.,
          Borjomi 1200, Georgia
        </span>
      </div>
    </footer>
  );
}

export default function HomePage() {
  const [isGameOpen, setIsGameOpen] = useState(false);

  return (
    <>
      <StudioRuntime />
      <SiteMotionBackground />
      <GiantBackdrop />
      <SiteHeader />
      <PageProgress />
      <TweakButton />
      {isGameOpen ? <StackGameModal onClose={() => setIsGameOpen(false)} /> : null}

      <main>
        <HeroSection />
        <MarqueeBand items={marqueeItems} />
        <ServicesSection />
        <ProcessSection />
        <AiSection />
        <PlaySection onOpenGame={() => setIsGameOpen(true)} />
        <WhySection />
        <FaqSection />
        <ContactSection />
      </main>

      <SiteFooter />

      <div className="cursor" id="cursor" aria-hidden="true">
        <span className="cursor-dot" />
        <span className="cursor-ring" />
        <span className="cursor-label" id="cursor-label" />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
