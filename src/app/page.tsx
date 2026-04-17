import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { AutomationPhases, type AutomationPhase } from "@/components/home/automation-phases";
import { AutomationScene } from "@/components/home/automation-scene";
import { FaqAccordion, type FaqItem } from "@/components/home/faq-accordion";
import { HeroVisual } from "@/components/home/hero-visual";
import { ProcessStack, type ProcessStep } from "@/components/home/process-stack";
import { ValueGrid, type ValueItem } from "@/components/home/value-grid";
import { MagneticLink } from "@/components/magnetic-link";
import { SiteHeader } from "@/components/site-header";
import { CONTACT_EMAIL } from "@/lib/contact";
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Cpu,
  DeviceMobileCamera,
  ShuffleAngular,
} from "@phosphor-icons/react/dist/ssr";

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
    icon: <Code size={20} weight="bold" />,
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
    icon: <DeviceMobileCamera size={20} weight="bold" />,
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
    icon: <ShuffleAngular size={20} weight="bold" />,
  },
  {
    index: "04",
    title: "IT consulting & optimization",
    description:
      "Architecture review, technical due diligence, SOC 2 infrastructure readiness, performance and cost optimization of existing systems.",
    meta: "Audits · architecture · security · cost & performance",
    focus: [
      "Architecture & code audits",
      "SOC 2 infrastructure readiness",
      "Cloud cost optimization",
      "Legacy modernization & technical debt reduction",
    ],
    icon: <Cpu size={20} weight="bold" />,
  },
];

const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery & business framing",
    summary: "We map business goals, constraints, and the real cost of the problem before touching any tooling.",
    detail: "Outputs: problem frame, success metrics, and a short list of what's actually worth building.",
    cadence: "goals · constraints · risks",
  },
  {
    index: "02",
    title: "Planning & architecture",
    summary: "Scope split into working increments, technical architecture, data model, integrations, and release plan.",
    detail: "You see the full shape of the build before we start — no black boxes, no surprise rewrites.",
    cadence: "scope · architecture · milestones",
  },
  {
    index: "03",
    title: "Design & UX",
    summary: "Interfaces modeled on the real user path, not on a moodboard. Designed together with the engineers who'll ship it.",
    detail: "We work in Figma with a design system so the UI can survive feature growth without falling apart.",
    cadence: "flows · system · prototypes",
  },
  {
    index: "04",
    title: "Engineering",
    summary: "Working software in short increments, behind a real CI pipeline with tests, reviews, and observability from day one.",
    detail: "You can check progress in staging any time — there's no 'reveal at the end' phase.",
    cadence: "increments · reviews · staging",
  },
  {
    index: "05",
    title: "Security, hardening & release",
    summary: "Threat modeling, dependency and secret audits, load tests, SOC 2 posture preparation when required.",
    detail: "We ship with a production runbook — on-call steps, rollback plan, and a documented recovery path.",
    cadence: "audit · load · runbook",
  },
  {
    index: "06",
    title: "Support & evolution",
    summary: "After launch we stay on the system: monitoring, incident response, iteration on real usage data.",
    detail: "You choose the engagement — a fixed support window, a retainer, or a clean handoff to your in-house team.",
    cadence: "monitor · iterate · handoff",
  },
];

const automationPhases: AutomationPhase[] = [
  {
    step: "01",
    title: "Process audit",
    copy: "We sit with your operators and map the actual workflow — where time leaks, where errors cost the most, where people are copying data between systems.",
  },
  {
    step: "02",
    title: "Value targeting",
    copy: "Not every process is worth automating. We rank candidates by hours saved, error rate, and downstream impact — then cut the list to what's worth shipping first.",
  },
  {
    step: "03",
    title: "Architecture",
    copy: "Agents, tools, retries, guardrails, human-in-the-loop review, observability. Designed so the system is auditable, not a black box.",
  },
  {
    step: "04",
    title: "Build & integrate",
    copy: "Wired into your existing stack — CRM, ERP, data warehouse, internal APIs — with access control, logging, and a rollback path.",
  },
];

