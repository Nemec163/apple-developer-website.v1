"use client";

import { type MouseEvent as ReactMouseEvent, useEffect, useState } from "react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { SiteHeader } from "@/components/site-header";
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

function StudioRuntime() {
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
    window.addEventListener("mouseover", onOver);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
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

export default function HomePage() {
  const repeatedMarqueeItems = [...marqueeItems, ...marqueeItems];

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
    <>
      <StudioRuntime />
      <SiteHeader />

      <main>
        <section className="hero" id="top">
          <div className="shell">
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

            <h1 className="hero-h">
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

            <div className="hero-under reveal">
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

        <div className="marquee" data-cursor="drag" data-cursor-label="Drag">
          <div className="marquee-track">
            {repeatedMarqueeItems.map((item, index) => (
              <span className="marquee-item" key={`${item}-${index}`}>
                <span>{item}</span>
                <span className="bullet" />
              </span>
            ))}
          </div>
        </div>

        <section className="sec" id="services">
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
              Take a product from zero or rebuild the part that&apos;s slowing you down. You get
              one senior crew across all four.
            </p>
            <div className="svc-list">
              {capabilities.map((capability) => (
                <a
                  className="svc-row"
                  href="#contact"
                  key={capability.index}
                  data-cursor="link"
                  onMouseMove={handleServiceMove}
                >
                  <span className="svc-row-num">{capability.index}</span>
                  <div>
                    <h3 className="svc-row-title">{capability.title}</h3>
                    <ul className="svc-focus">
                      {capability.focus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="svc-row-desc">{capability.description}</p>
                  <span className="svc-row-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </span>
                  <span className="svc-preview">
                    <span className="svc-preview-inner">
                      <span className="svc-preview-label">{capability.meta}</span>
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="proc sec" id="workflow">
          <div className="shell">
            <div className="sec-label reveal">
              <span className="sec-label-num">03 / Workflow</span>
              <span className="sec-label-dot" />
              <span className="mono">How we work</span>
            </div>
            <h2 className="sec-title reveal">
              A <span className="serif display-gap-after">process</span>{" "}
              built over 8 years of shipping products.
            </h2>
            <p className="sec-kicker reveal">
              Every stage has a clear output and a clear owner. No phase exists for theater — each
              one removes a specific risk before it hits production.
            </p>
          </div>

          <div className="proc-track" data-cursor="drag" data-cursor-label="Drag">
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
        </section>

        <section className="ai" id="ai">
          <div className="shell">
            <div className="sec-label reveal">
              <span className="sec-label-num">04 / AI &amp; Automation</span>
              <span className="sec-label-dot" />
              <span className="mono">Deep dive</span>
            </div>

            <div className="ai-head">
              <h2 className="sec-title reveal">
                AI <span className="serif display-gap-after">automation</span>{" "}
                that actually returns money.
              </h2>
              <p className="sec-kicker reveal">
                Most &quot;AI projects&quot; fail because they automate the wrong thing. We start
                by finding the processes where automation has real ROI, then build the system
                around them.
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
                <span className="mono">Signal lanes · live</span>
                <span className="mono">audit → target → architecture → build</span>
              </div>
              <div className="ai-viz-lanes">
                {["audit", "value", "architecture", "build"].map((lane) => (
                  <div className="ai-viz-lane" key={lane}>
                    <span className="mono">{lane}</span>
                    <div className="ai-viz-lane-bar" />
                    <span className="mono">OK</span>
                  </div>
                ))}
              </div>
            </div>

            <article className="soc-card reveal">
              <div className="soc-copy">
                <span className="mono soc-label">SOC 2 technical audit</span>
                <h3>We handle the technical audit and refactor layer, not the compliance program.</h3>
                <p>
                  If a system needs SOC 2-related cleanup, we audit the code and infrastructure,
                  identify technical blockers, and refactor the risky parts. We do not sell
                  readiness packages, policy programs, or audit-management work.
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

        <section className="sec" id="why">
          <div className="shell">
            <div className="sec-label reveal">
              <span className="sec-label-num">05 / Why NMC</span>
              <span className="sec-label-dot" />
              <span className="mono">The boring reasons</span>
            </div>
            <h2 className="sec-title reveal">
              The boring reasons that <span className="serif display-gap-after">actually</span>{" "}
              matter.
            </h2>
            <p className="sec-kicker reveal">
              No awards wall, no ping-pong table. Just the things that decide whether a project
              ships well.
            </p>
            <div className="why-grid reveal">
              {whyItems.map((item) => (
                <article className="why-card" key={item.index}>
                  <span className="why-card-index">{item.index}</span>
                  <h3 className="why-card-title">{item.title}</h3>
                  <p className="why-card-copy">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq sec" id="faq">
          <div className="shell">
            <div className="sec-label reveal">
              <span className="sec-label-num">06 / FAQ</span>
              <span className="sec-label-dot" />
              <span className="mono">Q&amp;A</span>
            </div>
            <h2 className="sec-title reveal">
              Answers <span className="serif display-gap-after">before</span>{" "}
              you ask.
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

        <section className="contact sec" id="contact">
          <div className="shell">
            <div className="sec-label reveal">
              <span className="sec-label-num">07 / Contact</span>
              <span className="sec-label-dot" />
              <span className="mono">Start</span>
            </div>
            <h2 className="contact-h reveal">
              Tell us what <span className="serif display-gap-after">you&apos;re</span>{" "}
              trying to ship.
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
      </main>

      <footer className="ftr">
        <div className="shell ftr-row">
          <span>© 2026 NMC · Software, mobile and AI engineering studio</span>
          <span>Working worldwide</span>
          <a href={`mailto:${CONTACT_EMAIL}`} data-cursor="link">
            {CONTACT_EMAIL}
          </a>
          <span className="ftr-legal">
            Aleksandr Nemkov, IE · Registered address: N 31g, floor 0, office space N3,
            Meskheti str., Borjomi 1200, Georgia
          </span>
        </div>
      </footer>

      <div className="cursor" id="cursor" aria-hidden="true">
        <span className="cursor-dot" />
        <span className="cursor-ring" />
        <span className="cursor-label" id="cursor-label" />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
