import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";

import Image from "next/image";

import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { CONTACT_EMAIL } from "@/lib/contact";

const founderPhotoExtensions = ["jpg", "jpeg", "png", "webp", "avif"] as const;

function resolveFounderPhoto(): string | null {
  const publicDir = path.join(process.cwd(), "public");
  for (const ext of founderPhotoExtensions) {
    const fullPath = path.join(publicDir, `founder.${ext}`);
    if (fs.existsSync(fullPath)) {
      return `/founder.${ext}`;
    }
  }
  return null;
}

/* Lucide-style icons, stroke 1.6 */
const icons = {
  zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  smartphone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 18h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <rect x="2" y="3" width="20" height="8" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="2" y="13" width="20" height="8" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 7h.01M6 17h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  sparkles: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5L12 3Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 14v4M17 16h4M5 18v3M3.5 19.5h3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M4 8h8m0 0L8 4m4 4-4 4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arrowUpRight: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M5 11L11 5M7 5h4v4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const aboutFacts: Array<{
  title: string;
  description: string;
  icon: ReactNode;
}> = [
  {
    icon: icons.zap,
    title: "Independent studio",
    description: "Founded 2023. Founder-led engagements, no agency overhead, no middlemen.",
  },
  {
    icon: icons.users,
    title: "Senior engineering",
    description: "Direct code from senior engineers. No junior delegation, no offshore handoffs.",
  },
  {
    icon: icons.globe,
    title: "Remote-first",
    description: "Async-first communication, weekly working increments, and clear ownership.",
  },
];

const services: Array<{
  index: string;
  icon: ReactNode;
  title: string;
  description: string;
  tags: string[];
}> = [
  {
    index: "01",
    icon: icons.code,
    title: "Web Development",
    description:
      "Custom web applications, SaaS platforms, dashboards, and internal tools built to scale.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    index: "02",
    icon: icons.smartphone,
    title: "Mobile Applications",
    description:
      "Cross-platform product work with a managed mobile app distribution pipeline.",
    tags: ["React Native", "iOS", "Android"],
  },
  {
    index: "03",
    icon: icons.server,
    title: "Backend Systems",
    description:
      "APIs, integrations, automation flows, and scalable server architecture end-to-end.",
    tags: ["Node", "Postgres", "Cloud"],
  },
  {
    index: "04",
    icon: icons.sparkles,
    title: "AI Integrations",
    description:
      "AI-powered features, workflow automation, and intelligent systems grounded in your data.",
    tags: ["OpenAI", "Anthropic", "RAG"],
  },
];

const capabilities = [
  "TypeScript",
  "Next.js",
  "React",
  "React Native",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Redis",
  "AWS",
  "Vercel",
  "Cloudflare",
  "Docker",
  "OpenAI",
  "Anthropic",
  "Stripe",
  "Supabase",
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Goals, constraints, and the technical landscape we build into.",
  },
  {
    number: "02",
    title: "Design",
    description: "Architecture, interfaces, data flows, and integration points.",
  },
  {
    number: "03",
    title: "Build",
    description: "Iterative delivery with working increments and clear ownership.",
  },
  {
    number: "04",
    title: "Operate",
    description: "Monitoring, support, and evolution of the product after launch.",
  },
];

const footerLinks = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Process", "#work"],
  ["Founder", "#founder"],
  ["Contact", "#contact"],
] as const;

const founderLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nemec163/" },
];

