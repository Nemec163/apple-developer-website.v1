"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { InquiryType } from "@/lib/contact";

export const LOCALES = [
  { code: "en", short: "EN", label: "English", htmlLang: "en", dir: "ltr" },
  { code: "ru", short: "RU", label: "Русский", htmlLang: "ru", dir: "ltr" },
  { code: "he", short: "HE", label: "עברית", htmlLang: "he", dir: "rtl" },
  { code: "es", short: "ES", label: "Español", htmlLang: "es", dir: "ltr" },
  { code: "fr", short: "FR", label: "Français", htmlLang: "fr", dir: "ltr" },
  { code: "de", short: "DE", label: "Deutsch", htmlLang: "de", dir: "ltr" },
  { code: "it", short: "IT", label: "Italiano", htmlLang: "it", dir: "ltr" },
  { code: "zh", short: "ZH", label: "中文", htmlLang: "zh", dir: "ltr" },
  { code: "ko", short: "KO", label: "한국어", htmlLang: "ko", dir: "ltr" },
  { code: "ja", short: "JA", label: "日本語", htmlLang: "ja", dir: "ltr" },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];

export type RichTextPart = {
  text: string;
  serif?: boolean;
  gapAfter?: boolean;
};

export type ContactWord = RichTextPart;

export type SiteCopy = {
  header: {
    brand: string;
    primaryNavAria: string;
    nav: { id: string; label: string }[];
    cta: string;
    ctaAria: string;
    cursorWrite: string;
  };
  tweak: {
    label: string;
    siteTint: string;
    switchToLightTheme: string;
    switchToDarkTheme: string;
    languageToggle: string;
    languageSelector: string;
    previousLanguages: string;
    nextLanguages: string;
  };
  copyEmail: {
    copy: string;
    copied: string;
    copyAria: string;
    copiedAria: string;
  };
  hero: {
    screenLabel: string;
    status: string;
    async: string;
    heading: RichTextPart[];
    lead: RichTextPart[];
    years: string;
    seniorLead: string;
    seniorTail: string;
    crew: string;
    scroll: string;
  };
  marquee: string[];
  services: {
    screenLabel: string;
    section: string;
    eyebrow: string;
    title: RichTextPart[];
    kicker: string;
  };
  capabilities: {
    index: string;
    title: string;
    description: string;
    meta: string;
    focus: string[];
  }[];
  workflow: {
    screenLabel: string;
    section: string;
    eyebrow: string;
    title: RichTextPart[];
    progressHint: string;
    phaseLabel: string;
  };
  processSteps: {
    index: string;
    title: string;
    summary: string;
    detail: string;
    tags: string[];
  }[];
  ai: {
    screenLabel: string;
    section: string;
    eyebrow: string;
    title: RichTextPart[];
    kicker: string;
    vizTitle: string;
    vizFlow: string;
    lanes: string[];
    socLabel: string;
    socTitle: string;
    socBody: string;
  };
  automationPhases: {
    step: string;
    title: string;
    copy: string;
  }[];
  socReadinessItems: string[];
  game: {
    screenLabel: string;
    cursorPlay: string;
    eyebrow: string;
    title: string;
    closeAria: string;
    score: string;
    best: string;
    combo: string;
    stageAria: string;
    status: {
      ready: string;
      playing: string;
      over: string;
    };
    rebuild: string;
    restart: string;
    controls: string;
    cardMeta: string;
    cardNum: string;
    cardHeadline: RichTextPart[];
    cardCopy: string;
    cardCta: string;
  };
  why: {
    screenLabel: string;
    section: string;
    eyebrow: string;
    title: RichTextPart[];
    kicker: string;
  };
  whyItems: {
    index: string;
    title: string;
    copy: string;
  }[];
  faq: {
    screenLabel: string;
    section: string;
    eyebrow: string;
    title: RichTextPart[];
  };
  faqItems: {
    question: string;
    answer: string;
  }[];
  contact: {
    screenLabel: string;
    section: string;
    eyebrow: string;
    headingAria: string;
    heading: ContactWord[][];
    kicker: string;
    note: string;
  };
  footer: {
    studio: string;
    worldwide: string;
    legal: string;
    backdropSerif: string;
  };
  form: {
    submitError: string;
    successMeta: string;
    successTitle: string;
    successBody: string;
    anotherBrief: string;
    topline: string;
    intro: string;
    labels: {
      name: string;
      email: string;
      company: string;
      optional: string;
      inquiryType: string;
      message: string;
      hp: string;
    };
    placeholders: {
      name: string;
      email: string;
      company: string;
      message: string;
    };
    hint: string;
    consent: string;
    send: string;
    sending: string;
    caption: string;
    cursorSend: string;
    inquiryOptions: Record<InquiryType, string>;
    errors: Record<"name" | "email" | "company" | "inquiryType" | "message" | "consent", string>;
  };
};

const STORAGE_KEY = "nmc:locale";
const DEFAULT_LOCALE: LocaleCode = "en";