const whyItems: ValueItem[] = [
  {
    index: "01",
    title: "8 years of product work",
    copy: "Long enough to have seen what breaks in production and early enough to still care about the details.",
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
    copy: "Threat modeling, dependency hygiene, SOC 2 posture — done during the build, not after a breach.",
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

const faqItems: FaqItem[] = [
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
      "We prepare the infrastructure, controls, and documentation posture so an audit becomes a formality. We don't issue the report — the auditor does — but the path is clear.",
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

const heroMarkers = [
  "Web",
  "Mobile",
  "AI automation",
  "SOC 2 readiness",
  "IT consulting",
];

const workflowMarkers = [
  "Senior engineers only",
  "One accountable lead per project",
  "Clear escalation at every phase",
];

const whyMarkers = [
  "8 yrs shipping products",
  "4 engineering domains",
  "1 accountable lead per project",
];

const socReadinessItems = [
  "Access control, SSO, and least-privilege roles",
  "Centralized audit logging and monitoring",
  "Vendor risk and subprocessor documentation",
  "Backup, disaster recovery, and incident response runbooks",
  "Developer workflow aligned with change-management controls",
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="studio-page">
        <div id="top-sentinel" className="top-sentinel" aria-hidden="true" />

        <section className="hero-section section-frame" id="top">
          <div className="section-aura hero-aura" aria-hidden="true" />
          <div className="section-grid-lines" aria-hidden="true" />

          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Software studio / web · mobile · AI · automation</p>
              <h1 className="display-title">
                Ship the <span>software your business actually needs.</span>
              </h1>
              <p className="hero-lead">
                We design, build, and harden web platforms, mobile apps, and AI automations —
                whether you start from zero or fix what&apos;s already in production.
              </p>
              <p className="hero-meta">
                8 years of product engineering · senior team · one point of accountability
              </p>

              <div className="hero-actions">
                <MagneticLink className="button button-accent" href="#contact">
                  <span>Start a project</span>
                  <ArrowUpRight size={16} weight="bold" />
                </MagneticLink>
                <MagneticLink className="button button-secondary" href="#workflow">
                  <span>See how we work</span>
                  <ArrowRight size={16} weight="bold" />
                </MagneticLink>
              </div>

              <div className="marker-row hero-marker-row">
                {heroMarkers.map((marker) => (
                  <span className="marker-chip" key={marker}>
                    {marker}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-visual-shell">
              <HeroVisual />
            </div>
          </div>
        </section>

        <section className="section-frame capabilities-section" id="services">
          <div className="shell section-block">
            <div className="section-heading">
              <p className="eyebrow">What we do</p>
              <h2 className="section-title">Four directions, one team behind them.</h2>
              <p className="section-copy">
                Take a product from zero or rebuild the part that&apos;s slowing you down. You get
                one senior crew across all four.
              </p>
            </div>

            <div className="capability-list">
              {capabilities.map((capability) => (
                <article className="capability-row" key={capability.title}>
                  <div className="capability-index">{capability.index}</div>
                  <div className="capability-icon" aria-hidden="true">
                    {capability.icon}
                  </div>
                  <div className="capability-main">
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                    <ul className="capability-focus-list">
                      {capability.focus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="capability-meta">{capability.meta}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-frame process-section" id="workflow">
          <div className="shell process-shell">
            <div className="section-heading">
              <p className="eyebrow">How we work</p>
              <h2 className="section-title">A process built over 8 years of shipping products.</h2>
              <p className="section-copy">
                Every stage has a clear output and a clear owner. No phase exists for theater —
                each one removes a specific risk before it hits production.
              </p>
            </div>

            <ProcessStack steps={processSteps} />

            <div className="marker-row process-marker-row">
              {workflowMarkers.map((marker) => (
                <span className="marker-chip" key={marker}>
                  {marker}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-frame automation-section" id="ai">
          <div className="shell section-block">
            <div className="section-heading">
              <p className="eyebrow">AI &amp; automation</p>
              <h2 className="section-title">AI automation that actually returns money.</h2>
              <p className="section-copy">
                Most &quot;AI projects&quot; fail because they automate the wrong thing. We start
                by finding the processes where automation has real ROI, then build the system
                around them.
              </p>
            </div>

            <div className="automation-grid">
              <div className="automation-copy">
                <AutomationPhases phases={automationPhases} />
              </div>

              <div>
                <AutomationScene />
              </div>
            </div>

            <article className="soc-card">
              <div className="soc-copy">
                <p className="eyebrow">SOC 2 readiness</p>
                <h3>Infrastructure prepared for audit, not patched the week before.</h3>
                <p>
                  We set up the controls, logging, access policies, and vendor posture so your
                  SOC 2 Type I or Type II audit doesn&apos;t become a fire drill. Works for new
                  builds and for existing systems that need to become compliant.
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

        <section className="section-frame value-section" id="why">
          <div className="shell section-block">
            <div className="section-heading">
              <p className="eyebrow">Why teams pick NMC</p>
              <h2 className="section-title">The boring reasons that actually matter.</h2>
              <p className="section-copy">
                No awards wall, no ping-pong table. Just the things that decide whether a project
                ships well.
              </p>
            </div>

            <ValueGrid items={whyItems} />

            <div className="marker-row value-marker-row">
              {whyMarkers.map((marker) => (
                <span className="marker-chip" key={marker}>
                  {marker}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-frame faq-section" id="faq">
          <div className="shell section-block">
            <div className="section-heading">
              <p className="eyebrow">FAQ</p>
              <h2 className="section-title">Answers before you ask.</h2>
            </div>

            <FaqAccordion items={faqItems} />
          </div>
        </section>

        <section className="section-frame contact-section" id="contact">
          <div className="shell contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Start the conversation</p>
              <h2 className="section-title">Tell us what you&apos;re trying to ship.</h2>
              <p className="section-copy">
                A short note is enough — current problem, rough timeline, what you&apos;ve already
                tried. We reply within one working day.
              </p>
              <div className="contact-direct-row">
                <a className="contact-email-link" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
                <CopyEmail />
              </div>
              <div className="contact-marker">
                Working worldwide · usually reply within one working day
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell site-footer-content">
          <div className="site-footer-brand">
            <strong>NMC</strong>
            <span>Software, mobile and AI engineering studio. Working worldwide.</span>
            <span className="site-footer-legal">
              Aleksandr Nemkov, IE · Registered address: N 31g, floor 0, office space N3,
              Meskheti str., Borjomi 1200, Georgia
            </span>
          </div>
          <div className="site-footer-meta">
            <span>© 2026 NMC</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