export default function HomePage() {
  const founderPhoto = resolveFounderPhoto();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero section" id="top">
          <div className="hero-backdrop" aria-hidden="true">
            <div className="hero-glow hero-glow-a" />
            <div className="hero-glow hero-glow-b" />
            <div className="hero-grid-overlay" />
          </div>

          <div className="shell hero-shell">
            <div className="hero-grid">
              <div className="hero-copy">
                <Reveal delay={0}>
                  <div className="status-pill">
                    <span className="status-dot" />
                    <span>Est. 2023 · Accepting new engagements</span>
                  </div>
                </Reveal>

                <Reveal delay={160}>
                  <h1 className="display-title">
                    Software built with <span className="accent">senior craft</span>.
                  </h1>
                </Reveal>

                <Reveal delay={240}>
                  <p className="hero-lead">
                    NMC is an independent studio building modern web platforms, mobile
                    applications, and AI-powered systems for product teams that value
                    precision over volume.
                  </p>
                </Reveal>

                <Reveal delay={320}>
                  <div className="hero-actions">
                    <a className="button button-primary" href="#contact">
                      Start a project
                      {icons.arrowRight}
                    </a>
                    <a className="button button-secondary" href="#services">
                      Explore services
                    </a>
                  </div>
                </Reveal>

                <Reveal delay={400}>
                  <dl className="hero-meta">
                    <div>
                      <dt>Founded</dt>
                      <dd>2023</dd>
                    </div>
                    <div>
                      <dt>Delivery</dt>
                      <dd>Weekly</dd>
                    </div>
                    <div>
                      <dt>Response</dt>
                      <dd>&lt; 1 day</dd>
                    </div>
                  </dl>
                </Reveal>
              </div>

              <Reveal delay={200}>
                <aside className="hero-panel" aria-label="Capabilities overview">
                  <div className="hero-panel-inner">
                    <div className="hero-panel-head">
                      <span className="hero-panel-label">Capabilities</span>
                      <span className="hero-panel-live">
                        <span className="hero-panel-live-dot" />
                        Available
                      </span>
                    </div>
                    <ul className="hero-panel-list">
                      {services.map((service) => (
                        <li className="hero-panel-item" key={service.title}>
                          <span className="hero-panel-icon">{service.icon}</span>
                          <div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section section-muted" id="about">
          <div className="shell">
            <Reveal>
              <header className="section-head">
                <p className="section-label">
                  <span className="section-label-dot" /> About
                </p>
                <h2 className="section-title">
                  A small studio with the taste of a senior team.
                </h2>
                <p className="section-lede">
                  NMC is an independent software development studio — from early product
                  shaping to production delivery and long-term support. Lean by design,
                  senior by default.
                </p>
              </header>
            </Reveal>

            <div className="fact-grid">
              {aboutFacts.map((fact, index) => (
                <Reveal delay={index * 80} key={fact.title}>
                  <article className="panel fact-card">
                    <span className="fact-card-mark">{fact.icon}</span>
                    <h3>{fact.title}</h3>
                    <p>{fact.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="shell">
            <Reveal>
              <header className="section-head">
                <p className="section-label">
                  <span className="section-label-dot" /> Services
                </p>
                <h2 className="section-title">What we build.</h2>
                <p className="section-lede">
                  Four focused practices. Each one run by senior engineers, shipped as
                  production-ready systems, not demos.
                </p>
              </header>
            </Reveal>

            <div className="service-grid">
              {services.map((service, index) => (
                <Reveal delay={index * 80} key={service.title}>
                  <article className="panel service-card">
                    <span className="service-card-icon">{service.icon}</span>
                    <span className="card-index">{service.index}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="service-card-tags" aria-label={`${service.title} stack`}>
                      {service.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-border">
          <div className="shell">
            <div className="capabilities">
              <Reveal>
                <div className="capabilities-copy">
                  <p className="section-label">
                    <span className="section-label-dot" /> Stack
                  </p>
                  <h2 className="section-title" style={{ marginBottom: 16 }}>
                    The tools we reach for.
                  </h2>
                  <p>
                    A pragmatic stack — mainstream, well-supported, and proven at scale. We
                    optimize for long-term maintainability.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <ul className="capabilities-cloud" role="list">
                  {capabilities.map((item) => (
                    <li key={item} className="capability-tag">
                      <span className="capability-tag-dot" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section section-muted" id="work">
          <div className="shell">
            <Reveal>
              <header className="section-head">
                <p className="section-label">
                  <span className="section-label-dot" /> Process
                </p>
                <h2 className="section-title">Practical execution. Clean systems.</h2>
                <p className="section-lede">
                  We focus on practical execution, clean system design, and long-term
                  maintainability. Every decision is guided by performance, usability, and
                  scalable architecture.
                </p>
              </header>
            </Reveal>

            <div className="timeline">
              <div className="timeline-rail" aria-hidden="true" />
              <div className="timeline-grid">
                {processSteps.map((step, index) => (
                  <Reveal delay={index * 80} key={step.number}>
                    <article className="timeline-item">
                      <span className="timeline-dot" aria-hidden="true" />
                      <span className="timeline-number">{step.number}</span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="founder">
          <div className="shell founder-grid">
            <Reveal>
              <figure
                className="founder-card"
                data-photo={founderPhoto ? "true" : "false"}
              >
                {founderPhoto ? (
                  <Image
                    alt="Aleksandr Nemkov"
                    className="founder-photo"
                    src={founderPhoto}
                    fill
                    sizes="(max-width: 720px) 70vw, 280px"
                    priority={false}
                  />
                ) : (
                  <span className="founder-initials" aria-hidden="true">
                    AN
                  </span>
                )}
              </figure>
            </Reveal>

            <Reveal delay={120}>
              <div className="founder-copy">
                <p className="section-label">
                  <span className="section-label-dot" /> Founder
                </p>
                <h2 className="founder-name">Aleksandr Nemkov</h2>
                <p className="founder-role">Founder &amp; Software Engineer</p>
                <p className="founder-bio">
                  NMC is a small, senior-led practice. I lead engineering and product
                  direction, and partner with a trusted network of senior engineers across
                  web, mobile, and AI to deliver each engagement end to end.
                </p>
                <ul className="founder-links" role="list">
                  {founderLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        className="founder-link"
                        href={link.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {link.label}
                        {icons.arrowUpRight}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-muted" id="contact">
          <div className="shell contact-grid">
            <Reveal>
              <div className="contact-copy">
                <p className="section-label">
                  <span className="section-label-dot" /> Contact
                </p>
                <h2 className="section-title">Let&apos;s talk about your project.</h2>
                <p className="section-lede">
                  New projects, partnerships, and general inquiries — usually a response
                  within one business day.
                </p>

                <div className="contact-email-row">
                  <a className="contact-link" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  <CopyEmail />
                </div>

                <dl className="contact-meta">
                  <div className="contact-meta-item">
                    <dt className="contact-meta-label">Response time</dt>
                    <dd className="contact-meta-value">Within 1 business day</dd>
                  </div>
                  <div className="contact-meta-item">
                    <dt className="contact-meta-label">Working hours</dt>
                    <dd className="contact-meta-value">Mon – Fri · GMT+4</dd>
                  </div>
                  <div className="contact-meta-item">
                    <dt className="contact-meta-label">Engagement</dt>
                    <dd className="contact-meta-value">Remote, async-first</dd>
                  </div>
                  <div className="contact-meta-item">
                    <dt className="contact-meta-label">Based in</dt>
                    <dd className="contact-meta-value">Borjomi, Georgia</dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-content">
          <div className="footer-brand">
            <strong className="footer-brand-name">NMC</strong>
            <span>
              Independent software development studio — web, mobile, and AI.
            </span>
            <address className="footer-legal">
              Aleksandr Nemkov, IE
              <br />
              N 31g, floor 0, office space N3, Meskheti str.
              <br />
              Borjomi, SJ 1200, Georgia
              <br />
              D-U-N-S 933914875
            </address>
          </div>

          <nav aria-label="Footer" className="footer-nav">
            {footerLinks.map(([label, href]) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </nav>

          <div className="footer-side">
            <a className="footer-mail" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <span className="footer-copy">© 2026 NMC · All rights reserved</span>
          </div>
        </div>
      </footer>
    </>
  );
}