const dictionaries: Record<"en" | "ru" | "es" | "de" | "fr", SiteCopy> = {
  en: {
    header: {
      brand: "NMC / software studio",
      primaryNavAria: "Primary",
      nav: [
        { label: "Services", id: "services" },
        { label: "Workflow", id: "workflow" },
        { label: "AI & Automation", id: "ai" },
        { label: "Why NMC", id: "why" },
        { label: "FAQ", id: "faq" },
        { label: "Contact", id: "contact" },
      ],
      cta: "Start a project",
      ctaAria: "Start a project",
      cursorWrite: "Write",
    },
    tweak: {
      label: "tweak",
      siteTint: "Site tint",
      switchToLightTheme: "Switch to light theme",
      switchToDarkTheme: "Switch to dark theme",
      languageToggle: "Language",
      languageSelector: "Site language",
      previousLanguages: "Previous languages",
      nextLanguages: "Next languages",
    },
    copyEmail: {
      copy: "Copy email",
      copied: "Copied",
      copyAria: "Copy {email} to clipboard",
      copiedAria: "Email copied",
    },
    hero: {
      screenLabel: "01 Hero",
      status: "Software studio · web · mobile · AI · automation",
      async: "// worldwide, async",
      heading: [
        { text: "Ship" },
        { text: "the" },
        { text: "software", serif: true, gapAfter: true },
        { text: "your" },
        { text: "business" },
        { text: "needs.", serif: true },
      ],
      lead: [
        { text: "We design, build, and harden " },
        { text: "web platforms", serif: true },
        { text: ", " },
        { text: "mobile apps", serif: true },
        { text: ", and " },
        { text: "AI automations", serif: true },
        {
          text: " - whether you start from zero or fix what's already in production.",
        },
      ],
      years: "[ 8 years · product engineering ]",
      seniorLead: "Senior team",
      seniorTail: " · one point of accountability",
      crew: "One crew across four lanes",
      scroll: "Scroll to read",
    },
    marquee: [
      "Web development",
      "Mobile development",
      "AI & automation",
      "Technical audits",
      "IT consulting",
      "Worldwide · async",
      "Senior-only crew",
      "Since 2018",
    ],
    services: {
      screenLabel: "02 Services",
      section: "02 / Services",
      eyebrow: "What we do",
      title: [
        { text: "Four " },
        { text: "directions", serif: true },
        { text: ", one team behind them." },
      ],
      kicker:
        "Take a product from zero or rebuild the part that's slowing you down. You get one senior crew across all four.",
    },
    capabilities: [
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
          "iOS and Android apps that hold up in the field - offline, sync, push, payments, release pipelines.",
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
    ],
    workflow: {
      screenLabel: "03 Ablauf",
      section: "03 / Ablauf",
      eyebrow: "How we work",
      title: [
        { text: "A " },
        { text: "process", serif: true, gapAfter: true },
        { text: " built over 8 years of shipping products." },
      ],
      progressHint: "Drag · scroll · keyboard",
      phaseLabel: "Phase",
    },
    processSteps: [
      {
        index: "01",
        title: "Discovery & business framing",
        summary:
          "We map business goals, constraints, and the real cost of the problem before touching any tooling.",
        detail:
          "Outputs: problem frame, success metrics, and a short list of what's actually worth building.",
        tags: ["goals", "constraints", "risks"],
      },
      {
        index: "02",
        title: "Planning & architecture",
        summary:
          "Scope split into working increments, technical architecture, data model, integrations, and release plan.",
        detail: "You see the full shape of the build before we start - no black boxes, no surprise rewrites.",
        tags: ["scope", "architecture", "milestones"],
      },
      {
        index: "03",
        title: "Design & UX",
        summary:
          "Interfaces modeled on the real user path, not on a moodboard. Designed together with the engineers who'll ship it.",
        detail:
          "We work in Figma with a design system so the UI can survive feature growth without falling apart.",
        tags: ["flows", "system", "prototypes"],
      },
      {
        index: "04",
        title: "Engineering",
        summary:
          "Working software in short increments, behind a real CI pipeline with tests, reviews, and observability from day one.",
        detail: "You can check progress in staging any time - there's no 'reveal at the end' phase.",
        tags: ["increments", "reviews", "staging"],
      },
      {
        index: "05",
        title: "Security, hardening & release",
        summary:
          "Threat modeling, dependency and secret audits, load tests, and technical hardening of systems that need cleanup before external compliance work.",
        detail:
          "We ship with a production runbook - on-call steps, rollback plan, and a documented recovery path.",
        tags: ["audit", "load", "runbook"],
      },
      {
        index: "06",
        title: "Support & evolution",
        summary:
          "After launch we stay on the system: monitoring, incident response, iteration on real usage data.",
        detail:
          "You choose the engagement - a fixed support window, a retainer, or a clean handoff to your in-house team.",
        tags: ["monitor", "iterate", "handoff"],
      },
    ],
    ai: {
      screenLabel: "04 AI & Automation",
      section: "04 / AI & Automation",
      eyebrow: "Deep dive",
      title: [
        { text: "AI " },
        { text: "automation", serif: true, gapAfter: true },
        { text: " that actually returns money." },
      ],
      kicker:
        'Most "AI projects" fail because they automate the wrong thing. We start by finding the processes where automation has real ROI, then build the system around them.',
      vizTitle: "Signal lanes · scroll-driven",
      vizFlow: "audit -> target -> architecture -> build",
      lanes: ["audit", "value", "architecture", "build"],
      socLabel: "SOC 2 technical audit",
      socTitle: "We handle the technical audit and refactor layer, not the compliance program.",
      socBody:
        "If a system needs SOC 2-related cleanup, we audit the code and infrastructure, identify technical blockers, and refactor the risky parts. We do not sell readiness packages, policy programs, or audit-management work.",
    },
    automationPhases: [
      {
        step: "01",
        title: "Process audit",
        copy:
          "We sit with your operators and map the actual workflow - where time leaks, where errors cost the most, where people are copying data between systems.",
      },
      {
        step: "02",
        title: "Value targeting",
        copy:
          "Not every process is worth automating. We rank candidates by hours saved, error rate, and downstream impact - then cut the list to what's worth shipping first.",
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
          "Wired into your existing stack - CRM, ERP, data warehouse, internal APIs - with access control, logging, and a rollback path.",
      },
    ],
    socReadinessItems: [
      "Codebase and infrastructure technical audit",
      "Refactor plan for security and compliance blockers",
      "Access control, SSO, and least-privilege roles",
      "Centralized audit logging and monitoring",
      "Backup, disaster recovery, and incident response runbooks",
      "Developer workflow fixes aligned with change-management controls",
    ],
    game: {
      screenLabel: "05 Play",
      cursorPlay: "Play",
      eyebrow: "Mini game",
      title: "Perfect Build",
      closeAria: "Close game",
      score: "score",
      best: "meilleur",
      combo: "combo",
      stageAria: "Tap to place the moving block",
      status: {
        ready: "tap to start",
        playing: "tap to place",
        over: "missed build",
      },
      rebuild: "tap to rebuild",
      restart: "Restart",
      controls: "клик · касание · пробел",
      cardMeta: "Mini game · Perfect Build",
      cardNum: "05 / Play",
      cardHeadline: [
        { text: "Play the " },
        { text: "game", serif: true, gapAfter: true },
        { text: " if you want." },
      ],
      cardCopy: "Build clean. Hit perfect. Miss and the tower gets thinner.",
      cardCta: "Open Perfect Build",
    },
    why: {
      screenLabel: "06 Why NMC",
      section: "06 / Why NMC",
      eyebrow: "The boring reasons",
      title: [
        { text: "The boring reasons that " },
        { text: "actually", serif: true, gapAfter: true },
        { text: " matter." },
      ],
      kicker:
        "No awards wall, no ping-pong table. Just the things that decide whether a project ships well.",
    },
    whyItems: [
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
          "Threat modeling, dependency hygiene, and technical audit work for compliance-sensitive systems - done during the build, not after a breach.",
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
    ],
    faq: {
      screenLabel: "07 FAQ",
      section: "07 / FAQ",
      eyebrow: "Q&A",
      title: [
        { text: "Answers " },
        { text: "before", serif: true, gapAfter: true },
        { text: " you ask." },
      ],
    },
    faqItems: [
      {
        question: "Do you work with existing products or only from scratch?",
        answer:
          "Both. About half of our engagements are rebuilds or optimization of systems already in production.",
      },
      {
        question: "What does a typical engagement look like?",
        answer:
          "A fixed-scope discovery phase (1-3 weeks), then iterative delivery. You get working software in staging from week one of engineering.",
      },
      {
        question: "How do you price work?",
        answer:
          "Fixed-scope phases after discovery. Retainers for long-running support. We don't bill hourly for output - we bill for outcomes.",
      },
      {
        question: "Can you help us become SOC 2 compliant?",
        answer:
          "We only handle the technical side: codebase audits, infrastructure review, and refactor work to remove obvious blockers before a formal compliance engagement. We do not run the compliance program or prepare the full audit package.",
      },
      {
        question: "Which AI stack do you actually use?",
        answer:
          "Model-agnostic. We pick per task - frontier models for reasoning, open-weights for controlled on-prem work, vector stores for retrieval. No vendor loyalty, only fit.",
      },
      {
        question: "Do you sign NDAs and work under our contracts?",
        answer: "Yes. NDA before discovery, then your MSA or ours, whichever is faster for legal.",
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
    ],
    contact: {
      screenLabel: "08 Contact",
      section: "08 / Contact",
      eyebrow: "Start",
      headingAria: "Tell us what you're trying to ship.",
      heading: [
        [{ text: "Tell" }, { text: "us" }, { text: "what" }],
        [{ text: "you're", serif: true }, { text: "trying" }, { text: "to" }, { text: "ship." }],
      ],
      kicker:
        "A short note is enough - current problem, rough timeline, what you've already tried. We reply within one working day.",
      note: "Working worldwide · usually reply within one working day",
    },
    footer: {
      studio: "© 2026 NMC · Software studio for web, mobile and AI",
      worldwide: "Working worldwide",
      legal:
        "Aleksandr Nemkov, IE · Registered address: N 31g, floor 0, office space N3, Meskheti str., Borjomi 1200, Georgia",
      backdropSerif: "studio",
    },
    form: {
      submitError: "Something went wrong. Please email us directly at hello@nmc.wtf.",
      successMeta: "Inquiry sent",
      successTitle: "Message received.",
      successBody:
        "We'll reply to {email} within one working day. If urgent, write directly to hello@nmc.wtf.",
      anotherBrief: "Start another brief",
      topline: "Start the conversation",
      intro:
        "A short note is enough. Share the current problem, timeline, and what is already in the way.",
      labels: {
        name: "Name",
        email: "Email",
        company: "Company",
        optional: "Optional",
        inquiryType: "Inquiry type",
        message: "Message",
        hp: "Leave this field empty",
      },
      placeholders: {
        name: "Your name",
        email: "you@company.com",
        company: "Product team, operator, or studio",
        message: "What are you trying to ship, by when, and what's currently in the way?",
      },
      hint: "Short, sharp context is enough. We can scope the rest together.",
      consent: "I agree to be contacted regarding this request.",
      send: "Send the brief",
      sending: "Sending now...",
      caption: "Usually answered within one working day.",
      cursorSend: "Send",
      inquiryOptions: {
        new_project: "New project from scratch",
        rebuild: "Rebuild / optimization of existing system",
        ai_automation: "AI automation",
        soc2_readiness: "SOC 2 technical audit / refactor",
        consulting: "Consulting / architecture review",
        general: "General",
      },
      errors: {
        name: "Please enter a name between 2 and 80 characters.",
        email: "Please enter a valid email address.",
        company: "Company name must be 120 characters or fewer.",
        inquiryType: "Please select a valid inquiry type.",
        message: "Message must be between 10 and 2000 characters.",
        consent: "Consent is required before sending.",
      },
    },
  },
  ru: {
    header: {
      brand: "NMC / студия разработки",
      primaryNavAria: "Главная навигация",
      nav: [
        { label: "Услуги", id: "services" },
        { label: "Процесс", id: "workflow" },
        { label: "ИИ и автоматизация", id: "ai" },
        { label: "Почему NMC", id: "why" },
        { label: "Вопросы", id: "faq" },
        { label: "Контакты", id: "contact" },
      ],
      cta: "Начать проект",
      ctaAria: "Начать проект",
      cursorWrite: "Писать",
    },
    tweak: {
      label: "настроить",
      siteTint: "Цвет сайта",
      switchToLightTheme: "Включить светлую тему",
      switchToDarkTheme: "Включить темную тему",
      languageToggle: "Язык",
      languageSelector: "Язык сайта",
      previousLanguages: "Предыдущие языки",
      nextLanguages: "Следующие языки",
    },
    copyEmail: {
      copy: "Скопировать почту",
      copied: "Скопировано",
      copyAria: "Скопировать {email} в буфер обмена",
      copiedAria: "Почта скопирована",
    },
    hero: {
      screenLabel: "01 Главный экран",
      status: "Студия разработки · веб · мобильные приложения · ИИ · автоматизация",
      async: "// по всему миру, асинхронно",
      heading: [
        { text: "Делаем" },
        { text: "продукты,", serif: true, gapAfter: true },
        { text: "которые" },
        { text: "нужны" },
        { text: "вашему" },
        { text: "бизнесу.", serif: true },
      ],
      lead: [
        { text: "Мы проектируем, разрабатываем и укрепляем " },
        { text: "веб-платформы", serif: true },
        { text: ", " },
        { text: "мобильные приложения", serif: true },
        { text: " и " },
        { text: "ИИ-автоматизации", serif: true },
        { text: " — с нуля или для систем, которые уже запущены." },
      ],
      years: "[ 8 лет · продуктовая инженерия ]",
      seniorLead: "Сеньорная команда",
      seniorTail: " · одна точка ответственности",
      crew: "Одна команда на четыре направления",
      scroll: "Прокрутите, чтобы прочитать",
    },
    marquee: [
      "Веб-разработка",
      "Мобильная разработка",
      "ИИ и автоматизация",
      "Технические аудиты",
      "ИТ-консалтинг",
      "Асинхронно по всему миру",
      "Только сеньоры",
      "С 2018 года",
    ],
    services: {
      screenLabel: "02 Услуги",
      section: "02 / Услуги",
      eyebrow: "Что мы делаем",
      title: [
        { text: "Четыре " },
        { text: "направления", serif: true },
        { text: ", одна команда за ними." },
      ],
      kicker:
        "Запускаем продукт с нуля или перестраиваем часть, которая тормозит рост. На всех направлениях работает одна сеньорная команда.",
    },
    capabilities: [
      {
        index: "01",
        title: "Веб-разработка",
        description:
          "SaaS-платформы, внутренние инструменты, клиентские кабинеты, маркетплейсы. Делаем так, чтобы выдерживало нагрузку и аудит.",
        meta: "Дизайн продукта · фронтенд · бэкенд · инфраструктура",
        focus: [
          "С нуля или перестройка",
          "Нагруженные интерфейсы с большим объёмом данных",
          "Платежи, вход и права доступа",
          "Интеграции с внутренними системами",
        ],
      },
      {
        index: "02",
        title: "Мобильная разработка",
        description:
          "iOS- и Android-приложения, которые работают в реальных условиях: офлайн-режим, синхронизация, уведомления, платежи и релизные процессы.",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "Потребительские приложения",
          "Приложения для полевых команд, логистики и операций",
          "Публикация и релизный процесс",
          "Оптимизация под устройства",
        ],
      },
      {
        index: "03",
        title: "ИИ-решения и автоматизация",
        description:
          "Разбираем реальные бизнес-процессы, находим где ИИ дает измеримую отдачу, и строим вокруг этого слой автоматизации.",
        meta: "Карта процессов · агенты · интеграции · защитные рамки",
        focus: [
          "Анализ бизнес-процессов",
          "Агентные сценарии и RAG-системы",
          "Интеграции CRM, ERP и внутренних API",
          "Проверка человеком в ключевых шагах",
        ],
      },
      {
        index: "04",
        title: "ИТ-консалтинг и оптимизация",
        description:
          "Архитектурные ревью, техническая проверка, аудиты с фокусом на SOC 2, планы рефакторинга, оптимизация производительности и стоимости.",
        meta: "Аудиты · архитектура · безопасность · стоимость и скорость",
        focus: [
          "Аудиты архитектуры и кода",
          "Технический аудит SOC 2 и объём рефакторинга",
          "Оптимизация облачных затрат",
          "Модернизация наследия и снижение технического долга",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 Процесс",
      section: "03 / Процесс",
      eyebrow: "Как мы работаем",
      title: [
        { text: "Процесс, " },
        { text: "собранный", serif: true, gapAfter: true },
        { text: " за 8 лет запуска продуктов." },
      ],
      progressHint: "Перетаскивание · скролл · клавиатура",
      phaseLabel: "Фаза",
    },
    processSteps: [
      {
        index: "01",
        title: "Исследование и бизнес-контекст",
        summary:
          "Фиксируем цели, ограничения и реальную стоимость проблемы до выбора инструментов.",
        detail:
          "На выходе: формулировка задачи, метрики успеха и короткий список того, что действительно стоит строить.",
        tags: ["цели", "ограничения", "риски"],
      },
      {
        index: "02",
        title: "Планирование и архитектура",
        summary:
          "Разбиваем объём работ на рабочие инкременты, проектируем архитектуру, модель данных, интеграции и план релиза.",
        detail: "Вы видите форму проекта до старта - без черных ящиков и внезапных переписываний.",
        tags: ["объём", "архитектура", "этапы"],
      },
      {
        index: "03",
        title: "Дизайн и UX",
        summary:
          "Интерфейсы строятся вокруг реального пути пользователя, а не настроенческой доски. Дизайн идет рядом с инженерией.",
        detail:
          "Работаем в Figma и дизайн-системе, чтобы UI выдерживал рост функций.",
        tags: ["сценарии", "система", "прототипы"],
      },
      {
        index: "04",
        title: "Инженерия",
        summary:
          "Рабочее ПО короткими инкрементами, с CI, тестами, ревью и наблюдаемостью с первого дня.",
        detail: "Прогресс можно смотреть в тестовом контуре в любой момент - без финального сюрприза.",
        tags: ["инкременты", "ревью", "тестовый контур"],
      },
      {
        index: "05",
        title: "Безопасность, усиление и релиз",
        summary:
          "Моделирование угроз, аудит зависимостей и секретов, нагрузочные тесты и усиление систем перед внешней проверкой соответствия.",
        detail:
          "Релизим с рабочим регламентом: дежурства, план отката и документированный путь восстановления.",
        tags: ["аудит", "нагрузка", "регламент"],
      },
      {
        index: "06",
        title: "Поддержка и развитие",
        summary:
          "После запуска остаемся рядом: мониторинг, реакция на инциденты, итерации по реальному использованию.",
        detail:
          "Формат выбираете вы: фиксированное окно поддержки, абонентская поддержка или чистая передача вашей внутренней команде.",
        tags: ["мониторинг", "итерации", "передача"],
      },
    ],
    ai: {
      screenLabel: "04 ИИ и автоматизация",
      section: "04 / ИИ и автоматизация",
      eyebrow: "Глубокий разбор",
      title: [
        { text: "ИИ-" },
        { text: "автоматизация", serif: true, gapAfter: true },
        { text: ", которая возвращает деньги." },
      ],
      kicker:
        "Большинство ИИ-проектов проваливается, потому что автоматизируют не то. Мы сначала ищем процессы с реальной окупаемостью, а потом строим систему вокруг них.",
      vizTitle: "Сигнальные линии · по скроллу",
      vizFlow: "аудит -> цель -> архитектура -> сборка",
      lanes: ["аудит", "ценность", "архитектура", "сборка"],
      socLabel: "Технический аудит SOC 2",
      socTitle: "Мы закрываем технический аудит и рефакторинг, а не программу соответствия.",
      socBody:
        "Если системе нужна техническая чистка под SOC 2, мы аудируем код и инфраструктуру, находим технические блокеры и рефакторим рискованные части. Мы не продаем пакеты подготовки, программы политик или управление аудитом.",
    },
    automationPhases: [
      {
        step: "01",
        title: "Аудит процесса",
        copy:
          "Смотрим на реальную работу операторов: где утекает время, где ошибки дороже всего, где данные переносятся руками.",
      },
      {
        step: "02",
        title: "Выбор ценности",
        copy:
          "Не каждый процесс стоит автоматизировать. Ранжируем кандидатов по экономии часов, ошибкам и влиянию на следующие шаги.",
      },
      {
        step: "03",
        title: "Архитектура",
        copy:
          "Агенты, инструменты, повторы, защитные рамки, проверка человеком и наблюдаемость. Система должна быть аудируемой, а не черным ящиком.",
      },
      {
        step: "04",
        title: "Сборка и интеграция",
        copy:
          "Подключаем к текущему стеку - CRM, ERP, хранилищу данных и внутренним API - с контролем доступа, логированием и путём отката.",
      },
    ],
    socReadinessItems: [
      "Технический аудит кодовой базы и инфраструктуры",
      "План рефакторинга блокеров безопасности и соответствия",
      "Контроль доступа, SSO и роли с минимальными правами",
      "Централизованные журналы аудита и мониторинг",
      "Резервные копии, восстановление после сбоев и регламенты инцидентов",
      "Правки процесса разработки под контроль изменений",
    ],
    game: {
      screenLabel: "05 Игра",
      cursorPlay: "Играть",
      eyebrow: "Мини-игра",
      title: "Perfect Build",
      closeAria: "Закрыть игру",
      score: "счет",
      best: "лучший",
      combo: "комбо",
      stageAria: "Нажмите, чтобы поставить движущийся блок",
      status: {
        ready: "нажмите для старта",
        playing: "нажмите, чтобы поставить",
        over: "сборка сорвалась",
      },
      rebuild: "нажмите, чтобы пересобрать",
      restart: "Заново",
      controls: "клик · касание · пробел",
      cardMeta: "Мини-игра · Perfect Build",
      cardNum: "05 / Игра",
      cardHeadline: [
        { text: "Сыграйте в " },
        { text: "игру", serif: true, gapAfter: true },
        { text: ", если хочется." },
      ],
      cardCopy: "Стройте чисто. Попадайте идеально. Ошибка делает башню тоньше.",
      cardCta: "Открыть Perfect Build",
    },
    why: {
      screenLabel: "06 Почему NMC",
      section: "06 / Почему NMC",
      eyebrow: "Скучные причины",
      title: [
        { text: "Скучные причины, которые " },
        { text: "реально", serif: true, gapAfter: true },
        { text: " решают." },
      ],
      kicker:
        "Без витрины наград и корпоративного шоу. Только то, что влияет на то, дойдет ли проект до запуска.",
    },
    whyItems: [
      {
        index: "01",
        title: "8 лет продуктовой работы",
        copy:
          "Достаточно долго, чтобы знать, что ломается после запуска, и достаточно близко к деталям, чтобы это чинить.",
      },
      {
        index: "02",
        title: "Только сеньорная команда",
        copy: "Без передачи младшим разработчикам. Люди, которые определяют задачу, сами пишут код.",
      },
      {
        index: "03",
        title: "Один ответственный руководитель",
        copy: "Вы общаетесь с человеком, который отвечает за поставку, а не с меняющимся аккаунт-менеджером.",
      },
      {
        index: "04",
        title: "Безопасность и стабильность в приоритете",
        copy:
          "Моделирование угроз, гигиена зависимостей и технические аудиты для систем с требованиями соответствия — во время разработки, а не после инцидента.",
      },
      {
        index: "05",
        title: "Дисциплина по стоимости и производительности",
        copy: "Профилируем, измеряем, убираем лишнее. Оптимизация — часть разработки, а не отдельная строка в продаже.",
      },
      {
        index: "06",
        title: "По всему миру, удобно асинхронно",
        copy: "Работаем между часовыми поясами. Вы получаете письменные обновления, ясные передачи и реальный прогресс между созвонами.",
      },
    ],
    faq: {
      screenLabel: "07 Вопросы",
      section: "07 / Вопросы",
      eyebrow: "Вопросы и ответы",
      title: [
        { text: "Ответы " },
        { text: "заранее", serif: true, gapAfter: true },
        { text: ", до ваших вопросов." },
      ],
    },
    faqItems: [
      {
        question: "Вы работаете с существующими продуктами или только с нуля?",
        answer:
          "И так, и так. Примерно половина проектов — это перестройка или оптимизация систем, которые уже запущены.",
      },
      {
        question: "Как выглядит типичное сотрудничество?",
        answer:
          "Фиксированная фаза исследования (1-3 недели), затем итеративная поставка. Рабочий тестовый контур появляется с первой недели разработки.",
      },
      {
        question: "Как вы оцениваете стоимость?",
        answer:
          "Фиксированные фазы после исследования. Абонентская поддержка для долгого сопровождения. Мы не продаем часы - мы отвечаем за результат.",
      },
      {
        question: "Можете помочь с SOC 2?",
        answer:
          "Мы берем только техническую часть: аудит кода, ревью инфраструктуры и рефакторинг очевидных блокеров до формальной проверки соответствия.",
      },
      {
        question: "Какой ИИ-стек вы используете?",
        answer:
          "Не привязаны к поставщику. Подбираем под задачу: сильные модели для рассуждения, модели с открытыми весами для контролируемого размещения у вас, векторные хранилища для поиска по данным.",
      },
      {
        question: "Подписываете NDA и работаете по нашим контрактам?",
        answer: "Да. NDA до исследования, затем ваше рамочное соглашение или наше - что быстрее согласуют юристы.",
      },
      {
        question: "Что происходит после запуска?",
        answer:
          "Три варианта: фиксированное окно поддержки, ежемесячное сопровождение или чистая передача вашей команде с документацией.",
      },
      {
        question: "Где находится команда?",
        answer:
          "Мы работаем по всему миру и асинхронно. Локация - юридическая формальность, поставка не привязана к часовому поясу.",
      },
    ],
    contact: {
      screenLabel: "08 Контакты",
      section: "08 / Контакты",
      eyebrow: "Старт",
      headingAria: "Расскажите, что вы пытаетесь запустить.",
      heading: [
        [{ text: "Расскажите" }, { text: "нам" }],
        [{ text: "что", serif: true }, { text: "хотите" }, { text: "запустить." }],
      ],
      kicker:
        "Короткого сообщения достаточно: текущая проблема, примерный таймлайн, что уже пробовали. Ответим в течение одного рабочего дня.",
      note: "Работаем по всему миру · обычно отвечаем в течение одного рабочего дня",
    },
    footer: {
      studio: "© 2026 NMC · Студия разработки веб-, мобильных и ИИ-решений",
      worldwide: "Работаем по всему миру",
      legal:
        "Aleksandr Nemkov, IE · Юридический адрес: Meskheti str. N 31g, этаж 0, офис N3, Borjomi 1200, Georgia",
      backdropSerif: "студия",
    },
    form: {
      submitError: "Что-то пошло не так. Напишите напрямую на hello@nmc.wtf.",
      successMeta: "Заявка отправлена",
      successTitle: "Сообщение получено.",
      successBody:
        "Ответим на {email} в течение одного рабочего дня. Если срочно, напишите напрямую на hello@nmc.wtf.",
      anotherBrief: "Отправить еще одну заявку",
      topline: "Начать разговор",
      intro:
        "Короткой заметки достаточно. Опишите проблему, таймлайн и что сейчас мешает.",
      labels: {
        name: "Имя",
        email: "Эл. почта",
        company: "Компания",
        optional: "Необязательно",
        inquiryType: "Тип запроса",
        message: "Сообщение",
        hp: "Оставьте это поле пустым",
      },
      placeholders: {
        name: "Ваше имя",
        email: "you@company.com",
        company: "Продуктовая команда, оператор или студия",
        message: "Что хотите запустить, к какому сроку и что сейчас мешает?",
      },
      hint: "Короткого, точного контекста достаточно. Остальное уточним вместе.",
      consent: "Я согласен, чтобы со мной связались по этому запросу.",
      send: "Отправить заявку",
      sending: "Отправляем...",
      caption: "Обычно отвечаем в течение одного рабочего дня.",
      cursorSend: "Отправить",
      inquiryOptions: {
        new_project: "Новый проект с нуля",
        rebuild: "Реконструкция / оптимизация существующей системы",
        ai_automation: "ИИ-автоматизация",
        soc2_readiness: "Технический аудит SOC 2 / рефакторинг",
        consulting: "Консалтинг / архитектурное ревью",
        general: "Общий вопрос",
      },
      errors: {
        name: "Введите имя от 2 до 80 символов.",
        email: "Введите корректную эл. почту.",
        company: "Название компании должно быть не длиннее 120 символов.",
        inquiryType: "Выберите корректный тип запроса.",
        message: "Сообщение должно быть от 10 до 2000 символов.",
        consent: "Согласие обязательно перед отправкой.",
      },
    },
  },
  es: {
    header: {
      brand: "NMC / estudio de software",
      primaryNavAria: "Navegación principal",
      nav: [
        { label: "Servicios", id: "services" },
        { label: "Flujo", id: "workflow" },
        { label: "IA y automatización", id: "ai" },
        { label: "Por qué NMC", id: "why" },
        { label: "Preguntas", id: "faq" },
        { label: "Contacto", id: "contact" },
      ],
      cta: "Iniciar proyecto",
      ctaAria: "Iniciar proyecto",
      cursorWrite: "Escribir",
    },
    tweak: {
      label: "ajustar",
      siteTint: "Color del sitio",
      switchToLightTheme: "Cambiar a tema claro",
      switchToDarkTheme: "Cambiar a tema oscuro",
      languageToggle: "Idioma",
      languageSelector: "Idioma del sitio",
      previousLanguages: "Idiomas anteriores",
      nextLanguages: "Idiomas siguientes",
    },
    copyEmail: {
      copy: "Copiar correo",
      copied: "Copiado",
      copyAria: "Copiar {email} al portapapeles",
      copiedAria: "Correo copiado",
    },
    hero: {
      screenLabel: "01 Inicio",
      status: "Estudio de software · web · móvil · IA · automatización",
      async: "// global, asíncrono",
      heading: [
        { text: "Hacemos" },
        { text: "el" },
        { text: "software", serif: true, gapAfter: true },
        { text: "que" },
        { text: "tu negocio" },
        { text: "necesita.", serif: true },
      ],
      lead: [
        { text: "Diseñamos, construimos y reforzamos " },
        { text: "plataformas web", serif: true },
        { text: ", " },
        { text: "apps móviles", serif: true },
        { text: " y " },
        { text: "automatizaciones con IA", serif: true },
        { text: " — desde cero o sobre sistemas que ya están en producción." },
      ],
      years: "[ 8 años · ingeniería de producto ]",
      seniorLead: "Equipo senior",
      seniorTail: " · un único responsable",
      crew: "Un solo equipo para cuatro áreas",
      scroll: "Desplázate para leer",
    },
    marquee: [
      "Desarrollo web",
      "Desarrollo móvil",
      "IA y automatización",
      "Auditorías técnicas",
      "Consultoría TI",
      "Global · asíncrono",
      "Solo seniors",
      "Desde 2018",
    ],
    services: {
      screenLabel: "02 Servicios",
      section: "02 / Servicios",
      eyebrow: "Qué hacemos",
      title: [
        { text: "Cuatro " },
        { text: "áreas", serif: true },
        { text: ", un solo equipo detrás." },
      ],
      kicker:
        "Llevamos un producto desde cero o reconstruimos la parte que frena el avance. Un único equipo senior en las cuatro áreas.",
    },
    capabilities: [
      {
        index: "01",
        title: "Desarrollo web",
        description:
          "Plataformas SaaS, herramientas internas, portales de clientes y marketplaces, preparados para carga real y auditorías.",
        meta: "Diseño de producto · interfaz · servidor · infraestructura",
        focus: [
          "Desde cero o reconstrucción",
          "Interfaces de alta carga y datos",
          "Pagos, autenticación y permisos",
          "Integraciones con sistemas internos",
        ],
      },
      {
        index: "02",
        title: "Desarrollo móvil",
        description:
          "Apps iOS y Android listas para trabajo en campo: modo sin conexión, sincronización, notificaciones, pagos y procesos de lanzamiento.",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "Aplicaciones de consumo",
          "Aplicaciones de operaciones, campo y logística",
          "Publicación y lanzamientos",
          "Rendimiento por dispositivo",
        ],
      },
      {
        index: "03",
        title: "Soluciones de IA y automatización",
        description:
          "Mapeamos procesos reales, encontramos dónde la IA devuelve valor y construimos la capa de automatización.",
        meta: "Mapa de procesos · agentes · integraciones · controles",
        focus: [
          "Análisis de procesos",
          "Flujos con agentes y RAG",
          "Integraciones CRM, ERP y APIs",
          "Revisión humana en pasos clave",
        ],
      },
      {
        index: "04",
        title: "Consultoría TI y optimización",
        description:
          "Revisión de arquitectura, due diligence técnica, auditorías orientadas a SOC 2, planes de refactorización y optimización de costo y rendimiento.",
        meta: "Auditorías · arquitectura · seguridad · costo y rendimiento",
        focus: [
          "Auditorías de arquitectura y código",
          "Auditoría técnica SOC 2 y alcance",
          "Optimización de costos de nube",
          "Modernización de sistemas heredados y deuda técnica",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 Flujo",
      section: "03 / Flujo",
      eyebrow: "Cómo trabajamos",
      title: [
        { text: "Un " },
        { text: "proceso", serif: true, gapAfter: true },
        { text: " construido tras 8 años lanzando productos." },
      ],
      progressHint: "Arrastrar · desplazamiento · teclado",
      phaseLabel: "Fase",
    },
    processSteps: [
      {
        index: "01",
        title: "Descubrimiento y marco de negocio",
        summary:
          "Mapeamos objetivos, restricciones y el costo real del problema antes de tocar herramientas.",
        detail:
          "Salidas: marco del problema, métricas de éxito y una lista corta de lo que vale construir.",
        tags: ["objetivos", "restricciones", "riesgos"],
      },
      {
        index: "02",
        title: "Planificación y arquitectura",
        summary:
          "Alcance dividido en incrementos, arquitectura, modelo de datos, integraciones y plan de lanzamiento.",
        detail: "Ves la forma completa antes de empezar - sin cajas negras ni reescrituras sorpresa.",
        tags: ["alcance", "arquitectura", "hitos"],
      },
      {
        index: "03",
        title: "Diseño y UX",
        summary:
          "Interfaces basadas en el camino real del usuario, no en un panel de inspiración. Diseñadas junto a ingeniería.",
        detail:
          "Trabajamos en Figma con un sistema de diseño para que la interfaz soporte crecimiento.",
        tags: ["flujos", "sistema", "prototipos"],
      },
      {
        index: "04",
        title: "Ingeniería",
        summary:
          "Software funcional en incrementos cortos, con CI, pruebas, revisiones y observabilidad desde el primer día.",
        detail: "Puedes ver progreso en un entorno de pruebas en cualquier momento - no hay gran revelación final.",
        tags: ["incrementos", "revisiones", "pruebas"],
      },
      {
        index: "05",
        title: "Seguridad, refuerzo y lanzamiento",
        summary:
          "Modelado de amenazas, auditorías de dependencias y secretos, pruebas de carga y refuerzo técnico antes de una revisión externa de cumplimiento.",
        detail:
          "Lanzamos con guía de producción: guardias, plan de reversión y ruta de recuperación documentada.",
        tags: ["auditoría", "carga", "guía"],
      },
      {
        index: "06",
        title: "Soporte y evolución",
        summary:
          "Tras el lanzamiento seguimos con monitoreo, respuesta a incidentes e iteración con datos reales.",
        detail:
          "Elige formato: ventana fija de soporte, soporte mensual o entrega limpia a tu equipo.",
        tags: ["monitoreo", "iterar", "entrega"],
      },
    ],
    ai: {
      screenLabel: "04 IA y automatización",
      section: "04 / IA y automatización",
      eyebrow: "Análisis profundo",
      title: [
        { text: "Automatización " },
        { text: "IA", serif: true, gapAfter: true },
        { text: " que devuelve dinero." },
      ],
      kicker:
        'La mayoría de "proyectos de IA" falla porque automatiza lo equivocado. Primero buscamos procesos con retorno real y luego construimos el sistema.',
      vizTitle: "Líneas de señal · controladas por scroll",
      vizFlow: "auditoría -> objetivo -> arquitectura -> construcción",
      lanes: ["auditoría", "valor", "arquitectura", "construcción"],
      socLabel: "Auditoría técnica SOC 2",
      socTitle: "Cubrimos auditoría técnica y refactorización, no el programa de cumplimiento.",
      socBody:
        "Si un sistema necesita limpieza relacionada con SOC 2, auditamos código e infraestructura, identificamos bloqueos técnicos y refactorizamos las partes riesgosas.",
    },
    automationPhases: [
      {
        step: "01",
        title: "Auditoría de proceso",
        copy:
          "Mapeamos el flujo real con operadores: fugas de tiempo, errores caros y copias manuales entre sistemas.",
      },
      {
        step: "02",
        title: "Foco de valor",
        copy:
          "No todo merece automatización. Priorizamos por horas ahorradas, tasa de error e impacto posterior.",
      },
      {
        step: "03",
        title: "Arquitectura",
        copy:
          "Agentes, herramientas, reintentos, controles, revisión humana y observabilidad para que sea auditable.",
      },
      {
        step: "04",
        title: "Construcción e integración",
        copy:
          "Conectado a tu entorno técnico - CRM, ERP, almacén de datos y APIs internas - con control de acceso, registros y reversión.",
      },
    ],
    socReadinessItems: [
      "Auditoría técnica de código e infraestructura",
      "Plan de refactorización para bloqueos de seguridad y cumplimiento",
      "Control de acceso, SSO y roles de privilegio mínimo",
      "Registros de auditoría y monitoreo centralizados",
      "Copias de seguridad, recuperación ante desastres y guías de respuesta a incidentes",
      "Ajustes del flujo de desarrollo para control de cambios",
    ],
    game: {
      screenLabel: "05 Juego",
      cursorPlay: "Jugar",
      eyebrow: "Mini juego",
      title: "Perfect Build",
      closeAria: "Cerrar juego",
      score: "puntos",
      best: "mejor",
      combo: "combo",
      stageAria: "Toca para colocar el bloque en movimiento",
      status: {
        ready: "toca para empezar",
        playing: "toca para colocar",
        over: "construcción fallida",
      },
      rebuild: "toca para reconstruir",
      restart: "Reiniciar",
      controls: "clic · toque · espacio",
      cardMeta: "Mini juego · Perfect Build",
      cardNum: "05 / Juego",
      cardHeadline: [
        { text: "Juega el " },
        { text: "juego", serif: true, gapAfter: true },
        { text: " si quieres." },
      ],
      cardCopy: "Construye limpio. Acierta perfecto. Si fallas, la torre adelgaza.",
      cardCta: "Abrir Perfect Build",
    },
    why: {
      screenLabel: "06 Por qué NMC",
      section: "06 / Por qué NMC",
      eyebrow: "Las razones aburridas",
      title: [
        { text: "Las razones aburridas que " },
        { text: "sí", serif: true, gapAfter: true },
        { text: " importan." },
      ],
      kicker:
        "Sin muros de premios ni teatro corporativo. Solo lo que decide si un proyecto llega bien a producción.",
    },
    whyItems: [
      {
        index: "01",
        title: "8 años de producto",
        copy:
          "Suficiente para saber qué se rompe en producción y cerca de los detalles para arreglarlo.",
      },
      {
        index: "02",
        title: "Equipo solo senior",
        copy: "Sin traspasos a perfiles junior. Quienes definen el alcance son quienes escriben el código.",
      },
      {
        index: "03",
        title: "Un responsable claro",
        copy: "Hablas con quien responde por la entrega, no con un gestor rotativo.",
      },
      {
        index: "04",
        title: "Seguridad y estabilidad primero",
        copy:
          "Modelado de amenazas, higiene de dependencias y auditorías técnicas durante la construcción, no después del incidente.",
      },
      {
        index: "05",
        title: "Disciplina de costo y rendimiento",
        copy: "Perfilamos, medimos y recortamos desperdicio. Optimizar es parte de la construcción.",
      },
      {
        index: "06",
        title: "Global y cómodo en asíncrono",
        copy: "Trabajamos entre zonas horarias con actualizaciones escritas, traspasos claros y avance real.",
      },
    ],
    faq: {
      screenLabel: "07 Preguntas",
      section: "07 / Preguntas",
      eyebrow: "Preguntas y respuestas",
      title: [
        { text: "Respuestas " },
        { text: "antes", serif: true, gapAfter: true },
        { text: " de preguntar." },
      ],
    },
    faqItems: [
      {
        question: "¿Trabajan con productos existentes o solo desde cero?",
        answer:
          "Ambos. Cerca de la mitad de los proyectos son reconstrucciones u optimización de sistemas en producción.",
      },
      {
        question: "¿Cómo es una colaboración típica?",
        answer:
          "Descubrimiento de alcance fijo (1-3 semanas), luego entrega iterativa. Hay entorno de pruebas funcional desde la primera semana de ingeniería.",
      },
      {
        question: "¿Cómo fijan precio?",
        answer:
          "Fases cerradas tras el descubrimiento. Soporte mensual para acompañamiento largo. No vendemos horas; vendemos resultados.",
      },
      {
        question: "¿Pueden ayudar con SOC 2?",
        answer:
          "Solo la parte técnica: auditoría de código, revisión de infraestructura y refactorización de bloqueos obvios antes del cumplimiento formal.",
      },
      {
        question: "¿Qué tecnologías de IA usan?",
        answer:
          "No nos casamos con un proveedor. Elegimos por tarea: modelos fuertes para razonamiento, modelos de pesos abiertos en entornos controlados y almacenes vectoriales para búsqueda.",
      },
      {
        question: "¿Firman NDA y trabajan bajo nuestros contratos?",
        answer: "Sí. NDA antes del descubrimiento, luego tu acuerdo marco o el nuestro, lo que legal apruebe más rápido.",
      },
      {
        question: "¿Qué pasa después del lanzamiento?",
        answer:
          "Soporte fijo, acompañamiento mensual o entrega limpia a tu equipo con documentación completa.",
      },
      {
        question: "¿Dónde está el equipo?",
        answer:
          "Operamos globalmente y con comunicación asíncrona primero. La ubicación es legal; la entrega no depende de una zona horaria.",
      },
    ],
    contact: {
      screenLabel: "08 Contacto",
      section: "08 / Contacto",
      eyebrow: "Inicio",
      headingAria: "Cuéntanos qué quieres lanzar.",
      heading: [
        [{ text: "Cuéntanos" }, { text: "qué" }],
        [{ text: "quieres", serif: true }, { text: "lanzar." }],
      ],
      kicker:
        "Basta una nota corta: problema actual, plazo aproximado y lo que ya intentaste. Respondemos en un día hábil.",
      note: "Trabajamos en remoto · normalmente respondemos en un día hábil",
    },
    footer: {
      studio: "© 2026 NMC · Estudio de software, web, móvil e IA",
      worldwide: "Trabajamos en remoto",
      legal:
        "Aleksandr Nemkov, IE · Dirección registrada: Meskheti str. N 31g, piso 0, oficina N3, Borjomi 1200, Georgia",
      backdropSerif: "estudio",
    },
    form: {
      submitError: "Algo salió mal. Escríbenos directamente a hello@nmc.wtf.",
      successMeta: "Solicitud enviada",
      successTitle: "Mensaje recibido.",
      successBody:
        "Responderemos a {email} en un día hábil. Si es urgente, escribe directamente a hello@nmc.wtf.",
      anotherBrief: "Iniciar otra solicitud",
      topline: "Iniciar conversación",
      intro:
        "Una nota corta basta. Comparte el problema actual, plazo y lo que ya bloquea.",
      labels: {
        name: "Nombre",
        email: "Correo",
        company: "Empresa",
        optional: "Opcional",
        inquiryType: "Tipo de consulta",
        message: "Mensaje",
        hp: "Deja este campo vacío",
      },
      placeholders: {
        name: "Tu nombre",
        email: "tu@empresa.com",
        company: "Equipo de producto, operador o estudio",
        message: "¿Qué quieres lanzar, para cuándo y qué lo bloquea?",
      },
      hint: "Contexto corto y claro es suficiente. El resto lo definimos juntos.",
      consent: "Acepto que me contacten sobre esta solicitud.",
      send: "Enviar solicitud",
      sending: "Enviando...",
      caption: "Normalmente respondemos en un día hábil.",
      cursorSend: "Enviar",
      inquiryOptions: {
        new_project: "Proyecto nuevo desde cero",
        rebuild: "Reconstrucción / optimización de sistema existente",
        ai_automation: "Automatización con IA",
        soc2_readiness: "Auditoría técnica SOC 2 / refactorización",
        consulting: "Consultoría / revisión de arquitectura",
        general: "General",
      },
      errors: {
        name: "Introduce un nombre de 2 a 80 caracteres.",
        email: "Introduce un correo válido.",
        company: "La empresa debe tener 120 caracteres o menos.",
        inquiryType: "Selecciona un tipo de consulta válido.",
        message: "El mensaje debe tener entre 10 y 2000 caracteres.",
        consent: "El consentimiento es obligatorio antes de enviar.",
      },
    },
  },
  de: {
    header: {
      brand: "NMC / Softwarestudio",
      primaryNavAria: "Hauptnavigation",
      nav: [
        { label: "Leistungen", id: "services" },
        { label: "Ablauf", id: "workflow" },
        { label: "KI & Automatisierung", id: "ai" },
        { label: "Warum NMC", id: "why" },
        { label: "Fragen", id: "faq" },
        { label: "Kontakt", id: "contact" },
      ],
      cta: "Projekt starten",
      ctaAria: "Projekt starten",
      cursorWrite: "Schreiben",
    },
    tweak: {
      label: "anpassen",
      siteTint: "Farbe der Seite",
      switchToLightTheme: "Helles Design aktivieren",
      switchToDarkTheme: "Dunkles Design aktivieren",
      languageToggle: "Sprache",
      languageSelector: "Seitensprache",
      previousLanguages: "Vorherige Sprachen",
      nextLanguages: "Weitere Sprachen",
    },
    copyEmail: {
      copy: "E-Mail kopieren",
      copied: "Kopiert",
      copyAria: "{email} in die Zwischenablage kopieren",
      copiedAria: "E-Mail kopiert",
    },
    hero: {
      screenLabel: "01 Start",
      status: "Softwarestudio · Web · Mobile Apps · KI · Automatisierung",
      async: "// weltweit, asynchron",
      heading: [
        { text: "Wir" },
        { text: "liefern" },
        { text: "Software,", serif: true, gapAfter: true },
        { text: "die" },
        { text: "Ihr Unternehmen" },
        { text: "braucht.", serif: true },
      ],
      lead: [
        { text: "Wir konzipieren, bauen und härten " },
        { text: "Webplattformen", serif: true },
        { text: ", " },
        { text: "Mobile Apps", serif: true },
        { text: " und " },
        { text: "KI-Automatisierungen", serif: true },
        { text: " - von null oder für Systeme, die bereits in Produktion sind." },
      ],
      years: "[ 8 Jahre · Produktentwicklung ]",
      seniorLead: "Senior-Team",
      seniorTail: " · ein verantwortlicher Ansprechpartner",
      crew: "Ein Team über vier Bereiche",
      scroll: "Scrollen zum Lesen",
    },
    marquee: [
      "Webentwicklung",
      "Mobile Entwicklung",
      "KI & Automatisierung",
      "Technische Audits",
      "IT-Beratung",
      "Weltweit · asynchron",
      "Nur erfahrene Entwickler",
      "Seit 2018",
    ],
    services: {
      screenLabel: "02 Leistungen",
      section: "02 / Leistungen",
      eyebrow: "Was wir tun",
      title: [
        { text: "Vier " },
        { text: "Bereiche", serif: true },
        { text: ", ein Team dahinter." },
      ],
      kicker:
        "Wir starten Produkte von null oder bauen den Teil neu, der bremst. Ein Senior-Team über alle vier Bereiche.",
    },
    capabilities: [
      {
        index: "01",
        title: "Webentwicklung",
        description:
          "SaaS-Plattformen, interne Tools, Kundenportale und Marketplaces, gebaut für reale Last und Audits.",
        meta: "Produktdesign · Oberfläche · Backend · Infrastruktur",
        focus: [
          "Neuaufbau oder Umbau",
          "Oberflächen für hohe Last und viele Daten",
          "Zahlungen, Anmeldung, Berechtigungen",
          "Integrationen mit internen Systemen",
        ],
      },
      {
        index: "02",
        title: "Mobile Entwicklung",
        description:
          "iOS- und Android-Apps, die im Einsatz bestehen: Offline-Modus, Synchronisierung, Push, Zahlungen und Release-Prozesse.",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "Apps für Endnutzer",
          "Apps für Außendienst, Logistik und Betrieb",
          "Store-Einreichung und Releases",
          "Gerätespezifische Leistung",
        ],
      },
      {
        index: "03",
        title: "KI-Lösungen & Automatisierung",
        description:
          "Wir erfassen reale Geschäftsprozesse, finden messbaren KI-Wert und bauen die Automatisierung darum.",
        meta: "Prozesskarte · Agenten · Integrationen · Leitplanken",
        focus: [
          "Geschäftsprozessanalyse",
          "Agentische Abläufe und RAG",
          "CRM-, ERP- und API-Integrationen",
          "Menschliche Prüfung in Schlüsselschritten",
        ],
      },
      {
        index: "04",
        title: "IT-Beratung & Optimierung",
        description:
          "Architekturreviews, technische Due Diligence, SOC-2-orientierte Audits, Refactoring-Pläne sowie Kosten- und Leistungsoptimierung.",
        meta: "Audits · Architektur · Sicherheit · Kosten und Leistung",
        focus: [
          "Architektur- und Code-Audits",
          "Technischer SOC-2-Audit und Refactoring-Umfang",
          "Cloudkosten-Optimierung",
          "Modernisierung von Altsystemen und technische Schulden",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 Ablauf",
      section: "03 / Ablauf",
      eyebrow: "Wie wir arbeiten",
      title: [
        { text: "Ein " },
        { text: "Prozess", serif: true, gapAfter: true },
        { text: " aus 8 Jahren Produktlieferung." },
      ],
      progressHint: "Ziehen · Scrollen · Tastatur",
      phaseLabel: "Phase",
    },
    processSteps: [
      {
        index: "01",
        title: "Analyse & Geschäftsrahmen",
        summary:
          "Wir klären Ziele, Einschränkungen und echte Problemkosten, bevor wir Werkzeuge anfassen.",
        detail:
          "Ergebnis: Problemrahmen, Erfolgskriterien und eine kurze Liste dessen, was sich zu bauen lohnt.",
        tags: ["Ziele", "Einschränkungen", "Risiken"],
      },
      {
        index: "02",
        title: "Planung & Architektur",
        summary:
          "Umfang in Inkremente, technische Architektur, Datenmodell, Integrationen und Freigabeplan.",
        detail: "Sie sehen die ganze Form vor dem Start - keine undurchsichtigen Abläufe, keine überraschenden Neuschreibungen.",
        tags: ["Umfang", "Architektur", "Meilensteine"],
      },
      {
        index: "03",
        title: "Design und UX",
        summary:
          "Oberflächen entlang echter Nutzerpfade, nicht nach Moodboard. Design und Entwicklung arbeiten zusammen.",
        detail:
          "Wir arbeiten in Figma mit Designsystem, damit UI-Wachstum stabil bleibt.",
        tags: ["Abläufe", "System", "Prototypen"],
      },
      {
        index: "04",
        title: "Entwicklung",
        summary:
          "Funktionierende Software in kurzen Inkrementen, mit CI, Tests, Prüfungen und Beobachtbarkeit ab Tag eins.",
        detail: "Fortschritt ist jederzeit in der Testumgebung sichtbar - keine finale Enthüllung.",
        tags: ["Inkremente", "Prüfungen", "Testumgebung"],
      },
      {
        index: "05",
        title: "Sicherheit, Härtung & Freigabe",
        summary:
          "Bedrohungsmodellierung, Audits von Abhängigkeiten und geheimen Werten, Lasttests und Härtung vor externer Compliance-Arbeit.",
        detail:
          "Freigabe mit Produktionshandbuch: Bereitschaftsschritte, Rückrollplan und dokumentierter Wiederherstellungspfad.",
        tags: ["Audit", "Last", "Handbuch"],
      },
      {
        index: "06",
        title: "Betreuung & Weiterentwicklung",
        summary:
          "Nach dem Start bleiben wir am System: Überwachung, Störungsreaktion und Iteration anhand echter Nutzung.",
        detail:
          "Sie wählen: fixes Betreuungsfenster, monatliche Betreuung oder saubere Übergabe an Ihr internes Team.",
        tags: ["Überwachung", "Iterieren", "Übergabe"],
      },
    ],
    ai: {
      screenLabel: "04 KI & Automatisierung",
      section: "04 / KI & Automatisierung",
      eyebrow: "Tiefer Einblick",
      title: [
        { text: "KI-" },
        { text: "Automatisierung", serif: true, gapAfter: true },
        { text: ", die Geld zurückbringt." },
      ],
      kicker:
        'Die meisten "KI-Projekte" scheitern, weil sie das Falsche automatisieren. Wir suchen zuerst Prozesse mit echter Rendite und bauen dann das System.',
      vizTitle: "Signallinien · scrollgesteuert",
      vizFlow: "Audit -> Ziel -> Architektur -> Bau",
      lanes: ["Audit", "Wert", "Architektur", "Bau"],
      socLabel: "Technischer SOC-2-Audit",
      socTitle: "Wir übernehmen technische Audits und Überarbeitung, nicht das Compliance-Programm.",
      socBody:
        "Wenn ein System SOC 2-bezogene Bereinigung braucht, auditieren wir Code und Infrastruktur, identifizieren technische Blocker und überarbeiten riskante Teile gezielt.",
    },
    automationPhases: [
      {
        step: "01",
        title: "Prozess-Audit",
        copy:
          "Wir erfassen den echten Arbeitsablauf: Zeitverluste, teure Fehler und manuelle Datenkopien zwischen Systemen.",
      },
      {
        step: "02",
        title: "Wertfokus",
        copy:
          "Nicht jeder Prozess lohnt sich. Wir priorisieren nach gesparten Stunden, Fehlerquote und nachgelagerter Wirkung.",
      },
      {
        step: "03",
        title: "Architektur",
        copy:
          "Agenten, Werkzeuge, Wiederholungen, Leitplanken, menschliche Prüfung und Beobachtbarkeit, damit das System auditierbar bleibt.",
      },
      {
        step: "04",
        title: "Bau & Integration",
        copy:
          "In Ihr bestehendes Technologieumfeld integriert - CRM, ERP, Data Warehouse, interne APIs - mit Zugriffskontrolle, Protokollierung und Rollback.",
      },
    ],
    socReadinessItems: [
      "Technischer Audit von Codebasis und Infrastruktur",
      "Überarbeitungsplan für Sicherheits- und Compliance-Blocker",
      "Zugriffskontrolle, SSO und Rollen mit minimalen Rechten",
      "Zentrale Audit-Protokolle und Überwachung",
      "Backups, Notfallwiederherstellung und Handbücher für Störungsreaktion",
      "Korrekturen am Entwicklungsprozess für Änderungsmanagement",
    ],
    game: {
      screenLabel: "05 Spiel",
      cursorPlay: "Spielen",
      eyebrow: "Mini-Spiel",
      title: "Perfect Build",
      closeAria: "Spiel schließen",
      score: "Punkte",
      best: "Bestwert",
      combo: "Serie",
      stageAria: "Tippen, um den bewegten Block zu platzieren",
      status: {
        ready: "tippen zum Start",
        playing: "tippen zum Platzieren",
        over: "Bau verpasst",
      },
      rebuild: "tippen zum Neubau",
      restart: "Neustart",
      controls: "Klick · Tippen · Leertaste",
      cardMeta: "Mini-Spiel · Perfect Build",
      cardNum: "05 / Spiel",
      cardHeadline: [
        { text: "Spielen Sie das " },
        { text: "Spiel", serif: true, gapAfter: true },
        { text: ", wenn Sie möchten." },
      ],
      cardCopy: "Sauber bauen. Perfekt treffen. Verfehlen macht den Turm dünner.",
      cardCta: "Perfect Build öffnen",
    },
    why: {
      screenLabel: "06 Warum NMC",
      section: "06 / Warum NMC",
      eyebrow: "Die nüchternen Gründe",
      title: [
        { text: "Die nüchternen Gründe, die " },
        { text: "wirklich", serif: true, gapAfter: true },
        { text: " zählen." },
      ],
      kicker:
        "Keine Preiswand, kein Theater. Nur die Dinge, die entscheiden, ob ein Projekt gut live geht.",
    },
    whyItems: [
      {
        index: "01",
        title: "8 Jahre Produktarbeit",
        copy:
          "Lang genug, um Produktionsbrüche zu kennen, und nah genug an Details, um sie zu beheben.",
      },
      {
        index: "02",
        title: "Nur Senior-Team",
        copy: "Keine Übergabe an Junioren. Wer den Umfang definiert, schreibt auch Code.",
      },
      {
        index: "03",
        title: "Ein verantwortlicher Lead",
        copy: "Sie sprechen mit der Person, die die Lieferung verantwortet, nicht mit wechselndem Account Management.",
      },
      {
        index: "04",
        title: "Sicherheit und Stabilität zuerst",
        copy:
          "Bedrohungsmodellierung, Abhängigkeitshygiene und technische Audits während des Baus, nicht nach einem Incident.",
      },
      {
        index: "05",
        title: "Kosten- und Leistungsdisziplin",
        copy: "Wir profilieren, messen und reduzieren Verschwendung. Optimierung ist Teil des Baus.",
      },
      {
        index: "06",
        title: "Weltweit und asynchron gut nutzbar",
        copy: "Wir arbeiten über Zeitzonen hinweg mit schriftlichen Updates, klaren Übergaben und echtem Fortschritt.",
      },
    ],
    faq: {
      screenLabel: "07 Fragen",
      section: "07 / Fragen",
      eyebrow: "Fragen und Antworten",
      title: [
        { text: "Antworten, " },
        { text: "bevor", serif: true, gapAfter: true },
        { text: " Sie fragen." },
      ],
    },
    faqItems: [
      {
        question: "Arbeiten Sie mit bestehenden Produkten oder nur von null?",
        answer:
          "Beides. Etwa die Hälfte unserer Projekte sind Umbauten oder Optimierungen produktiver Systeme.",
      },
      {
        question: "Wie sieht eine typische Zusammenarbeit aus?",
        answer:
          "Analyse mit festem Umfang (1-3 Wochen), danach iterative Lieferung. Eine Testumgebung läuft ab der ersten Entwicklungswoche.",
      },
      {
        question: "Wie wird abgerechnet?",
        answer:
          "Feste Phasen nach der Analyse. Monatliche Betreuung für langfristigen Support. Wir verkaufen keine Stunden, sondern Ergebnisse.",
      },
      {
        question: "Können Sie bei SOC 2 helfen?",
        answer:
          "Nur technisch: Code-Audits, Infrastrukturreview und Refactoring offensichtlicher Blocker vor formaler Compliance-Arbeit.",
      },
      {
        question: "Welche KI-Technologien nutzen Sie?",
        answer:
          "Wir sind nicht an Anbieter gebunden. Pro Aufgabe wählen wir starke Modelle fürs Schlussfolgern, kontrollierte Open-Weight-Modelle und Vektorspeicher für Suche.",
      },
      {
        question: "Unterzeichnen Sie NDAs und arbeiten nach unseren Verträgen?",
        answer: "Ja. NDA vor der Analyse, danach Ihr Rahmenvertrag oder unserer - je nachdem, was die Rechtsabteilung schneller freigibt.",
      },
      {
        question: "Was passiert nach dem Launch?",
        answer:
          "Fixes Supportfenster, monatliche Betreuung oder saubere Übergabe an Ihr Team mit Dokumentation.",
      },
      {
        question: "Wo sitzt das Team?",
        answer:
          "Wir arbeiten weltweit und zuerst asynchron. Standort ist rechtlich; Lieferung hängt nicht an einer Zeitzone.",
      },
    ],
    contact: {
      screenLabel: "08 Kontakt",
      section: "08 / Kontakt",
      eyebrow: "Anfang",
      headingAria: "Sagen Sie uns, was Sie liefern möchten.",
      heading: [
        [{ text: "Sagen" }, { text: "Sie" }, { text: "uns" }],
        [{ text: "was", serif: true }, { text: "Sie" }, { text: "liefern" }, { text: "möchten." }],
      ],
      kicker:
        "Eine kurze Nachricht reicht: aktuelles Problem, grober Zeitplan, was Sie bereits versucht haben. Wir antworten innerhalb eines Werktags.",
      note: "Weltweit tätig · Antwort meist innerhalb eines Werktags",
    },
    footer: {
      studio: "© 2026 NMC · Softwarestudio für Web, Mobile und KI",
      worldwide: "Weltweit tätig",
      legal:
        "Aleksandr Nemkov, IE · Registrierte Adresse: Meskheti str. N 31g, Etage 0, Büro N3, Borjomi 1200, Georgia",
      backdropSerif: "Studio",
    },
    form: {
      submitError: "Etwas ist schiefgelaufen. Schreiben Sie direkt an hello@nmc.wtf.",
      successMeta: "Anfrage gesendet",
      successTitle: "Nachricht erhalten.",
      successBody:
        "Wir antworten an {email} innerhalb eines Werktags. Wenn es dringend ist, schreiben Sie direkt an hello@nmc.wtf.",
      anotherBrief: "Weitere Anfrage starten",
      topline: "Gespräch starten",
      intro:
        "Eine kurze Nachricht reicht. Teilen Sie Problem, Zeitplan und aktuelle Blocker.",
      labels: {
        name: "Name",
        email: "E-Mail",
        company: "Firma",
        optional: "Optional",
        inquiryType: "Anfragetyp",
        message: "Nachricht",
        hp: "Dieses Feld leer lassen",
      },
      placeholders: {
        name: "Ihr Name",
        email: "sie@firma.com",
        company: "Produktteam, Betreiber oder Studio",
        message: "Was möchten Sie liefern, bis wann, und was blockiert aktuell?",
      },
      hint: "Kurzer, klarer Kontext reicht. Den Rest klären wir gemeinsam.",
      consent: "Ich stimme zu, zu dieser Anfrage kontaktiert zu werden.",
      send: "Anfrage senden",
      sending: "Wird gesendet...",
      caption: "Antwort meist innerhalb eines Werktags.",
      cursorSend: "Senden",
      inquiryOptions: {
        new_project: "Neues Projekt von null",
        rebuild: "Umbau / Optimierung eines bestehenden Systems",
        ai_automation: "KI-Automatisierung",
        soc2_readiness: "Technischer SOC-2-Audit / Refactoring",
        consulting: "Beratung / Architekturreview",
        general: "Allgemein",
      },
      errors: {
        name: "Bitte geben Sie einen Namen mit 2 bis 80 Zeichen ein.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        company: "Firmenname darf höchstens 120 Zeichen haben.",
        inquiryType: "Bitte wählen Sie einen gültigen Anfragetyp.",
        message: "Die Nachricht muss zwischen 10 und 2000 Zeichen lang sein.",
        consent: "Zustimmung ist vor dem Senden erforderlich.",
      },
    },
  },
  fr: {
    header: {
      brand: "NMC / studio de développement logiciel",
      primaryNavAria: "Navigation principale",
      nav: [
        { label: "Services", id: "services" },
        { label: "Méthode", id: "workflow" },
        { label: "IA & automatisation", id: "ai" },
        { label: "Pourquoi NMC", id: "why" },
        { label: "Questions", id: "faq" },
        { label: "Contact", id: "contact" },
      ],
      cta: "Lancer un projet",
      ctaAria: "Lancer un projet",
      cursorWrite: "Écrire",
    },
    tweak: {
      label: "ajuster",
      siteTint: "Teinte du site",
      switchToLightTheme: "Passer au thème clair",
      switchToDarkTheme: "Passer au thème sombre",
      languageToggle: "Langue",
      languageSelector: "Langue du site",
      previousLanguages: "Langues précédentes",
      nextLanguages: "Langues suivantes",
    },
    copyEmail: {
      copy: "Copier l'e-mail",
      copied: "Copié",
      copyAria: "Copier {email} dans le presse-papiers",
      copiedAria: "E-mail copié",
    },
    hero: {
      screenLabel: "01 Accueil",
      status: "Studio de développement logiciel · web · mobile · IA · automatisation",
      async: "// mondial, asynchrone",
      heading: [
        { text: "Nous" },
        { text: "livrons" },
        { text: "le" },
        { text: "logiciel", serif: true, gapAfter: true },
        { text: "dont" },
        { text: "votre activité" },
        { text: "a besoin.", serif: true },
      ],
      lead: [
        { text: "Nous concevons, construisons et renforçons des " },
        { text: "plateformes web", serif: true },
        { text: ", des " },
        { text: "applications mobiles", serif: true },
        { text: " et des " },
        { text: "automatisations IA", serif: true },
        { text: " - de zéro ou sur des systèmes déjà en production." },
      ],
      years: "[ 8 ans · ingénierie produit ]",
      seniorLead: "Équipe senior",
      seniorTail: " · un responsable clair",
      crew: "Une équipe sur quatre axes",
      scroll: "Faites défiler pour lire",
    },
    marquee: [
      "Développement web",
      "Développement mobile",
      "IA & automatisation",
      "Audits techniques",
      "Conseil IT",
      "Mondial · asynchrone",
      "Équipe senior uniquement",
      "Depuis 2018",
    ],
    services: {
      screenLabel: "02 Services",
      section: "02 / Services",
      eyebrow: "Ce que nous faisons",
      title: [
        { text: "Quatre " },
        { text: "axes", serif: true },
        { text: ", une seule équipe derrière." },
      ],
      kicker:
        "Nous lançons un produit de zéro ou reconstruisons la partie qui freine. Une seule équipe senior sur les quatre axes.",
    },
    capabilities: [
      {
        index: "01",
        title: "Développement web",
        description:
          "Plateformes SaaS, outils internes, portails clients, marketplaces. Conçus pour la charge réelle et les audits.",
        meta: "Design produit · interface · backend · infrastructure",
        focus: [
          "De zéro ou reconstruction",
          "Interfaces haute charge et riches en données",
          "Paiements, authentification, permissions",
          "Intégrations avec systèmes internes",
        ],
      },
      {
        index: "02",
        title: "Développement mobile",
        description:
          "Applications iOS et Android robustes sur le terrain: mode hors ligne, synchronisation, notifications, paiements et processus de mise en production.",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "Applications grand public",
          "Applications terrain, logistique et opérations",
          "Soumission aux magasins d'applications et flux de mise en production",
          "Performance spécifique aux appareils",
        ],
      },
      {
        index: "03",
        title: "Solutions IA & automatisation",
        description:
          "Nous cartographions vos processus réels, trouvons où l'IA crée de la valeur et construisons l'automatisation autour.",
        meta: "Cartographie processus · agents · intégrations · garde-fous",
        focus: [
          "Analyse des processus métier",
          "Flux agentiques et RAG",
          "Intégrations CRM, ERP et APIs",
          "Revue humaine aux étapes clés",
        ],
      },
      {
        index: "04",
        title: "Conseil IT & optimisation",
        description:
          "Revue d'architecture, due diligence technique, audits orientés SOC 2, plans de refactorisation, optimisation coût et performance.",
        meta: "Audits · architecture · sécurité · coût et performance",
        focus: [
          "Audits d'architecture et de code",
          "Audit technique SOC 2 et périmètre de refactorisation",
          "Optimisation des coûts cloud",
          "Modernisation de l'existant et dette technique",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 Méthode",
      section: "03 / Méthode",
      eyebrow: "Notre méthode",
      title: [
        { text: "Un " },
        { text: "processus", serif: true, gapAfter: true },
        { text: " forgé par 8 ans de livraisons produit." },
      ],
      progressHint: "Glisser · défilement · clavier",
      phaseLabel: "Phase",
    },
    processSteps: [
      {
        index: "01",
        title: "Découverte & cadrage métier",
        summary:
          "Nous cadrons objectifs, contraintes et coût réel du problème avant de choisir les outils.",
        detail:
          "Sorties: cadrage du problème, métriques de succès et courte liste de ce qui vaut la peine d'être construit.",
        tags: ["objectifs", "contraintes", "risques"],
      },
      {
        index: "02",
        title: "Planification & architecture",
        summary:
          "Périmètre découpé en incréments, architecture technique, modèle de données, intégrations et plan de mise en production.",
        detail: "Vous voyez la forme complète avant le départ - pas de boîte noire, pas de réécriture surprise.",
        tags: ["périmètre", "architecture", "jalons"],
      },
      {
        index: "03",
        title: "Design et UX",
        summary:
          "Interfaces modelées sur le vrai parcours utilisateur, pas sur une planche d'inspiration. Design et ingénierie avancent ensemble.",
        detail:
          "Nous travaillons dans Figma avec un système de design pour que l'interface supporte la croissance.",
        tags: ["flux", "système", "prototypes"],
      },
      {
        index: "04",
        title: "Ingénierie",
        summary:
          "Logiciel fonctionnel en incréments courts, avec CI, tests, revues et observabilité dès le premier jour.",
        detail: "Vous pouvez suivre l'environnement de test à tout moment - pas de révélation finale.",
        tags: ["incréments", "revues", "test"],
      },
      {
        index: "05",
        title: "Sécurité, durcissement et mise en production",
        summary:
          "Modélisation des menaces, audits de dépendances et secrets, tests de charge et durcissement avant la conformité externe.",
        detail:
          "Nous livrons avec un guide de production: astreinte, retour arrière et chemin de récupération documenté.",
        tags: ["audit", "charge", "guide"],
      },
      {
        index: "06",
        title: "Accompagnement et évolution",
        summary:
          "Après le lancement: supervision, réponse aux incidents et itérations basées sur l'usage réel.",
        detail:
          "Vous choisissez: fenêtre d'accompagnement, accompagnement mensuel ou transfert propre à votre équipe.",
        tags: ["supervision", "itérer", "transfert"],
      },
    ],
    ai: {
      screenLabel: "04 IA & automatisation",
      section: "04 / IA & automatisation",
      eyebrow: "Analyse approfondie",
      title: [
        { text: "Une " },
        { text: "automatisation IA", serif: true, gapAfter: true },
        { text: " qui rend de l'argent." },
      ],
      kicker:
        "La plupart des \"projets IA\" échouent car ils automatisent la mauvaise chose. Nous cherchons d'abord les processus à retour réel.",
      vizTitle: "Lignes de signal · pilotées au défilement",
      vizFlow: "audit -> cible -> architecture -> construction",
      lanes: ["audit", "valeur", "architecture", "construction"],
      socLabel: "Audit technique SOC 2",
      socTitle: "Nous gérons l'audit technique et la refactorisation, pas le programme de conformité.",
      socBody:
          "Si un système nécessite un nettoyage lié à SOC 2, nous auditons code et infrastructure, identifions les blocages techniques et retravaillons les zones risquées.",
    },
    automationPhases: [
      {
        step: "01",
        title: "Audit de processus",
        copy:
          "Nous cartographions le flux réel: pertes de temps, erreurs coûteuses et copies manuelles entre systèmes.",
      },
      {
        step: "02",
        title: "Ciblage de valeur",
        copy:
          "Tout ne mérite pas une automatisation. Nous priorisons par heures économisées, taux d'erreur et impact en aval.",
      },
      {
        step: "03",
        title: "Architecture",
        copy:
          "Agents, outils, reprises, garde-fous, revue humaine et observabilité pour un système auditable.",
      },
      {
        step: "04",
        title: "Construction & intégration",
        copy:
          "Connecté à votre environnement technique - CRM, ERP, entrepôt de données, APIs internes - avec contrôle d'accès, journalisation et retour arrière.",
      },
    ],
    socReadinessItems: [
      "Audit technique de la base de code et de l'infrastructure",
      "Plan de refactorisation pour blocages sécurité et conformité",
      "Contrôle d'accès, SSO et rôles à privilège minimal",
      "Journaux d'audit et supervision centralisés",
      "Sauvegardes, reprise après sinistre et guides de réponse aux incidents",
      "Corrections du flux de développement alignées sur le contrôle des changements",
    ],
    game: {
      screenLabel: "05 Jeu",
      cursorPlay: "Jouer",
      eyebrow: "Mini-jeu",
      title: "Perfect Build",
      closeAria: "Fermer le jeu",
      score: "points",
      best: "meilleur",
      combo: "combo",
      stageAria: "Touchez pour placer le bloc en mouvement",
      status: {
        ready: "touchez pour démarrer",
        playing: "touchez pour placer",
        over: "construction manquée",
      },
      rebuild: "touchez pour reconstruire",
      restart: "Recommencer",
      controls: "clic · toucher · espace",
      cardMeta: "Mini-jeu · Perfect Build",
      cardNum: "05 / Jeu",
      cardHeadline: [
        { text: "Jouez au " },
        { text: "jeu", serif: true, gapAfter: true },
        { text: " si vous voulez." },
      ],
      cardCopy: "Construisez propre. Visez parfait. Ratez et la tour s'affine.",
      cardCta: "Ouvrir Perfect Build",
    },
    why: {
      screenLabel: "06 Pourquoi NMC",
      section: "06 / Pourquoi NMC",
      eyebrow: "Les raisons ennuyeuses",
      title: [
        { text: "Les raisons ennuyeuses qui " },
        { text: "comptent", serif: true, gapAfter: true },
        { text: " vraiment." },
      ],
      kicker:
        "Pas de mur de récompenses, pas de théâtre corporate. Juste ce qui décide si un projet arrive bien en production.",
    },
    whyItems: [
      {
        index: "01",
        title: "8 ans de produit",
        copy:
          "Assez long pour savoir ce qui casse en production, assez proche des détails pour le corriger.",
      },
      {
        index: "02",
        title: "Équipe senior uniquement",
        copy: "Pas de transfert à des juniors. Les personnes qui cadrent écrivent aussi le code.",
      },
      {
        index: "03",
        title: "Un responsable clair",
        copy: "Vous parlez à la personne responsable de la livraison, pas à un gestionnaire qui change.",
      },
      {
        index: "04",
        title: "Sécurité et stabilité d'abord",
        copy:
          "Modélisation des menaces, hygiène des dépendances et audits techniques pendant la construction, pas après l'incident.",
      },
      {
        index: "05",
        title: "Discipline coût et performance",
        copy: "Nous profilons, mesurons et réduisons le gaspillage. L'optimisation fait partie de la construction.",
      },
      {
        index: "06",
        title: "International et adapté à l'asynchrone",
        copy: "Nous travaillons entre fuseaux horaires avec mises à jour écrites, transferts clairs et vrai progrès.",
      },
    ],
    faq: {
      screenLabel: "07 Questions",
      section: "07 / Questions",
      eyebrow: "Questions et réponses",
      title: [
        { text: "Des réponses " },
        { text: "avant", serif: true, gapAfter: true },
        { text: " vos questions." },
      ],
    },
    faqItems: [
      {
        question: "Travaillez-vous avec des produits existants ou seulement de zéro ?",
        answer:
          "Les deux. Environ la moitié de nos missions sont des reconstructions ou optimisations de systèmes en production.",
      },
      {
        question: "À quoi ressemble une mission typique ?",
        answer:
          "Découverte à périmètre fixe (1-3 semaines), puis livraison itérative. L'environnement de test fonctionne dès la première semaine d'ingénierie.",
      },
      {
        question: "Comment fixez-vous les prix ?",
        answer:
          "Phases fixes après la découverte. Accompagnement mensuel pour le support long. Nous ne vendons pas des heures, mais des résultats.",
      },
      {
        question: "Pouvez-vous aider avec SOC 2 ?",
        answer:
          "Uniquement la partie technique: audit de code, revue d'infrastructure et refactorisation des blocages évidents avant la conformité formelle.",
      },
      {
        question: "Quelles technologies IA utilisez-vous ?",
        answer:
          "Nous ne sommes liés à aucun fournisseur. Nous choisissons par tâche: modèles forts pour le raisonnement, modèles à poids ouverts en environnement contrôlé et bases vectorielles pour la recherche.",
      },
      {
        question: "Signez-vous des NDA et travaillez-vous sous nos contrats ?",
        answer: "Oui. NDA avant la découverte, puis votre accord-cadre ou le nôtre, selon ce que le juridique valide le plus vite.",
      },
      {
        question: "Que se passe-t-il après le lancement ?",
        answer:
          "Fenêtre d'accompagnement fixe, accompagnement mensuel ou transfert propre à votre équipe avec documentation complète.",
      },
      {
        question: "Où est basée l'équipe ?",
        answer:
          "Nous opérons mondialement et d'abord en asynchrone. L'emplacement est juridique; la livraison n'est pas liée à un fuseau.",
      },
    ],
    contact: {
      screenLabel: "08 Contact",
      section: "08 / Contact",
      eyebrow: "Départ",
      headingAria: "Dites-nous ce que vous essayez de livrer.",
      heading: [
        [{ text: "Dites-nous" }, { text: "ce" }],
        [{ text: "que", serif: true }, { text: "vous" }, { text: "voulez" }, { text: "livrer." }],
      ],
      kicker:
        "Une courte note suffit: problème actuel, échéance approximative, ce que vous avez déjà tenté. Réponse sous un jour ouvré.",
      note: "Travail mondial · réponse généralement sous un jour ouvré",
    },
    footer: {
      studio: "© 2026 NMC · Studio de développement logiciel, web, mobile et IA",
      worldwide: "Travail mondial",
      legal:
        "Aleksandr Nemkov, IE · Adresse enregistrée: N 31g, étage 0, bureau N3, Meskheti str., Borjomi 1200, Georgia",
      backdropSerif: "studio",
    },
    form: {
      submitError: "Un problème est survenu. Écrivez-nous directement à hello@nmc.wtf.",
      successMeta: "Demande envoyée",
      successTitle: "Message reçu.",
      successBody:
        "Nous répondrons à {email} sous un jour ouvré. Si c'est urgent, écrivez directement à hello@nmc.wtf.",
      anotherBrief: "Démarrer une autre demande",
      topline: "Démarrer la conversation",
      intro:
        "Une courte note suffit. Partagez le problème actuel, le délai et ce qui bloque.",
      labels: {
        name: "Nom",
        email: "E-mail",
        company: "Entreprise",
        optional: "Optionnel",
        inquiryType: "Type de demande",
        message: "Message",
        hp: "Laissez ce champ vide",
      },
      placeholders: {
        name: "Votre nom",
        email: "vous@entreprise.com",
        company: "Équipe produit, opérateur ou studio",
        message: "Que voulez-vous livrer, pour quand, et qu'est-ce qui bloque ?",
      },
      hint: "Un contexte court et net suffit. Nous cadrerons le reste ensemble.",
      consent: "J'accepte d'être contacté à propos de cette demande.",
      send: "Envoyer la demande",
      sending: "Envoi...",
      caption: "Réponse généralement sous un jour ouvré.",
      cursorSend: "Envoyer",
      inquiryOptions: {
        new_project: "Nouveau projet de zéro",
        rebuild: "Reconstruction / optimisation d'un système existant",
        ai_automation: "Automatisation IA",
        soc2_readiness: "Audit technique SOC 2 / refactorisation",
        consulting: "Conseil / revue d'architecture",
        general: "Général",
      },
      errors: {
        name: "Veuillez saisir un nom entre 2 et 80 caractères.",
        email: "Veuillez saisir une adresse e-mail valide.",
        company: "Le nom d'entreprise doit faire 120 caractères ou moins.",
        inquiryType: "Veuillez choisir un type de demande valide.",
        message: "Le message doit contenir entre 10 et 2000 caractères.",
        consent: "Le consentement est requis avant l'envoi.",
      },
    },
  },
};

const extraDictionaries: Record<Exclude<LocaleCode, keyof typeof dictionaries>, SiteCopy> = {
  he: {
    header: {
      brand: "NMC / סטודיו לפיתוח תוכנה",
      primaryNavAria: "ניווט ראשי",
      nav: [
        { label: "שירותים", id: "services" },
        { label: "תהליך", id: "workflow" },
        { label: "בינה מלאכותית ואוטומציה", id: "ai" },
        { label: "למה NMC", id: "why" },
        { label: "שאלות", id: "faq" },
        { label: "קשר", id: "contact" },
      ],
      cta: "להתחיל פרויקט",
      ctaAria: "להתחיל פרויקט",
      cursorWrite: "כתיבה",
    },
    tweak: {
      label: "כוונון",
      siteTint: "גוון האתר",
      switchToLightTheme: "עבור לערכת נושא בהירה",
      switchToDarkTheme: "עבור לערכת נושא כהה",
      languageToggle: "שפה",
      languageSelector: "שפת האתר",
      previousLanguages: "שפות קודמות",
      nextLanguages: "שפות הבאות",
    },
    copyEmail: {
      copy: "העתקת אימייל",
      copied: "הועתק",
      copyAria: "העתקת {email} ללוח",
      copiedAria: "האימייל הועתק",
    },
    hero: {
      screenLabel: "01 מסך פתיחה",
      status: "סטודיו לפיתוח תוכנה · ווב · מובייל · בינה מלאכותית · אוטומציה",
      async: "// גלובלי, אסינכרוני",
      heading: [
        { text: "מספקים" },
        { text: "את" },
        { text: "התוכנה", serif: true, gapAfter: true },
        { text: "שהעסק" },
        { text: "שלכם" },
        { text: "צריך.", serif: true },
      ],
      lead: [
        { text: "אנחנו מתכננים, בונים ומקשיחים " },
        { text: "פלטפורמות ווב", serif: true },
        { text: ", " },
        { text: "אפליקציות מובייל", serif: true },
        { text: " ו" },
        { text: "אוטומציות בינה מלאכותית", serif: true },
        { text: " - מאפס או עבור מערכות שכבר פועלות בסביבת אמת." },
      ],
      years: "[ 8 שנים · הנדסת מוצר ]",
      seniorLead: "צוות בכיר",
      seniorTail: " · נקודת אחריות אחת",
      crew: "צוות אחד בארבעה תחומים",
      scroll: "גללו כדי לקרוא",
    },
    marquee: [
      "פיתוח ווב",
      "פיתוח מובייל",
      "בינה מלאכותית ואוטומציה",
      "אודיטים טכניים",
      "ייעוץ טכנולוגי",
      "גלובלי · אסינכרוני",
      "צוות בכיר בלבד",
      "מאז 2018",
    ],
    services: {
      screenLabel: "02 שירותים",
      section: "02 / שירותים",
      eyebrow: "מה אנחנו עושים",
      title: [
        { text: "ארבעה " },
        { text: "תחומים", serif: true },
        { text: ", צוות אחד מאחוריהם." },
      ],
      kicker:
        "אנחנו לוקחים מוצר מאפס או בונים מחדש את החלק שמאט אתכם. צוות בכיר אחד מטפל בכל ארבעת התחומים.",
    },
    capabilities: [
      {
        index: "01",
        title: "פיתוח ווב",
        description:
          "פלטפורמות SaaS, כלים פנימיים, פורטלי לקוחות ומרקטפלייסים. בנוי לעומס אמיתי ולאודיטים אמיתיים.",
        meta: "עיצוב מוצר · צד לקוח · צד שרת · תשתית",
        focus: [
          "מאפס או בנייה מחדש",
          "ממשקים עתירי נתונים ועומס",
          "תשלומים, הזדהות והרשאות",
          "אינטגרציות עם מערכות פנימיות",
        ],
      },
      {
        index: "02",
        title: "פיתוח מובייל",
        description:
          "אפליקציות iOS ו-Android שמחזיקות בשטח: מצב לא מקוון, סנכרון, התראות, תשלומים ותהליכי שחרור.",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "אפליקציות צרכניות",
          "אפליקציות שטח, לוגיסטיקה ותפעול",
          "הגשה לחנויות ותהליך שחרור",
          "שיפור ביצועים לפי מכשיר",
        ],
      },
      {
        index: "03",
        title: "פתרונות בינה מלאכותית ואוטומציה",
        description:
          "אנחנו ממפים תהליכי עבודה אמיתיים, מזהים איפה בינה מלאכותית באמת מחזירה ערך, ובונים סביב זה שכבת אוטומציה.",
        meta: "מיפוי תהליכים · סוכנים · אינטגרציות · מסילות הגנה",
        focus: [
          "ניתוח תהליכים עסקיים",
          "תהליכי סוכנים ומערכות RAG",
          "אינטגרציות CRM, ERP ו-API פנימיים",
          "בקרה אנושית בשלבים מרכזיים",
        ],
      },
      {
        index: "04",
        title: "ייעוץ טכנולוגי ואופטימיזציה",
        description:
          "סקירות ארכיטקטורה, בדיקת נאותות טכנית, אודיטים טכניים סביב SOC 2, תכנון ריפקטור ושיפור ביצועים ועלויות.",
        meta: "אודיטים · ארכיטקטורה · אבטחה · עלות וביצועים",
        focus: [
          "אודיטי ארכיטקטורה וקוד",
          "אודיט טכני SOC 2 והיקף ריפקטור",
          "אופטימיזציית עלויות ענן",
          "מודרניזציה של מערכות ותיקות והפחתת חוב טכני",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 תהליך",
      section: "03 / תהליך",
      eyebrow: "איך אנחנו עובדים",
      title: [
        { text: "תהליך " },
        { text: "שנבנה", serif: true, gapAfter: true },
        { text: " לאורך 8 שנים של השקת מוצרים." },
      ],
      progressHint: "גרירה · גלילה · מקלדת",
      phaseLabel: "שלב",
    },
    processSteps: [
      {
        index: "01",
        title: "גילוי ומסגור עסקי",
        summary:
          "ממפים מטרות עסקיות, אילוצים ואת המחיר האמיתי של הבעיה לפני שנוגעים בכלים.",
        detail:
          "תוצרים: מסגרת בעיה, מדדי הצלחה ורשימה קצרה של מה שבאמת שווה לבנות.",
        tags: ["מטרות", "אילוצים", "סיכונים"],
      },
      {
        index: "02",
        title: "תכנון וארכיטקטורה",
        summary:
          "מחלקים היקף לאינקרמנטים, מגדירים ארכיטקטורה, מודל נתונים, אינטגרציות ותוכנית שחרור.",
        detail: "אתם רואים את הצורה המלאה לפני שמתחילים - בלי קופסאות שחורות ובלי כתיבה מחדש בהפתעה.",
        tags: ["היקף", "ארכיטקטורה", "אבני דרך"],
      },
      {
        index: "03",
        title: "עיצוב ו-UX",
        summary:
          "ממשקים שמבוססים על מסלול משתמש אמיתי, לא על לוח השראה. מעוצבים יחד עם מי שיכתוב את הקוד.",
        detail:
          "עובדים ב-Figma עם מערכת עיצוב כדי שהממשק ישרוד גדילה של פיצ'רים.",
        tags: ["זרימות", "מערכת", "אבות טיפוס"],
      },
      {
        index: "04",
        title: "הנדסה",
        summary:
          "תוכנה עובדת באינקרמנטים קצרים, עם CI, בדיקות, סקירות ונראות תפעולית מהיום הראשון.",
        detail: "אפשר לראות התקדמות בסביבת בדיקות בכל רגע - אין שלב חשיפה בסוף.",
        tags: ["אינקרמנטים", "סקירות", "בדיקות"],
      },
      {
        index: "05",
        title: "אבטחה, הקשחה ושחרור",
        summary:
          "מודל איומים, אודיט תלותים וסודות, בדיקות עומס והקשחת מערכות לפני עבודה מול תאימות חיצונית.",
        detail:
          "משיקים עם נוהל הפעלה: צעדי כוננות, תוכנית חזרה לאחור ונתיב התאוששות מתועד.",
        tags: ["אודיט", "עומס", "נוהל"],
      },
      {
        index: "06",
        title: "תמיכה והתפתחות",
        summary:
          "אחרי ההשקה נשארים על המערכת: ניטור, תגובה לאירועים ואיטרציה לפי שימוש אמיתי.",
        detail:
          "אתם בוחרים את המבנה: חלון תמיכה קבוע, ליווי חודשי או העברה מסודרת לצוות שלכם.",
        tags: ["ניטור", "איטרציה", "העברה"],
      },
    ],
    ai: {
      screenLabel: "04 בינה מלאכותית ואוטומציה",
      section: "04 / בינה מלאכותית ואוטומציה",
      eyebrow: "צלילה לעומק",
      title: [
        { text: "אוטומציית " },
        { text: "בינה מלאכותית", serif: true, gapAfter: true },
        { text: " שמחזירה כסף." },
      ],
      kicker:
        'רוב "פרויקטי הבינה המלאכותית" נכשלים כי הם ממכנים את הדבר הלא נכון. אנחנו מתחילים מתהליכים עם החזר אמיתי ואז בונים את המערכת סביבם.',
      vizTitle: "מסלולי אות · מונעים בגלילה",
      vizFlow: "אודיט -> יעד -> ארכיטקטורה -> בנייה",
      lanes: ["אודיט", "ערך", "ארכיטקטורה", "בנייה"],
      socLabel: "אודיט טכני SOC 2",
      socTitle: "אנחנו מטפלים באודיט הטכני ובריפקטור, לא בתוכנית התאימות.",
      socBody:
        "כשמערכת צריכה ניקוי סביב SOC 2, אנחנו בודקים קוד ותשתיות, מזהים חסמים טכניים ומבצעים ריפקטור לחלקים המסוכנים.",
    },
    automationPhases: [
      {
        step: "01",
        title: "אודיט תהליך",
        copy:
          "יושבים עם האופרציה וממפים את זרימת העבודה האמיתית: איפה הזמן נוזל, איפה טעויות יקרות, ואיפה מעתיקים מידע ידנית.",
      },
      {
        step: "02",
        title: "בחירת ערך",
        copy:
          "לא כל תהליך שווה אוטומציה. מדרגים לפי שעות שנחסכות, שיעור טעויות והשפעה בהמשך.",
      },
      {
        step: "03",
        title: "ארכיטקטורה",
        copy:
          "סוכנים, כלים, ניסיונות חוזרים, מסילות הגנה, בקרה אנושית ונראות תפעולית כדי שהמערכת תהיה מוכנה לאודיט.",
      },
      {
        step: "04",
        title: "בנייה ואינטגרציה",
        copy:
          "מחובר לסביבה הטכנולוגית הקיימת - CRM, ERP, מחסן נתונים ו-API פנימיים - עם בקרת גישה, לוגים וחזרה לאחור.",
      },
    ],
    socReadinessItems: [
      "אודיט טכני לקוד ולתשתית",
      "תוכנית ריפקטור לחסמי אבטחה ותאימות",
      "בקרת גישה, SSO ותפקידים עם מינימום הרשאות",
      "לוגי אודיט וניטור מרכזיים",
      "גיבויים, התאוששות מאסון ונוהלי תגובה לאירועים",
      "תיקוני תהליך פיתוח עבור בקרת שינויים",
    ],
    game: {
      title: "Perfect Build",
      screenLabel: "05 משחק",
      cursorPlay: "לשחק",
      eyebrow: "מיני משחק",
      closeAria: "סגירת המשחק",
      score: "ניקוד",
      best: "שיא",
      combo: "קומבו",
      stageAria: "לחצו כדי להציב את הבלוק הזז",
      status: {
        ready: "לחצו להתחלה",
        playing: "לחצו להצבה",
        over: "הבנייה נכשלה",
      },
      rebuild: "לחצו לבנייה מחדש",
      restart: "התחלה מחדש",
      controls: "קליק · מגע · רווח",
      cardMeta: "מיני משחק · Perfect Build",
      cardNum: "05 / משחק",
      cardHeadline: [
        { text: "שחקו " },
        { text: "במשחק", serif: true, gapAfter: true },
        { text: " אם בא לכם." },
      ],
      cardCopy: "בונים נקי. פוגעים מושלם. פספוס הופך את המגדל לדק יותר.",
      cardCta: "פתיחת Perfect Build",
    },
    why: {
      screenLabel: "06 למה NMC",
      section: "06 / למה NMC",
      eyebrow: "הסיבות המשעממות",
      title: [
        { text: "הסיבות המשעממות ש" },
        { text: "באמת", serif: true, gapAfter: true },
        { text: " משנות." },
      ],
      kicker:
        "בלי קיר פרסים ובלי תיאטרון. רק הדברים שקובעים אם פרויקט מושק כמו שצריך.",
    },
    whyItems: [
      {
        index: "01",
        title: "8 שנים של עבודת מוצר",
        copy:
          "מספיק זמן כדי לדעת מה נשבר בסביבת אמת, ומספיק קרוב לפרטים כדי לתקן את זה.",
      },
      {
        index: "02",
        title: "צוות בכיר בלבד",
        copy: "אין העברה לג'וניורים. האנשים שמגדירים את העבודה הם האנשים שכותבים את הקוד.",
      },
      {
        index: "03",
        title: "אחראי אחד ברור",
        copy: "אתם מדברים עם מי שמחזיק את המסירה, לא עם מנהל לקוח מתחלף.",
      },
      {
        index: "04",
        title: "אבטחה ויציבות קודם",
        copy:
          "מודל איומים, היגיינת תלותים ואודיטים טכניים למערכות רגישות לתאימות - בזמן הבנייה, לא אחרי תקרית.",
      },
      {
        index: "05",
        title: "משמעת עלות וביצועים",
        copy: "מודדים, מפרופלים ומורידים בזבוז. אופטימיזציה היא חלק מהבנייה.",
      },
      {
        index: "06",
        title: "גלובלי ונוח לעבודה אסינכרונית",
        copy: "עובדים בין אזורי זמן. מקבלים עדכונים כתובים, העברה ברורה והתקדמות אמיתית.",
      },
    ],
    faq: {
      screenLabel: "07 שאלות",
      section: "07 / שאלות",
      eyebrow: "שאלות ותשובות",
      title: [
        { text: "תשובות " },
        { text: "לפני", serif: true, gapAfter: true },
        { text: " השאלות." },
      ],
    },
    faqItems: [
      {
        question: "אתם עובדים עם מוצרים קיימים או רק מאפס?",
        answer:
          "גם וגם. בערך חצי מהפרויקטים הם בנייה מחדש או אופטימיזציה של מערכות שכבר בסביבת אמת.",
      },
      {
        question: "איך נראה שיתוף פעולה טיפוסי?",
        answer:
          "גילוי עם היקף קבוע (1-3 שבועות), ואז מסירה איטרטיבית. סביבת בדיקות עובדת כבר מהשבוע הראשון של ההנדסה.",
      },
      {
        question: "איך אתם מתמחרים?",
        answer:
          "שלבים קבועים אחרי גילוי. ליווי חודשי לתמיכה ארוכה. אנחנו לא מוכרים שעות - אנחנו מוכרים תוצאות.",
      },
      {
        question: "אפשר לעזור עם SOC 2?",
        answer:
          "רק בצד הטכני: אודיט קוד, סקירת תשתיות וריפקטור של חסמים ברורים לפני תהליך תאימות פורמלי.",
      },
      {
        question: "באילו טכנולוגיות בינה מלאכותית אתם משתמשים?",
        answer:
          "אנחנו לא נעולים לספק. בוחרים לפי משימה: מודלים חזקים לחשיבה, מודלים עם משקלים פתוחים לסביבות מבוקרות, ומאגרי וקטורים לחיפוש.",
      },
      {
        question: "אתם חותמים NDA ועובדים תחת החוזים שלנו?",
        answer: "כן. NDA לפני גילוי, ואז ההסכם המסחרי שלכם או שלנו - מה שמתקדם מהר יותר אצל היועצים המשפטיים.",
      },
      {
        question: "מה קורה אחרי ההשקה?",
        answer:
          "שלוש אפשרויות: חלון תמיכה קבוע, ליווי חודשי או העברה נקייה לצוות שלכם עם תיעוד מלא.",
      },
      {
        question: "איפה הצוות יושב?",
        answer:
          "אנחנו עובדים גלובלית ובאסינכרון כברירת מחדל. מיקום הוא עניין משפטי; המסירה לא תלויה באזור זמן.",
      },
    ],
    contact: {
      screenLabel: "08 קשר",
      section: "08 / קשר",
      eyebrow: "התחלה",
      headingAria: "ספרו לנו מה אתם מנסים להשיק.",
      heading: [
        [{ text: "ספרו" }, { text: "לנו" }],
        [{ text: "מה", serif: true }, { text: "אתם" }, { text: "מנסים" }, { text: "להשיק." }],
      ],
      kicker:
        "מספיק פתק קצר: הבעיה הנוכחית, לוח זמנים משוער ומה כבר ניסיתם. נחזור בתוך יום עבודה אחד.",
      note: "עובדים גלובלית · בדרך כלל עונים בתוך יום עבודה אחד",
    },
    footer: {
      studio: "© 2026 NMC · סטודיו לפיתוח תוכנה, ווב, מובייל ובינה מלאכותית",
      worldwide: "עובדים גלובלית",
      legal:
        "Aleksandr Nemkov, IE · כתובת רשומה: Meskheti str. N 31g, קומה 0, משרד N3, Borjomi 1200, Georgia",
      backdropSerif: "סטודיו",
    },
    form: {
      submitError: "משהו השתבש. כתבו אלינו ישירות ל-hello@nmc.wtf.",
      successMeta: "הפנייה נשלחה",
      successTitle: "ההודעה התקבלה.",
      successBody:
        "נחזור אל {email} בתוך יום עבודה אחד. אם זה דחוף, כתבו ישירות ל-hello@nmc.wtf.",
      anotherBrief: "להתחיל פנייה נוספת",
      topline: "להתחיל שיחה",
      intro:
        "מספיק פתק קצר. שתפו את הבעיה הנוכחית, לוח הזמנים ומה חוסם כרגע.",
      labels: {
        name: "שם",
        email: "אימייל",
        company: "חברה",
        optional: "אופציונלי",
        inquiryType: "סוג פנייה",
        message: "הודעה",
        hp: "השאירו את השדה הזה ריק",
      },
      placeholders: {
        name: "השם שלכם",
        email: "you@company.com",
        company: "צוות מוצר, אופרציה או סטודיו",
        message: "מה אתם מנסים להשיק, עד מתי ומה חוסם כרגע?",
      },
      hint: "הקשר קצר ומדויק מספיק. את השאר נגדיר יחד.",
      consent: "אני מסכים/ה שייצרו איתי קשר לגבי הבקשה הזו.",
      send: "שליחת פנייה",
      sending: "שולחים...",
      caption: "בדרך כלל עונים בתוך יום עבודה אחד.",
      cursorSend: "שליחה",
      inquiryOptions: {
        new_project: "פרויקט חדש מאפס",
        rebuild: "בנייה מחדש / אופטימיזציה למערכת קיימת",
        ai_automation: "אוטומציית בינה מלאכותית",
        soc2_readiness: "אודיט טכני SOC 2 / ריפקטור",
        consulting: "ייעוץ / סקירת ארכיטקטורה",
        general: "כללי",
      },
      errors: {
        name: "הזינו שם באורך 2 עד 80 תווים.",
        email: "הזינו כתובת אימייל תקינה.",
        company: "שם החברה חייב להיות עד 120 תווים.",
        inquiryType: "בחרו סוג פנייה תקין.",
        message: "ההודעה חייבת להיות בין 10 ל-2000 תווים.",
        consent: "נדרש אישור לפני השליחה.",
      },
    },
  },
  it: {
    header: {
      brand: "NMC / studio di sviluppo software",
      primaryNavAria: "Navigazione principale",
      nav: [
        { label: "Servizi", id: "services" },
        { label: "Processo", id: "workflow" },
        { label: "IA e automazione", id: "ai" },
        { label: "Perché NMC", id: "why" },
        { label: "Domande", id: "faq" },
        { label: "Contatti", id: "contact" },
      ],
      cta: "Avvia un progetto",
      ctaAria: "Avvia un progetto",
      cursorWrite: "Scrivi",
    },
    tweak: {
      label: "regola",
      siteTint: "Tinta del sito",
      switchToLightTheme: "Passa al tema chiaro",
      switchToDarkTheme: "Passa al tema scuro",
      languageToggle: "Lingua",
      languageSelector: "Lingua del sito",
      previousLanguages: "Lingue precedenti",
      nextLanguages: "Lingue successive",
    },
    copyEmail: {
      copy: "Copia e-mail",
      copied: "Copiata",
      copyAria: "Copia {email} negli appunti",
      copiedAria: "E-mail copiata",
    },
    hero: {
      screenLabel: "01 Hero",
      status: "Studio di sviluppo software · web · mobile · IA · automazione",
      async: "// globale, asincrono",
      heading: [
        { text: "Spediamo" },
        { text: "il" },
        { text: "software", serif: true, gapAfter: true },
        { text: "che" },
        { text: "il tuo business" },
        { text: "richiede.", serif: true },
      ],
      lead: [
        { text: "Progettiamo, costruiamo e rendiamo solide " },
        { text: "piattaforme web", serif: true },
        { text: ", " },
        { text: "app mobile", serif: true },
        { text: " e " },
        { text: "automazioni IA", serif: true },
        { text: " - da zero o su sistemi già in produzione." },
      ],
      years: "[ 8 anni · ingegneria di prodotto ]",
      seniorLead: "Team senior",
      seniorTail: " · un solo punto di responsabilità",
      crew: "Un team su quattro linee",
      scroll: "Scorri per leggere",
    },
    marquee: [
      "Sviluppo web",
      "Sviluppo mobile",
      "IA e automazione",
      "Audit tecnici",
      "Consulenza IT",
      "Globale · asincrono",
      "Solo senior",
      "Dal 2018",
    ],
    services: {
      screenLabel: "02 Servizi",
      section: "02 / Servizi",
      eyebrow: "Cosa facciamo",
      title: [
        { text: "Quattro " },
        { text: "aree", serif: true },
        { text: ", un solo team dietro." },
      ],
      kicker:
        "Portiamo un prodotto da zero o ricostruiamo la parte che lo rallenta. Un solo team senior su tutte e quattro.",
    },
    capabilities: [
      {
        index: "01",
        title: "Sviluppo web",
        description:
          "Piattaforme SaaS, strumenti interni, portali clienti e marketplace. Costruiti per carico reale e audit reali.",
        meta: "Design prodotto · interfaccia · backend · infrastruttura",
        focus: [
          "Da zero o ricostruzione",
          "Interfacce ad alto carico e ricche di dati",
          "Pagamenti, autenticazione, permessi",
          "Integrazioni con sistemi interni",
        ],
      },
      {
        index: "02",
        title: "Sviluppo mobile",
        description:
          "App iOS e Android pronte per il campo: modalità offline, sincronizzazione, notifiche push, pagamenti e pipeline di rilascio.",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "App consumer",
          "App per campo, logistica e operazioni",
          "Invio agli store e flusso di rilascio",
          "Performance per dispositivo",
        ],
      },
      {
        index: "03",
        title: "Soluzioni IA e automazione",
        description:
          "Mappiamo i processi reali, troviamo dove l'IA restituisce valore e costruiamo l'automazione intorno.",
        meta: "Mappatura processi · agenti · integrazioni · controlli",
        focus: [
          "Analisi dei processi business",
          "Flussi agentici e sistemi RAG",
          "Integrazioni CRM, ERP e API interne",
          "Revisione con supervisione umana",
        ],
      },
      {
        index: "04",
        title: "Consulenza IT e ottimizzazione",
        description:
          "Revisioni architetturali, due diligence tecnica, audit tecnico SOC 2, piani di rifattorizzazione e ottimizzazione di costi e performance.",
        meta: "Audit · architettura · sicurezza · costi e performance",
        focus: [
          "Audit di architettura e codice",
          "Audit tecnico SOC 2 e perimetro di rifattorizzazione",
          "Ottimizzazione dei costi cloud",
          "Modernizzazione legacy e riduzione del debito tecnico",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 Processo",
      section: "03 / Processo",
      eyebrow: "Come lavoriamo",
      title: [
        { text: "Un " },
        { text: "processo", serif: true, gapAfter: true },
        { text: " costruito in 8 anni di prodotti spediti." },
      ],
      progressHint: "Trascina · scorri · tastiera",
      phaseLabel: "Fase",
    },
    processSteps: [
      {
        index: "01",
        title: "Analisi iniziale e inquadramento business",
        summary:
          "Mappiamo obiettivi, vincoli e costo reale del problema prima di toccare gli strumenti.",
        detail:
          "Output: frame del problema, metriche di successo e lista breve di cosa vale costruire.",
        tags: ["obiettivi", "vincoli", "rischi"],
      },
      {
        index: "02",
        title: "Pianificazione e architettura",
        summary:
          "Perimetro in incrementi, architettura tecnica, modello dati, integrazioni e piano di rilascio.",
        detail: "Vedete la forma completa prima di partire - niente scatole nere, niente riscritture a sorpresa.",
        tags: ["perimetro", "architettura", "milestone"],
      },
      {
        index: "03",
        title: "Progettazione e UX",
        summary:
          "Interfacce modellate sul percorso reale dell'utente, non su moodboard. Design e sviluppo lavorano insieme.",
        detail:
          "Lavoriamo in Figma con un sistema di design, così l'interfaccia regge la crescita delle funzionalità.",
        tags: ["flow", "sistema", "prototipi"],
      },
      {
        index: "04",
        title: "Sviluppo",
        summary:
          "Software funzionante in incrementi brevi, con CI, test, revisioni e osservabilità dal primo giorno.",
        detail: "Potete controllare l'ambiente di prova in qualsiasi momento - niente reveal finale.",
        tags: ["incrementi", "revisioni", "prova"],
      },
      {
        index: "05",
        title: "Sicurezza, irrobustimento e rilascio",
        summary:
          "Modellazione delle minacce, audit di dipendenze e segreti, test di carico e irrobustimento prima della conformità esterna.",
        detail:
          "Rilasciamo con runbook di produzione: procedure di reperibilità, piano di ripristino e percorso di recupero documentato.",
        tags: ["audit", "carico", "runbook"],
      },
      {
        index: "06",
        title: "Supporto ed evoluzione",
        summary:
          "Dopo il lancio restiamo sul sistema: monitoraggio, risposta agli incidenti e iterazione sui dati reali.",
        detail:
          "Scegliete il formato: finestra di supporto, presidio mensile o passaggio ordinato al vostro team.",
        tags: ["monitoraggio", "iterazione", "passaggio"],
      },
    ],
    ai: {
      screenLabel: "04 IA e automazione",
      section: "04 / IA e automazione",
      eyebrow: "Approfondimento",
      title: [
        { text: "Automazione " },
        { text: "IA", serif: true, gapAfter: true },
        { text: " che restituisce denaro." },
      ],
      kicker:
        'La maggior parte dei "progetti IA" fallisce perché automatizza la cosa sbagliata. Partiamo dai processi con ROI reale e poi costruiamo il sistema.',
      vizTitle: "Flussi di segnale · guidati dallo scorrimento",
      vizFlow: "audit -> obiettivo -> architettura -> sviluppo",
      lanes: ["audit", "valore", "architettura", "sviluppo"],
      socLabel: "Audit tecnico SOC 2",
      socTitle: "Gestiamo audit tecnico e rifattorizzazione, non il programma di conformità.",
      socBody:
        "Se un sistema richiede pulizia legata a SOC 2, auditiamo codice e infrastruttura, identifichiamo i blocchi tecnici e rifattorizziamo le parti rischiose.",
    },
    automationPhases: [
      {
        step: "01",
        title: "Audit del processo",
        copy:
          "Mappiamo il flusso reale con gli operatori: perdite di tempo, errori costosi e dati copiati a mano tra sistemi.",
      },
      {
        step: "02",
        title: "Target di valore",
        copy:
          "Non tutto merita automazione. Classifichiamo per ore risparmiate, tasso di errore e impatto a valle.",
      },
      {
        step: "03",
        title: "Architettura",
        copy:
          "Agenti, strumenti, tentativi ripetuti, controlli, revisione umana e osservabilità per un sistema auditabile.",
      },
      {
        step: "04",
        title: "Sviluppo e integrazione",
        copy:
          "Collegato al vostro ecosistema - CRM, ERP, data warehouse, API interne - con controllo accessi, registrazione e ripristino.",
      },
    ],
    socReadinessItems: [
      "Audit tecnico di codebase e infrastruttura",
      "Piano di rifattorizzazione per blocchi di sicurezza e conformità",
      "Controllo accessi, SSO e ruoli a privilegio minimo",
      "Log di audit e monitoraggio centralizzati",
      "Backup, disaster recovery e runbook di risposta agli incidenti",
      "Correzioni del flusso di sviluppo allineate al change management",
    ],
    game: {
      title: "Perfect Build",
      screenLabel: "05 Gioco",
      cursorPlay: "Gioca",
      eyebrow: "Mini gioco",
      cardMeta: "Mini gioco · Perfect Build",
      closeAria: "Chiudi gioco",
      score: "punteggio",
      best: "migliore",
      combo: "combo",
      stageAria: "Tocca per posizionare il blocco in movimento",
      status: {
        ready: "tocca per iniziare",
        playing: "tocca per piazzare",
        over: "costruzione fallita",
      },
      rebuild: "tocca per ricostruire",
      restart: "Riavvia",
      controls: "clic · tocco · spazio",
      cardNum: "05 / Gioco",
      cardHeadline: [
        { text: "Gioca il " },
        { text: "gioco", serif: true, gapAfter: true },
        { text: " se vuoi." },
      ],
      cardCopy: "Costruisci pulito. Colpisci perfetto. Se sbagli, la torre si assottiglia.",
      cardCta: "Apri Perfect Build",
    },
    why: {
      screenLabel: "06 Perché NMC",
      section: "06 / Perché NMC",
      eyebrow: "Le ragioni noiose",
      title: [
        { text: "Le ragioni noiose che " },
        { text: "contano", serif: true, gapAfter: true },
        { text: " davvero." },
      ],
      kicker:
        "Niente parete di premi, niente teatro. Solo ciò che decide se un progetto viene spedito bene.",
    },
    whyItems: [
      {
        index: "01",
        title: "8 anni di prodotto",
        copy:
          "Abbastanza per aver visto cosa si rompe in produzione e abbastanza vicini ai dettagli per sistemarlo.",
      },
      {
        index: "02",
        title: "Team solo senior",
        copy: "Nessun passaggio a profili junior. Chi definisce il perimetro scrive anche il codice.",
      },
      {
        index: "03",
        title: "Un lead responsabile",
        copy: "Parlate con chi possiede la consegna, non con un referente commerciale a rotazione.",
      },
      {
        index: "04",
        title: "Sicurezza e stabilità prima",
        copy:
          "Modellazione delle minacce, igiene delle dipendenze e audit tecnici durante la costruzione, non dopo l'incidente.",
      },
      {
        index: "05",
        title: "Disciplina su costi e performance",
        copy: "Profiliamo, misuriamo e tagliamo sprechi. L'ottimizzazione è parte della costruzione.",
      },
      {
        index: "06",
        title: "Globale e adatto all'asincrono",
        copy: "Lavoriamo tra fusi orari con aggiornamenti scritti, passaggi chiari e progresso reale.",
      },
    ],
    faq: {
      screenLabel: "07 Domande",
      section: "07 / Domande",
      eyebrow: "Domande frequenti",
      title: [
        { text: "Risposte " },
        { text: "prima", serif: true, gapAfter: true },
        { text: " delle domande." },
      ],
    },
    faqItems: [
      {
        question: "Lavorate con prodotti esistenti o solo da zero?",
        answer:
          "Entrambi. Circa metà delle collaborazioni sono ricostruzioni o ottimizzazioni di sistemi già in produzione.",
      },
      {
        question: "Com'è una collaborazione tipica?",
        answer:
          "Analisi iniziale a perimetro fisso (1-3 settimane), poi consegna iterativa. L'ambiente di prova funziona dalla prima settimana di sviluppo.",
      },
      {
        question: "Come definite il prezzo?",
        answer:
          "Fasi fisse dopo l'analisi iniziale. Presidio mensile per il supporto lungo. Non vendiamo ore - vendiamo risultati.",
      },
      {
        question: "Potete aiutare con SOC 2?",
        answer:
          "Solo la parte tecnica: audit del codice, revisione infrastrutturale e rifattorizzazione dei blocchi prima della conformità formale.",
      },
      {
        question: "Quali tecnologie IA usate?",
        answer:
          "Non siamo legati a un modello. Scegliamo per compito: modelli di frontiera, modelli a pesi aperti controllati, archivi vettoriali per il recupero.",
      },
      {
        question: "Firmate NDA e lavorate con i nostri contratti?",
        answer: "Sì. NDA prima dell'analisi iniziale, poi il vostro MSA o il nostro, quello che l'ufficio legale approva prima.",
      },
      {
        question: "Cosa succede dopo il lancio?",
        answer:
          "Supporto fisso, presidio mensile o passaggio ordinato al vostro team con documentazione completa.",
      },
      {
        question: "Dove si trova il team?",
        answer:
          "Operiamo a livello globale e in modo asincrono. La sede è un dato legale; la consegna non dipende da un fuso orario.",
      },
    ],
    contact: {
      screenLabel: "08 Contatti",
      section: "08 / Contatti",
      eyebrow: "Inizio",
      headingAria: "Raccontateci cosa state cercando di spedire.",
      heading: [
        [{ text: "Raccontateci" }, { text: "cosa" }],
        [{ text: "volete", serif: true }, { text: "spedire." }],
      ],
      kicker:
        "Basta una nota breve: problema attuale, scadenza indicativa e cosa avete già provato. Rispondiamo entro un giorno lavorativo.",
      note: "Lavoriamo a livello globale · di solito rispondiamo entro un giorno lavorativo",
    },
    footer: {
      studio: "© 2026 NMC · Studio di sviluppo software, web, mobile e IA",
      worldwide: "Lavoriamo a livello globale",
      legal:
        "Aleksandr Nemkov, IE · Sede legale: N 31g, piano 0, ufficio N3, Meskheti str., Borjomi 1200, Georgia",
      backdropSerif: "studio",
    },
    form: {
      submitError: "Qualcosa è andato storto. Scriveteci direttamente a hello@nmc.wtf.",
      successMeta: "Richiesta inviata",
      successTitle: "Messaggio ricevuto.",
      successBody:
        "Risponderemo a {email} entro un giorno lavorativo. Se è urgente, scrivete direttamente a hello@nmc.wtf.",
      anotherBrief: "Avvia un'altra richiesta",
      topline: "Avvia la conversazione",
      intro:
        "Basta una nota breve. Condividete problema attuale, scadenza e cosa blocca.",
      labels: {
        name: "Nome",
        email: "E-mail",
        company: "Azienda",
        optional: "Opzionale",
        inquiryType: "Tipo di richiesta",
        message: "Messaggio",
        hp: "Lascia questo campo vuoto",
      },
      placeholders: {
        name: "Il tuo nome",
        email: "tu@azienda.com",
        company: "Team prodotto, operatore o studio",
        message: "Cosa volete spedire, entro quando, e cosa blocca?",
      },
      hint: "Un contesto breve e preciso è sufficiente. Il resto lo definiremo insieme.",
      consent: "Accetto di essere contattato per questa richiesta.",
      send: "Invia la richiesta",
      sending: "Invio...",
      caption: "Di solito rispondiamo entro un giorno lavorativo.",
      cursorSend: "Invia",
      inquiryOptions: {
        new_project: "Nuovo progetto da zero",
        rebuild: "Ricostruzione / ottimizzazione di sistema esistente",
        ai_automation: "Automazione IA",
        soc2_readiness: "Audit tecnico SOC 2 / rifattorizzazione",
        consulting: "Consulenza / revisione architetturale",
        general: "Generale",
      },
      errors: {
        name: "Inserisci un nome tra 2 e 80 caratteri.",
        email: "Inserisci un indirizzo e-mail valido.",
        company: "Il nome azienda deve avere massimo 120 caratteri.",
        inquiryType: "Seleziona un tipo di richiesta valido.",
        message: "Il messaggio deve contenere tra 10 e 2000 caratteri.",
        consent: "Il consenso è richiesto prima dell'invio.",
      },
    },
  },
  zh: {
    header: {
      brand: "NMC / 软件开发工作室",
      primaryNavAria: "主导航",
      nav: [
        { label: "服务", id: "services" },
        { label: "流程", id: "workflow" },
        { label: "人工智能与自动化", id: "ai" },
        { label: "为什么选 NMC", id: "why" },
        { label: "常见问题", id: "faq" },
        { label: "联系", id: "contact" },
      ],
      cta: "启动项目",
      ctaAria: "启动项目",
      cursorWrite: "联系",
    },
    tweak: {
      label: "调整",
      siteTint: "站点色调",
      switchToLightTheme: "切换到浅色主题",
      switchToDarkTheme: "切换到深色主题",
      languageToggle: "语言",
      languageSelector: "站点语言",
      previousLanguages: "上一组语言",
      nextLanguages: "下一组语言",
    },
    copyEmail: {
      copy: "复制邮箱",
      copied: "已复制",
      copyAria: "复制 {email} 到剪贴板",
      copiedAria: "邮箱已复制",
    },
    hero: {
      screenLabel: "01 首屏",
      status: "软件开发工作室 · 网站 · 移动应用 · 人工智能 · 自动化",
      async: "// 全球协作，异步优先",
      heading: [
        { text: "交付" },
        { text: "业务" },
        { text: "真正需要的", serif: true, gapAfter: true },
        { text: "软件。" },
      ],
      lead: [
        { text: "我们设计、构建并加固" },
        { text: "网站平台", serif: true },
        { text: "、" },
        { text: "移动应用", serif: true },
        { text: "和" },
        { text: "人工智能自动化", serif: true },
        { text: " - 无论是从零开始，还是修复已经上线的系统。" },
      ],
      years: "[ 8 年 · 产品工程 ]",
      seniorLead: "资深团队",
      seniorTail: " · 单一责任人",
      crew: "一个团队覆盖四条线",
      scroll: "向下阅读",
    },
    marquee: [
      "网站开发",
      "移动开发",
      "人工智能与自动化",
      "技术审计",
      "IT 咨询",
      "全球 · 异步",
      "资深团队",
      "自 2018 起",
    ],
    services: {
      screenLabel: "02 服务",
      section: "02 / 服务",
      eyebrow: "我们做什么",
      title: [
        { text: "四个" },
        { text: "方向", serif: true },
        { text: "，一个团队负责。" },
      ],
      kicker:
        "从零构建产品，或重建正在拖慢业务的部分。四条服务线由同一个资深团队交付。",
    },
    capabilities: [
      {
        index: "01",
        title: "网站开发",
        description:
          "SaaS 平台、内部工具、客户门户和 marketplace。为真实负载和真实审计而构建。",
        meta: "产品设计 · 前端 · 后端 · 基础设施",
        focus: [
          "从零构建或重建",
          "高负载、数据密集型 UI",
          "支付、认证、权限",
          "对接内部系统",
        ],
      },
      {
        index: "02",
        title: "移动开发",
        description:
          "面向现场环境的 iOS 和 Android 应用：离线使用、同步、推送通知、支付和发布流程。",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "消费者应用",
          "现场、物流和运营应用",
          "商店提交与发布流程",
          "设备级性能优化",
        ],
      },
      {
        index: "03",
        title: "人工智能解决方案与自动化",
        description:
          "我们梳理真实业务流程，找到人工智能能产生实际回报的位置，然后构建自动化层。",
        meta: "流程梳理 · 智能代理 · 系统集成 · 风险护栏",
        focus: [
          "业务流程分析",
          "智能代理流程与 RAG 系统",
          "CRM、ERP 和内部 API 集成",
          "包含人工审核的流程",
        ],
      },
      {
        index: "04",
        title: "IT 咨询与优化",
        description:
          "架构评审、技术尽调、SOC 2 导向技术审计、重构规划，以及性能和成本优化。",
        meta: "审计 · 架构 · 安全 · 成本与性能",
        focus: [
          "架构与代码审计",
          "SOC 2 技术审计与重构范围",
          "云成本优化",
          "旧系统现代化与技术债治理",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 流程",
      section: "03 / 流程",
      eyebrow: "我们的工作方式",
      title: [
        { text: "一套" },
        { text: "流程", serif: true, gapAfter: true },
        { text: "，来自 8 年产品交付经验。" },
      ],
      progressHint: "拖动 · 滚动 · 键盘",
      phaseLabel: "阶段",
    },
    processSteps: [
      {
        index: "01",
        title: "业务诊断与问题框定",
        summary:
          "在接触工具前，先梳理业务目标、约束和问题的真实成本。",
        detail:
          "产出：问题框架、成功指标，以及真正值得构建的短清单。",
        tags: ["目标", "约束", "风险"],
      },
      {
        index: "02",
        title: "规划与架构",
        summary:
          "将范围拆成可交付增量，定义技术架构、数据模型、集成和发布计划。",
        detail: "开始前你会看到完整形态 - 没有黑盒，也没有突然重写。",
        tags: ["范围", "架构", "里程碑"],
      },
      {
        index: "03",
        title: "设计与用户体验",
        summary:
          "界面基于真实用户路径，而不是情绪板。设计与工程一起完成。",
        detail:
          "使用 Figma 和设计系统，让 UI 能承受功能增长。",
        tags: ["流程", "系统", "原型"],
      },
      {
        index: "04",
        title: "工程交付",
        summary:
          "以短增量交付可运行软件，从第一天就有 CI、测试、评审和可观测性。",
        detail: "你可以随时在测试环境查看进展 - 没有最后一刻的揭晓。",
        tags: ["增量", "评审", "测试"],
      },
      {
        index: "05",
        title: "安全、加固与发布",
        summary:
          "威胁建模、依赖和密钥审计、负载测试，以及外部合规前的技术加固。",
        detail:
          "带生产运行手册发布：值班步骤、回滚计划和恢复路径。",
        tags: ["审计", "负载", "手册"],
      },
      {
        index: "06",
        title: "支持与演进",
        summary:
          "上线后继续维护系统：监控、事故响应，并基于真实使用迭代。",
        detail:
          "你可以选择固定支持窗口、月度服务，或完整交接给内部团队。",
        tags: ["监控", "迭代", "交接"],
      },
    ],
    ai: {
      screenLabel: "04 人工智能与自动化",
      section: "04 / 人工智能与自动化",
      eyebrow: "深度说明",
      title: [
        { text: "真正带来回报的 " },
        { text: "人工智能自动化", serif: true, gapAfter: true },
        { text: "。" },
      ],
      kicker:
        "大多数人工智能项目失败，是因为自动化了错误的流程。我们先找到具备真实投资回报的流程，再围绕它构建系统。",
      vizTitle: "信号通道 · 跟随滚动",
      vizFlow: "审计 -> 目标 -> 架构 -> 构建",
      lanes: ["审计", "价值", "架构", "构建"],
      socLabel: "SOC 2 技术审计",
      socTitle: "我们负责技术审计和重构层，不负责完整合规项目。",
      socBody:
        "如果系统需要 SOC 2 相关清理，我们会审计代码和基础设施，识别技术阻碍，并重构高风险部分。",
    },
    automationPhases: [
      {
        step: "01",
        title: "流程审计",
        copy:
          "与运营人员一起梳理真实流程：时间流失点、高成本错误、以及跨系统手动复制数据的位置。",
      },
      {
        step: "02",
        title: "价值定位",
        copy:
          "不是每个流程都值得自动化。我们按节省时间、错误率和下游影响排序。",
      },
      {
        step: "03",
        title: "架构",
        copy:
          "智能代理、工具、重试、风险护栏、人工审核和可观测性，让系统可审计。",
      },
      {
        step: "04",
        title: "构建与集成",
        copy:
          "接入现有技术体系 - CRM、ERP、数据仓库、内部 API - 并配套访问控制、日志和回滚。",
      },
    ],
    socReadinessItems: [
      "代码库与基础设施技术审计",
      "针对安全与合规阻碍的重构计划",
      "访问控制、SSO 与最小权限角色",
      "集中化审计日志与监控",
      "备份、灾难恢复与事故响应运行手册",
      "符合变更管理要求的开发流程修正",
    ],
    game: {
      title: "Perfect Build",
      screenLabel: "05 游戏",
      cursorPlay: "玩",
      eyebrow: "小游戏",
      cardMeta: "小游戏 · Perfect Build",
      closeAria: "关闭游戏",
      score: "分数",
      best: "最佳",
      combo: "连击",
      stageAria: "点击放置移动的方块",
      status: {
        ready: "点击开始",
        playing: "点击放置",
        over: "构建失败",
      },
      rebuild: "点击重新构建",
      restart: "重新开始",
      controls: "点击 · 触摸 · 空格",
      cardNum: "05 / 游戏",
      cardHeadline: [
        { text: "想的话，玩一下" },
        { text: "小游戏", serif: true, gapAfter: true },
        { text: "。" },
      ],
      cardCopy: "构建干净。命中完美。失误会让塔变窄。",
      cardCta: "打开 Perfect Build",
    },
    why: {
      screenLabel: "06 为什么选 NMC",
      section: "06 / 为什么选 NMC",
      eyebrow: "那些务实理由",
      title: [
        { text: "真正" },
        { text: "重要", serif: true, gapAfter: true },
        { text: "的务实理由。" },
      ],
      kicker:
        "没有奖项墙，没有表演。只有决定项目能否顺利上线的东西。",
    },
    whyItems: [
      {
        index: "01",
        title: "8 年产品经验",
        copy:
          "足够了解生产环境会坏在哪里，也足够关注细节来把它修好。",
      },
      {
        index: "02",
        title: "纯资深团队",
        copy: "不会把工作转交给初级人员。定义范围的人也会亲自写代码。",
      },
      {
        index: "03",
        title: "一个负责的负责人",
        copy: "你沟通的是负责交付的人，而不是轮换的客户经理。",
      },
      {
        index: "04",
        title: "安全与稳定优先",
        copy:
          "威胁建模、依赖治理，以及面向合规敏感系统的技术审计，都在构建期间完成。",
      },
      {
        index: "05",
        title: "成本与性能纪律",
        copy: "我们分析、度量并削减浪费。优化是构建的一部分。",
      },
      {
        index: "06",
        title: "全球协作，异步友好",
        copy: "跨时区工作，提供书面更新、清晰交接和持续进展。",
      },
    ],
    faq: {
      screenLabel: "07 常见问题",
      section: "07 / 常见问题",
      eyebrow: "问答",
      title: [
        { text: "在你提问" },
        { text: "之前", serif: true, gapAfter: true },
        { text: "的答案。" },
      ],
    },
    faqItems: [
      {
        question: "你们做现有产品，还是只从零开始？",
        answer:
          "两者都做。大约一半项目是对已上线系统进行重构或优化。",
      },
      {
        question: "典型合作是什么样？",
        answer:
          "先做固定范围的业务诊断（1-3 周），然后迭代交付。工程交付第一周就有可用测试环境。",
      },
      {
        question: "如何定价？",
        answer:
          "业务诊断后按固定阶段报价。长期支持可用月度服务。我们不按小时卖产出 - 我们对结果负责。",
      },
      {
        question: "能帮我们做 SOC 2 吗？",
        answer:
          "我们只处理技术层：代码库审计、基础设施评审，以及在正式合规前清理明显技术阻碍。",
      },
      {
        question: "你们实际使用什么人工智能技术？",
        answer:
          "不绑定单一模型。按任务选择：前沿模型、受控开放权重模型，以及用于检索的向量存储。",
      },
      {
        question: "签 NDA 并按我们的合同工作吗？",
        answer: "可以。业务诊断前签 NDA，然后使用你们的 MSA 或我们的 MSA，哪个法务流程更快就用哪个。",
      },
      {
        question: "上线后会怎样？",
        answer:
          "三种选择：固定支持窗口、月度服务，或带完整文档的清晰交接。",
      },
      {
        question: "团队在哪里？",
        answer:
          "我们全球协作、异步优先。地点只是法律信息；交付不依赖时区。",
      },
    ],
    contact: {
      screenLabel: "08 联系",
      section: "08 / 联系",
      eyebrow: "开始",
      headingAria: "告诉我们你想交付什么。",
      heading: [
        [{ text: "告诉" }, { text: "我们" }],
        [{ text: "你想", serif: true }, { text: "交付什么。" }],
      ],
      kicker:
        "一条简短消息就够：当前问题、粗略时间线、已经尝试过什么。我们会在一个工作日内回复。",
      note: "全球协作 · 通常一个工作日内回复",
    },
    footer: {
      studio: "© 2026 NMC · 软件、网站、移动应用与人工智能开发工作室",
      worldwide: "全球协作",
      legal:
        "Aleksandr Nemkov, IE · 注册地址：N 31g，0 层，办公空间 N3，Meskheti str., Borjomi 1200, Georgia",
      backdropSerif: "开发",
    },
    form: {
      submitError: "出了点问题。请直接发邮件到 hello@nmc.wtf。",
      successMeta: "请求已发送",
      successTitle: "消息已收到。",
      successBody:
        "我们会在一个工作日内回复 {email}。如果紧急，请直接写到 hello@nmc.wtf。",
      anotherBrief: "再提交一条需求",
      topline: "开始沟通",
      intro:
        "一条简短说明就够。告诉我们当前问题、时间线和阻碍。",
      labels: {
        name: "姓名",
        email: "邮箱",
        company: "公司",
        optional: "可选",
        inquiryType: "咨询类型",
        message: "消息",
        hp: "请留空此字段",
      },
      placeholders: {
        name: "你的姓名",
        email: "you@company.com",
        company: "产品团队、运营方或工作室",
        message: "你想交付什么、希望何时完成、当前卡在哪里？",
      },
      hint: "简短、清晰的上下文就够。其余范围我们可以一起界定。",
      consent: "我同意因本请求被联系。",
      send: "发送需求",
      sending: "发送中...",
      caption: "通常一个工作日内回复。",
      cursorSend: "发送",
      inquiryOptions: {
        new_project: "从零开始的新项目",
        rebuild: "现有系统重构 / 优化",
        ai_automation: "人工智能自动化",
        soc2_readiness: "SOC 2 技术审计 / 重构",
        consulting: "咨询 / 架构评审",
        general: "一般咨询",
      },
      errors: {
        name: "请输入 2 到 80 个字符的姓名。",
        email: "请输入有效的邮箱地址。",
        company: "公司名称不能超过 120 个字符。",
        inquiryType: "请选择有效的咨询类型。",
        message: "消息长度必须在 10 到 2000 个字符之间。",
        consent: "发送前需要同意。",
      },
    },
  },
  ko: {
    header: {
      brand: "NMC / 소프트웨어 개발 스튜디오",
      primaryNavAria: "기본 내비게이션",
      nav: [
        { label: "서비스", id: "services" },
        { label: "프로세스", id: "workflow" },
        { label: "인공지능 자동화", id: "ai" },
        { label: "왜 NMC인가", id: "why" },
        { label: "자주 묻는 질문", id: "faq" },
        { label: "문의", id: "contact" },
      ],
      cta: "프로젝트 시작",
      ctaAria: "프로젝트 시작",
      cursorWrite: "문의",
    },
    tweak: {
      label: "조정",
      siteTint: "사이트 색상",
      switchToLightTheme: "밝은 테마로 전환",
      switchToDarkTheme: "어두운 테마로 전환",
      languageToggle: "언어",
      languageSelector: "사이트 언어",
      previousLanguages: "이전 언어",
      nextLanguages: "다음 언어",
    },
    copyEmail: {
      copy: "이메일 복사",
      copied: "복사됨",
      copyAria: "{email}을 클립보드에 복사",
      copiedAria: "이메일 복사됨",
    },
    hero: {
      screenLabel: "01 히어로",
      status: "소프트웨어 개발 스튜디오 · 웹 · 모바일 · 인공지능 · 자동화",
      async: "// 전 세계, 비동기",
      heading: [
        { text: "비즈니스에" },
        { text: "필요한" },
        { text: "소프트웨어를", serif: true, gapAfter: true },
        { text: "만듭니다.", serif: true },
      ],
      lead: [
        { text: "우리는 " },
        { text: "웹 플랫폼", serif: true },
        { text: ", " },
        { text: "모바일 앱", serif: true },
        { text: ", " },
        { text: "인공지능 자동화", serif: true },
        { text: "를 설계, 구축, 강화합니다 - 처음부터 또는 이미 운영 중인 시스템 위에서." },
      ],
      years: "[ 8년 · 제품 엔지니어링 ]",
      seniorLead: "시니어 팀",
      seniorTail: " · 하나의 책임 지점",
      crew: "한 팀이 네 가지 라인을 담당",
      scroll: "스크롤해서 읽기",
    },
    marquee: [
      "웹 개발",
      "모바일 개발",
      "인공지능 자동화",
      "기술 감사",
      "IT 컨설팅",
      "전 세계 · 비동기",
      "시니어 전담 팀",
      "2018년부터",
    ],
    services: {
      screenLabel: "02 서비스",
      section: "02 / 서비스",
      eyebrow: "우리가 하는 일",
      title: [
        { text: "네 가지 " },
        { text: "방향", serif: true },
        { text: ", 하나의 팀." },
      ],
      kicker:
        "제품을 처음부터 만들거나 속도를 늦추는 부분을 재구축합니다. 네 영역 모두 하나의 시니어 팀이 책임집니다.",
    },
    capabilities: [
      {
        index: "01",
        title: "웹 개발",
        description:
          "SaaS 플랫폼, 내부 도구, 고객 포털, 마켓플레이스. 실제 부하와 실제 감사를 견디도록 구축합니다.",
        meta: "제품 설계 · 화면 · 서버 · 인프라",
        focus: [
          "신규 구축 또는 재구축",
          "고부하 및 데이터 중심 UI",
          "결제, 인증, 권한",
          "내부 시스템 통합",
        ],
      },
      {
        index: "02",
        title: "모바일 개발",
        description:
          "현장에서 버티는 iOS 및 Android 앱: 오프라인 사용, 동기화, 푸시 알림, 결제, 릴리스 파이프라인.",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "소비자 앱",
          "현장, 물류, 운영 앱",
          "스토어 제출 및 릴리스 흐름",
          "디바이스별 성능 개선",
        ],
      },
      {
        index: "03",
        title: "인공지능 솔루션과 자동화",
        description:
          "실제 비즈니스 프로세스를 매핑하고 인공지능이 가치를 돌려주는 지점을 찾아 자동화 레이어를 설계합니다.",
        meta: "프로세스 매핑 · 에이전트 · 통합 · 안전장치",
        focus: [
          "비즈니스 프로세스 분석",
          "에이전트형 업무 흐름 및 RAG 시스템",
          "CRM, ERP, 내부 API 통합",
          "사람 검토가 포함된 흐름",
        ],
      },
      {
        index: "04",
        title: "IT 컨설팅 & 최적화",
        description:
          "아키텍처 리뷰, 기술 실사, SOC 2 중심 기술 감사, 리팩터링 계획, 성능 및 비용 최적화.",
        meta: "감사 · 아키텍처 · 보안 · 비용과 성능",
        focus: [
          "아키텍처 및 코드 감사",
          "SOC 2 기술 감사 및 리팩터링 범위",
          "클라우드 비용 최적화",
          "레거시 현대화 및 기술 부채 감소",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 프로세스",
      section: "03 / 프로세스",
      eyebrow: "작업 방식",
      title: [
        { text: "8년의 제품 출시에서 다듬은 " },
        { text: "프로세스", serif: true, gapAfter: true },
        { text: "." },
      ],
      progressHint: "드래그 · 스크롤 · 키보드",
      phaseLabel: "단계",
    },
    processSteps: [
      {
        index: "01",
        title: "초기 진단과 비즈니스 정리",
        summary:
          "도구를 선택하기 전에 목표, 제약, 문제의 실제 비용을 먼저 매핑합니다.",
        detail:
          "산출물: 문제 프레임, 성공 지표, 실제로 구축할 가치가 있는 짧은 목록.",
        tags: ["목표", "제약", "리스크"],
      },
      {
        index: "02",
        title: "계획 & 아키텍처",
        summary:
          "범위를 작동 가능한 증분으로 나누고 기술 아키텍처, 데이터 모델, 통합, 릴리스 계획을 정의합니다.",
        detail: "시작 전에 전체 형태를 확인합니다 - 블랙박스도, 갑작스러운 재작성도 없습니다.",
        tags: ["범위", "아키텍처", "마일스톤"],
      },
      {
        index: "03",
        title: "디자인 & UX",
        summary:
          "무드보드가 아니라 실제 사용자 경로를 기준으로 인터페이스를 설계합니다. 엔지니어링과 함께 만듭니다.",
        detail:
          "Figma와 디자인 시스템으로 작업해 기능이 늘어나도 UI가 버티게 합니다.",
        tags: ["흐름", "시스템", "프로토타입"],
      },
      {
        index: "04",
        title: "개발",
        summary:
          "짧은 증분으로 작동하는 소프트웨어를 제공하고, 첫날부터 CI, 테스트, 리뷰, 관측성을 둡니다.",
        detail: "언제든 검증 환경에서 진행 상황을 볼 수 있습니다 - 마지막 공개식은 없습니다.",
        tags: ["증분", "리뷰", "검증"],
      },
      {
        index: "05",
        title: "보안, 강화, 출시",
        summary:
          "위협 모델링, 의존성과 비밀값 감사, 부하 테스트, 외부 컴플라이언스 전 기술 강화.",
        detail:
          "프로덕션 운영 문서와 함께 출시합니다: 당직 절차, 롤백 계획, 복구 경로.",
        tags: ["감사", "부하", "운영 문서"],
      },
      {
        index: "06",
        title: "지원과 발전",
        summary:
          "출시 후에도 모니터링, 사고 대응, 실제 사용 데이터 기반 반복을 이어갑니다.",
        detail:
          "고정 지원 창구, 월간 유지 계약, 또는 내부 팀으로의 깔끔한 인수인계 중 선택합니다.",
        tags: ["모니터링", "반복", "인수인계"],
      },
    ],
    ai: {
      screenLabel: "04 인공지능 자동화",
      section: "04 / 인공지능 자동화",
      eyebrow: "심층 설명",
      title: [
        { text: "돈을 되돌려주는 " },
        { text: "인공지능 자동화", serif: true, gapAfter: true },
        { text: "." },
      ],
      kicker:
        "대부분의 인공지능 프로젝트는 잘못된 것을 자동화해서 실패합니다. 우리는 실제 투자 대비 효과가 있는 프로세스를 먼저 찾고 그 주위에 시스템을 만듭니다.",
      vizTitle: "신호 흐름 · 스크롤 연동",
      vizFlow: "감사 -> 목표 -> 아키텍처 -> 구축",
      lanes: ["감사", "가치", "아키텍처", "구축"],
      socLabel: "SOC 2 기술 감사",
      socTitle: "우리는 컴플라이언스 프로그램이 아니라 기술 감사와 리팩터링 레이어를 맡습니다.",
      socBody:
        "SOC 2 관련 정리가 필요한 시스템은 코드와 인프라를 감사하고 기술적 장애물을 찾아 위험한 부분을 리팩터링합니다.",
    },
    automationPhases: [
      {
        step: "01",
        title: "프로세스 감사",
        copy:
          "운영자와 실제 업무 흐름을 매핑합니다: 시간이 새는 곳, 오류 비용이 큰 곳, 데이터를 수동 복사하는 곳.",
      },
      {
        step: "02",
        title: "가치 타깃팅",
        copy:
          "모든 프로세스가 자동화 가치가 있는 것은 아닙니다. 절약 시간, 오류율, 하위 공정 영향으로 우선순위를 정합니다.",
      },
      {
        step: "03",
        title: "아키텍처",
        copy:
          "에이전트, 도구, 재시도, 안전장치, 사람 검토, 관측성으로 감사 가능한 시스템을 설계합니다.",
      },
      {
        step: "04",
        title: "구축과 통합",
        copy:
          "CRM, ERP, 데이터 웨어하우스, 내부 API 등 기존 기술 환경에 접근 제어, 로그, 롤백과 함께 연결합니다.",
      },
    ],
    socReadinessItems: [
      "코드베이스 및 인프라 기술 감사",
      "보안 및 컴플라이언스 장애물을 위한 리팩터링 계획",
      "접근 제어, SSO, 최소 권한 역할",
      "중앙화된 감사 로그 및 모니터링",
      "백업, 재해 복구, 사고 대응 운영 문서",
      "변경 관리 기준에 맞춘 개발 흐름 수정",
    ],
    game: {
      title: "Perfect Build",
      screenLabel: "05 플레이",
      cursorPlay: "플레이",
      eyebrow: "미니 게임",
      cardMeta: "미니 게임 · Perfect Build",
      closeAria: "게임 닫기",
      score: "점수",
      best: "최고",
      combo: "콤보",
      stageAria: "움직이는 블록을 놓으려면 탭하세요",
      status: {
        ready: "탭해서 시작",
        playing: "탭해서 놓기",
        over: "구축 실패",
      },
      rebuild: "탭해서 다시 쌓기",
      restart: "재시작",
      controls: "클릭 · 탭 · 스페이스",
      cardNum: "05 / 플레이",
      cardHeadline: [
        { text: "원한다면 " },
        { text: "게임", serif: true, gapAfter: true },
        { text: "을 해보세요." },
      ],
      cardCopy: "깨끗하게 쌓고, 완벽히 맞추세요. 실패하면 타워가 얇아집니다.",
      cardCta: "Perfect Build 열기",
    },
    why: {
      screenLabel: "06 왜 NMC인가",
      section: "06 / 왜 NMC인가",
      eyebrow: "지루하지만 중요한 이유",
      title: [
        { text: "실제로 " },
        { text: "중요한", serif: true, gapAfter: true },
        { text: " 지루한 이유." },
      ],
      kicker:
        "수상 목록이나 쇼가 아닙니다. 프로젝트가 제대로 출시되는지를 결정하는 것들입니다.",
    },
    whyItems: [
      {
        index: "01",
        title: "8년의 제품 경험",
        copy:
          "프로덕션에서 무엇이 깨지는지 알 만큼 충분히 오래 했고, 고칠 만큼 세부사항에 가깝습니다.",
      },
      {
        index: "02",
        title: "시니어 전담 팀",
        copy: "주니어에게 넘기지 않습니다. 범위를 정하는 사람이 코드를 씁니다.",
      },
      {
        index: "03",
        title: "책임지는 리드 한 명",
        copy: "교체되는 계정 담당자가 아니라 납품을 책임지는 사람과 이야기합니다.",
      },
      {
        index: "04",
        title: "보안과 안정성 우선",
        copy:
          "위협 모델링, 의존성 관리, 컴플라이언스에 민감한 시스템을 위한 기술 감사가 구축 중에 이뤄집니다.",
      },
      {
        index: "05",
        title: "비용과 성능 규율",
        copy: "프로파일링하고, 측정하고, 낭비를 줄입니다. 최적화는 구축의 일부입니다.",
      },
      {
        index: "06",
        title: "전 세계 협업과 비동기 진행",
        copy: "시간대를 넘나들며 작성된 업데이트, 명확한 인수인계, 실제 진행을 제공합니다.",
      },
    ],
    faq: {
      screenLabel: "07 자주 묻는 질문",
      section: "07 / 자주 묻는 질문",
      eyebrow: "질문과 답변",
      title: [
        { text: "질문하기 " },
        { text: "전에", serif: true, gapAfter: true },
        { text: " 답합니다." },
      ],
    },
    faqItems: [
      {
        question: "기존 제품도 맡나요, 아니면 처음부터만 하나요?",
        answer:
          "둘 다 합니다. 약 절반은 이미 운영 중인 시스템의 재구축이나 최적화입니다.",
      },
      {
        question: "일반적인 협업은 어떤 모습인가요?",
        answer:
          "고정 범위의 초기 진단(1-3주) 후 반복 납품입니다. 개발 첫 주부터 검증 환경에서 작동합니다.",
      },
      {
        question: "가격은 어떻게 정하나요?",
        answer:
          "초기 진단 후 고정 범위 단계로 정합니다. 장기 지원은 월간 유지 계약입니다. 시간보다 결과를 기준으로 합니다.",
      },
      {
        question: "SOC 2도 도와줄 수 있나요?",
        answer:
          "기술 부분만 합니다: 코드베이스 감사, 인프라 리뷰, 공식 컴플라이언스 전 명확한 장애물 리팩터링.",
      },
      {
        question: "어떤 인공지능 기술을 쓰나요?",
        answer:
          "특정 모델에 묶이지 않습니다. 작업별로 최전선 모델, 관리되는 오픈 웨이트 모델, 검색용 벡터 저장소를 선택합니다.",
      },
      {
        question: "NDA와 우리 계약서로 진행 가능한가요?",
        answer: "네. 초기 진단 전에 NDA, 이후에는 귀사의 MSA 또는 우리의 MSA 중 법무 검토가 빠른 쪽을 씁니다.",
      },
      {
        question: "출시 후에는 어떻게 되나요?",
        answer:
          "고정 지원 창구, 월간 유지 계약, 또는 문서와 함께 내부 팀으로 깔끔하게 인수인계합니다.",
      },
      {
        question: "팀은 어디에 있나요?",
        answer:
          "전 세계에서 비동기 우선으로 운영합니다. 위치는 법적 정보일 뿐 납품은 시간대에 묶이지 않습니다.",
      },
    ],
    contact: {
      screenLabel: "08 문의",
      section: "08 / 문의",
      eyebrow: "시작",
      headingAria: "무엇을 출시하려는지 알려주세요.",
      heading: [
        [{ text: "무엇을" }, { text: "출시할지" }],
        [{ text: "알려", serif: true }, { text: "주세요." }],
      ],
      kicker:
        "짧게만 적어도 됩니다: 현재 문제, 대략적인 일정, 이미 시도한 것. 영업일 기준 하루 안에 답합니다.",
      note: "전 세계 협업 · 보통 영업일 하루 안에 답변",
    },
    footer: {
      studio: "© 2026 NMC · 소프트웨어, 웹, 모바일, 인공지능 개발 스튜디오",
      worldwide: "전 세계 협업",
      legal:
        "Aleksandr Nemkov, IE · 등록 주소: N 31g, 0층, 사무 공간 N3, Meskheti str., Borjomi 1200, Georgia",
      backdropSerif: "스튜디오",
    },
    form: {
      submitError: "문제가 발생했습니다. hello@nmc.wtf로 직접 이메일을 보내주세요.",
      successMeta: "문의가 전송됨",
      successTitle: "메시지를 받았습니다.",
      successBody:
        "{email}로 영업일 하루 안에 답변하겠습니다. 급한 경우 hello@nmc.wtf로 직접 보내주세요.",
      anotherBrief: "다른 문의 시작",
      topline: "대화 시작",
      intro:
        "짧은 메모면 충분합니다. 현재 문제, 일정, 막고 있는 것을 공유해주세요.",
      labels: {
        name: "이름",
        email: "이메일",
        company: "회사",
        optional: "선택",
        inquiryType: "문의 유형",
        message: "메시지",
        hp: "이 필드는 비워두세요",
      },
      placeholders: {
        name: "이름",
        email: "you@company.com",
        company: "제품팀, 운영자 또는 스튜디오",
        message: "무엇을 언제까지 출시하려고 하며, 현재 무엇이 막고 있나요?",
      },
      hint: "짧고 명확한 맥락이면 충분합니다. 나머지 범위는 함께 정합니다.",
      consent: "이 요청과 관련해 연락받는 데 동의합니다.",
      send: "문의 보내기",
      sending: "보내는 중...",
      caption: "보통 영업일 하루 안에 답변합니다.",
      cursorSend: "보내기",
      inquiryOptions: {
        new_project: "처음부터 시작하는 새 프로젝트",
        rebuild: "기존 시스템 재구축 / 최적화",
        ai_automation: "인공지능 자동화",
        soc2_readiness: "SOC 2 기술 감사 / 리팩터링",
        consulting: "컨설팅 / 아키텍처 리뷰",
        general: "일반",
      },
      errors: {
        name: "이름은 2자 이상 80자 이하로 입력해주세요.",
        email: "유효한 이메일 주소를 입력해주세요.",
        company: "회사명은 120자 이하여야 합니다.",
        inquiryType: "유효한 문의 유형을 선택해주세요.",
        message: "메시지는 10자 이상 2000자 이하로 입력해주세요.",
        consent: "전송 전 동의가 필요합니다.",
      },
    },
  },
  ja: {
    header: {
      brand: "NMC / ソフトウェア開発スタジオ",
      primaryNavAria: "メインナビゲーション",
      nav: [
        { label: "サービス", id: "services" },
        { label: "進め方", id: "workflow" },
        { label: "AIと自動化", id: "ai" },
        { label: "NMCを選ぶ理由", id: "why" },
        { label: "よくある質問", id: "faq" },
        { label: "お問い合わせ", id: "contact" },
      ],
      cta: "プロジェクトを始める",
      ctaAria: "プロジェクトを始める",
      cursorWrite: "相談",
    },
    tweak: {
      label: "調整",
      siteTint: "サイトの色",
      switchToLightTheme: "ライトテーマに切り替え",
      switchToDarkTheme: "ダークテーマに切り替え",
      languageToggle: "言語",
      languageSelector: "サイト言語",
      previousLanguages: "前の言語",
      nextLanguages: "次の言語",
    },
    copyEmail: {
      copy: "メールをコピー",
      copied: "コピー済み",
      copyAria: "{email} をクリップボードにコピー",
      copiedAria: "メールをコピーしました",
    },
    hero: {
      screenLabel: "01 ヒーロー",
      status: "ソフトウェア開発スタジオ · Web · モバイル · AI · 自動化",
      async: "// 世界対応・非同期",
      heading: [
        { text: "ビジネスに" },
        { text: "必要な" },
        { text: "ソフトウェアを", serif: true, gapAfter: true },
        { text: "形にする。" },
      ],
      lead: [
        { text: "私たちは" },
        { text: "Webプラットフォーム", serif: true },
        { text: "、" },
        { text: "モバイルアプリ", serif: true },
        { text: "、" },
        { text: "AI自動化", serif: true },
        { text: "を設計・構築・強化します。ゼロからでも、既に本番稼働中のシステムでも対応します。" },
      ],
      years: "[ 8年 · プロダクト開発 ]",
      seniorLead: "シニアチーム",
      seniorTail: " · 責任者は一人",
      crew: "4つの領域を1チームで担当",
      scroll: "スクロールして読む",
    },
    marquee: [
      "Web開発",
      "モバイル開発",
      "AIと自動化",
      "技術監査",
      "ITコンサルティング",
      "世界対応 · 非同期",
      "シニアのみのチーム",
      "2018年から",
    ],
    services: {
      screenLabel: "02 サービス",
      section: "02 / サービス",
      eyebrow: "できること",
      title: [
        { text: "4つの" },
        { text: "方向", serif: true },
        { text: "を、1つのチームで。" },
      ],
      kicker:
        "プロダクトをゼロから立ち上げることも、成長を妨げている部分を再構築することもできます。全領域をシニアチームが担当します。",
    },
    capabilities: [
      {
        index: "01",
        title: "Web開発",
        description:
          "SaaSプラットフォーム、内部ツール、顧客ポータル、マーケットプレイス。実負荷と監査に耐える設計です。",
        meta: "プロダクト設計 · フロントエンド · バックエンド · インフラ",
        focus: [
          "ゼロから構築または再構築",
          "高負荷・データ集約型UI",
          "決済、認証、権限",
          "内部システム連携",
        ],
      },
      {
        index: "02",
        title: "モバイル開発",
        description:
          "現場で使えるiOS/Androidアプリ: オフライン利用、同期、プッシュ通知、決済、リリース工程。",
        meta: "React Native · Swift · Kotlin · CI/CD",
        focus: [
          "コンシューマーアプリ",
          "現場・物流・業務アプリ",
          "ストア申請とリリースフロー",
          "デバイス別パフォーマンス改善",
        ],
      },
      {
        index: "03",
        title: "AIソリューションと自動化",
        description:
          "実際の業務プロセスをマッピングし、AIが本当に価値を返す場所を見つけ、自動化レイヤーを設計します。",
        meta: "プロセス整理 · エージェント · 連携 · 安全策",
        focus: [
          "業務プロセス分析",
          "エージェント型ワークフローと RAG システム",
          "CRM、ERP、内部API連携",
          "人による確認を含む運用",
        ],
      },
      {
        index: "04",
        title: "ITコンサルティング & 最適化",
        description:
          "アーキテクチャレビュー、技術デューデリジェンス、SOC 2向け技術監査、リファクタリング計画、性能・コスト最適化。",
        meta: "監査 · アーキテクチャ · セキュリティ · コストと性能",
        focus: [
          "アーキテクチャとコード監査",
          "SOC 2技術監査とリファクタリング範囲",
          "クラウドコスト最適化",
          "レガシー刷新と技術的負債の削減",
        ],
      },
    ],
    workflow: {
      screenLabel: "03 進め方",
      section: "03 / 進め方",
      eyebrow: "進め方",
      title: [
        { text: "8年間プロダクトを世に出してきた" },
        { text: "プロセス", serif: true, gapAfter: true },
        { text: "。" },
      ],
      progressHint: "ドラッグ · スクロール · キーボード",
      phaseLabel: "フェーズ",
    },
    processSteps: [
      {
        index: "01",
        title: "初期整理とビジネス定義",
        summary:
          "ツールに触れる前に、ビジネス目標、制約、問題の本当のコストを整理します。",
        detail:
          "成果物: 問題定義、成功指標、本当に作る価値があるものの短いリスト。",
        tags: ["目標", "制約", "リスク"],
      },
      {
        index: "02",
        title: "計画 & アーキテクチャ",
        summary:
          "範囲を動く単位に分割し、技術アーキテクチャ、データモデル、連携、リリース計画を作ります。",
        detail: "開始前に全体像を確認できます - ブラックボックスも突然の書き直しもありません。",
        tags: ["範囲", "アーキテクチャ", "マイルストーン"],
      },
      {
        index: "03",
        title: "設計とUX",
        summary:
          "ムードボードではなく、実際のユーザー導線に基づいてUIを設計します。エンジニアと一緒に作ります。",
        detail:
          "Figmaとデザインシステムで進め、機能が増えてもUIが崩れないようにします。",
        tags: ["導線", "システム", "プロトタイプ"],
      },
      {
        index: "04",
        title: "開発",
        summary:
          "短い単位で動くソフトウェアを出し、初日からCI、テスト、レビュー、可観測性を置きます。",
        detail: "進捗はいつでも検証環境で確認できます - 最後に一度だけ見せる進め方ではありません。",
        tags: ["増分", "レビュー", "検証"],
      },
      {
        index: "05",
        title: "セキュリティ、強化、リリース",
        summary:
          "脅威モデリング、依存関係とシークレットの監査、負荷テスト、本番前の技術強化を行います。",
        detail:
          "本番運用手順書付きでリリースします: オンコール手順、ロールバック計画、復旧経路。",
        tags: ["監査", "負荷", "手順書"],
      },
      {
        index: "06",
        title: "支援と改善",
        summary:
          "ローンチ後も監視、インシデント対応、実データに基づく改善を続けます。",
        detail:
          "固定の支援枠、月額保守、またはドキュメント付きの明確な引き継ぎを選べます。",
        tags: ["監視", "改善", "引き継ぎ"],
      },
    ],
    ai: {
      screenLabel: "04 AIと自動化",
      section: "04 / AIと自動化",
      eyebrow: "詳しく見る",
      title: [
        { text: "本当に利益を返す" },
        { text: "AI自動化", serif: true, gapAfter: true },
        { text: "。" },
      ],
      kicker:
        "多くのAIプロジェクトは、間違ったものを自動化するため失敗します。私たちはROIのあるプロセスを先に見つけ、そこからシステムを設計します。",
      vizTitle: "シグナルの流れ · スクロール連動",
      vizFlow: "監査 -> 目標 -> アーキテクチャ -> 構築",
      lanes: ["監査", "価値", "アーキテクチャ", "構築"],
      socLabel: "SOC 2技術監査",
      socTitle: "対応するのは技術監査とリファクタリングであり、コンプライアンス全体の運用ではありません。",
      socBody:
        "SOC 2関連の整理が必要な場合、コードとインフラを監査し、技術的な障害を特定し、リスクの高い部分をリファクタリングします。",
    },
    automationPhases: [
      {
        step: "01",
        title: "プロセス監査",
        copy:
          "オペレーターと実際の業務フローを確認し、時間の漏れ、コストの高いエラー、手作業のデータコピーを見つけます。",
      },
      {
        step: "02",
        title: "価値ターゲティング",
        copy:
          "すべてを自動化する価値はありません。節約時間、エラー率、下流への影響で優先度を決めます。",
      },
      {
        step: "03",
        title: "アーキテクチャ",
        copy:
          "エージェント、ツール、再試行、安全策、人による確認、可観測性で監査可能なシステムにします。",
      },
      {
        step: "04",
        title: "構築と連携",
        copy:
          "CRM、ERP、データウェアハウス、内部APIなど既存の技術環境に、アクセス制御、ログ、ロールバックとともに接続します。",
      },
    ],
    socReadinessItems: [
      "コードベースとインフラの技術監査",
      "セキュリティとコンプライアンス上の障害に向けたリファクタリング計画",
      "アクセス制御、SSO、最小権限ロール",
      "集中型の監査ログと監視",
      "バックアップ、災害復旧、インシデント対応手順書",
      "変更管理に沿った開発フロー修正",
    ],
    game: {
      title: "Perfect Build",
      screenLabel: "05 ゲーム",
      cursorPlay: "遊ぶ",
      eyebrow: "ミニゲーム",
      cardMeta: "ミニゲーム · Perfect Build",
      closeAria: "ゲームを閉じる",
      score: "スコア",
      best: "ベスト",
      combo: "コンボ",
      stageAria: "動くブロックを置くにはタップ",
      status: {
        ready: "タップで開始",
        playing: "タップで配置",
        over: "構築失敗",
      },
      rebuild: "タップで再構築",
      restart: "リスタート",
      controls: "クリック · タップ · スペース",
      cardNum: "05 / ゲーム",
      cardHeadline: [
        { text: "よければ" },
        { text: "ゲーム", serif: true, gapAfter: true },
        { text: "で遊んでください。" },
      ],
      cardCopy: "きれいに積む。完璧に当てる。外すとタワーが細くなります。",
      cardCta: "Perfect Buildを開く",
    },
    why: {
      screenLabel: "06 NMCを選ぶ理由",
      section: "06 / NMCを選ぶ理由",
      eyebrow: "地味だが重要な理由",
      title: [
        { text: "本当に" },
        { text: "重要", serif: true, gapAfter: true },
        { text: "な地味な理由。" },
      ],
      kicker:
        "賞の壁も演出もありません。プロジェクトがうまく出荷されるかを決める要素だけです。",
    },
    whyItems: [
      {
        index: "01",
        title: "8年のプロダクト経験",
        copy:
          "本番で何が壊れるかを知るのに十分な時間と、それを直すための細部への距離があります。",
      },
      {
        index: "02",
        title: "シニアのみのチーム",
        copy: "ジュニアへ丸投げしません。範囲を決める人がコードを書きます。",
      },
      {
        index: "03",
        title: "責任を持つリードが一人",
        copy: "話す相手は納品を担う人であり、入れ替わる営業担当ではありません。",
      },
      {
        index: "04",
        title: "セキュリティと安定性を優先",
        copy:
          "脅威モデリング、依存関係の整備、コンプライアンスに敏感なシステムの技術監査を構築中に行います。",
      },
      {
        index: "05",
        title: "コストと性能の規律",
        copy: "分析し、測定し、無駄を削ります。最適化は構築の一部です。",
      },
      {
        index: "06",
        title: "世界対応と非同期進行",
        copy: "タイムゾーンをまたぎ、書面の更新、明確な引き継ぎ、実際の進捗を提供します。",
      },
    ],
    faq: {
      screenLabel: "07 よくある質問",
      section: "07 / よくある質問",
      eyebrow: "質問と回答",
      title: [
        { text: "質問の" },
        { text: "前", serif: true, gapAfter: true },
        { text: "に答えます。" },
      ],
    },
    faqItems: [
      {
        question: "既存プロダクトにも対応しますか、それともゼロからだけですか？",
        answer:
          "両方です。約半分の案件は、すでに本番稼働中のシステムの再構築または最適化です。",
      },
      {
        question: "典型的な進め方は？",
        answer:
          "固定範囲の初期整理（1-3週間）の後、反復的に納品します。開発の1週目から検証環境で動きます。",
      },
      {
        question: "料金はどう決まりますか？",
        answer:
          "初期整理後に固定範囲のフェーズで決めます。長期支援は月額保守です。時間ではなく成果で考えます。",
      },
      {
        question: "SOC 2の支援はできますか？",
        answer:
          "技術部分のみです。コード監査、インフラレビュー、正式なコンプライアンス前の明確な障害のリファクタリングを行います。",
      },
      {
        question: "どのAI技術を使いますか？",
        answer:
          "特定のモデルに固定しません。タスクごとに先端モデル、管理されたオープンウェイト、検索用のベクトルストアを選びます。",
      },
      {
        question: "NDAや当社契約で進められますか？",
        answer: "はい。初期整理前にNDA、その後は御社MSAまたは当社MSAのうち法務確認が早い方で進めます。",
      },
      {
        question: "ローンチ後はどうなりますか？",
        answer:
          "固定の支援枠、月額保守、またはドキュメント付きの明確な引き継ぎから選べます。",
      },
      {
        question: "チームはどこにいますか？",
        answer:
          "世界対応かつ非同期優先で運営しています。所在地は法務上の情報で、納品はタイムゾーンに依存しません。",
      },
    ],
    contact: {
      screenLabel: "08 お問い合わせ",
      section: "08 / お問い合わせ",
      eyebrow: "開始",
      headingAria: "何を出荷しようとしているか教えてください。",
      heading: [
        [{ text: "何を" }, { text: "出荷" }],
        [{ text: "したいか", serif: true }, { text: "教えてください。" }],
      ],
      kicker:
        "短いメモで十分です。現在の問題、ざっくりした期限、すでに試したことを書いてください。1営業日以内に返信します。",
      note: "世界対応 · 通常1営業日以内に返信",
    },
    footer: {
      studio: "© 2026 NMC · ソフトウェア、Web、モバイル、AIの開発スタジオ",
      worldwide: "世界対応",
      legal:
        "Aleksandr Nemkov, IE · 登記住所: N 31g、0階、オフィスN3、Meskheti str., Borjomi 1200, Georgia",
      backdropSerif: "スタジオ",
    },
    form: {
      submitError: "問題が発生しました。hello@nmc.wtf へ直接メールしてください。",
      successMeta: "送信しました",
      successTitle: "メッセージを受け取りました。",
      successBody:
        "{email} に1営業日以内に返信します。お急ぎの場合は hello@nmc.wtf へ直接ご連絡ください。",
      anotherBrief: "別の相談を始める",
      topline: "相談を始める",
      intro:
        "短いメモで十分です。現在の問題、期限、障害になっていることを共有してください。",
      labels: {
        name: "名前",
        email: "メール",
        company: "会社",
        optional: "任意",
        inquiryType: "問い合わせ種別",
        message: "メッセージ",
        hp: "このフィールドは空のままにしてください",
      },
      placeholders: {
        name: "お名前",
        email: "you@company.com",
        company: "プロダクトチーム、運営会社、スタジオ",
        message: "何を、いつまでに出荷したいですか？何が障害ですか？",
      },
      hint: "短く明確な文脈で十分です。残りの範囲は一緒に決めます。",
      consent: "この依頼について連絡を受けることに同意します。",
      send: "相談を送信",
      sending: "送信中...",
      caption: "通常1営業日以内に返信します。",
      cursorSend: "送信",
      inquiryOptions: {
        new_project: "ゼロからの新規プロジェクト",
        rebuild: "既存システムの再構築 / 最適化",
        ai_automation: "AI自動化",
        soc2_readiness: "SOC 2技術監査 / リファクタリング",
        consulting: "コンサルティング / アーキテクチャレビュー",
        general: "一般",
      },
      errors: {
        name: "名前は2文字以上80文字以下で入力してください。",
        email: "有効なメールアドレスを入力してください。",
        company: "会社名は120文字以内で入力してください。",
        inquiryType: "有効な問い合わせ種別を選択してください。",
        message: "メッセージは10文字以上2000文字以下で入力してください。",
        consent: "送信前に同意が必要です。",
      },
    },
  },
};

const allDictionaries: Record<LocaleCode, SiteCopy> = {
  ...dictionaries,
  ...extraDictionaries,
};

const localeCodes = new Set<LocaleCode>(LOCALES.map((locale) => locale.code));

function normalizeLocale(value: string | null | undefined): LocaleCode | null {
  if (!value) {
    return null;
  }

  const code = value.toLowerCase().slice(0, 2) as LocaleCode;

  return localeCodes.has(code) ? code : null;
}

function getInitialLocale(): LocaleCode {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  const saved = normalizeLocale(window.localStorage.getItem(STORAGE_KEY));

  if (saved) {
    return saved;
  }

  return normalizeLocale(window.navigator.language) ?? DEFAULT_LOCALE;
}

type LocaleContextValue = {
  locale: LocaleCode;
  localeMeta: (typeof LOCALES)[number];
  copy: SiteCopy;
  setLocale: (locale: LocaleCode) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(DEFAULT_LOCALE);
  const hasResolvedInitialLocale = useRef(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      hasResolvedInitialLocale.current = true;
      setLocaleState(getInitialLocale());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const meta = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dir = meta.dir;

    if (hasResolvedInitialLocale.current || locale !== DEFAULT_LOCALE) {
      window.localStorage.setItem(STORAGE_KEY, locale);
    }
  }, [locale]);

  const setLocale = useCallback((nextLocale: LocaleCode) => {
    hasResolvedInitialLocale.current = true;
    setLocaleState(nextLocale);
  }, []);

  const value = useMemo<LocaleContextValue>(() => {
    const localeMeta = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

    return {
      locale,
      localeMeta,
      copy: allDictionaries[locale],
      setLocale,
    };
  }, [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }

  return context;
}
