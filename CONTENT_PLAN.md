# NMC — Content Plan (v2)

Документ описывает новую структуру, смысловую логику и копирайт лендинга NMC.
Примеры копирайта даны на английском — соответствует текущему языку сайта.
Русские подписи рядом с блоками — это пояснения для команды, не текст на сайт.

---

## 0. Исходные принципы

**Позиционирование**
NMC — независимая software-студия полного цикла: web, mobile, AI-решения и автоматизации, IT-консалтинг. Работаем и с нуля, и с оптимизацией существующих продуктов. 8 лет продуктового опыта. Worldwide.

**Тон голоса**
- Прямой, инженерный, без маркетингового шума.
- Короткие фразы, конкретика, цифры и глаголы действия.
- Никаких клише: «cutting-edge», «world-class», «synergy», «unlock», «empower», «leverage», «game-changing» — запрещены.
- Там, где уместно, говорим от первого лица (we / our), но без пафоса.

**Сторителлинг по странице** (как просил клиент)
1. Hero — «у тебя есть сложная техническая задача — мы её закроем».
2. Что именно мы делаем (4 направления).
3. Как мы это делаем (workflow из 6 шагов).
4. AI-автоматизации и SOC 2 — углублённый разрез с доказательством экспертизы.
5. Почему с нами выгодно (ценностный блок — снимаем сомнения).
6. FAQ — добиваем остаточные возражения.
7. Контакт — форма и прямая почта.

**Что убираем из текущего сайта**
- `selected-work` (WorkGallery) — целиком. У нас нет публичных кейсов.
- Hero footnote со строками `Borjomi, Georgia` и `Working async with Europe and the US`.
- Contact details: `Aleksandr Nemkov, IE`, `Working with teams in Europe and the US` — локацию и график убираем.
- Отдельный блок `automation-section` в текущем виде (смысловой перегруз без нового содержания) — переделываем под AI + SOC 2.
- «Selected work» из мобильной и основной навигации header.
- Любые абстрактные тексты без смысла: «Proof through systems, not adjectives», «Four build lanes. One production standard.», «Signals in. Actions out.» — заменяем на конкретику.

---

## 1. Глобальные изменения (навигация, header, meta)

### 1.1 Навигация (site-header.tsx)
Новый набор пунктов (порядок важен — совпадает с порядком секций):
1. Services → `#services`
2. Workflow → `#workflow`
3. AI & Automation → `#ai`
4. Why NMC → `#why`
5. FAQ → `#faq`
6. Contact → `#contact`

CTA в header: `Start a project` (вместо `Start a build`).

Мобильное меню — те же пункты.

### 1.2 Meta / SEO (layout.tsx)

- `siteName`: `NMC — Software, Mobile & AI Studio`
- `siteDescription`:
  `NMC is an independent software studio. We design, build and optimize web platforms, mobile apps, and AI automations for teams worldwide. 8 years of product engineering experience.`
- `keywords`: добавить `AI automation`, `SOC 2 readiness`, `business process automation`, `mobile development`, `IT consulting`, убрать географические привязки.
- `organizationJsonLd.address` → убрать. Оставить только `email`, `url`, `contactPoint`.
- `organizationJsonLd.knowsAbout` → расширить:
  `["Web applications", "Mobile applications", "AI automation", "AI software", "Business process automation", "SOC 2 readiness", "IT consulting", "Product engineering"]`

### 1.3 Footer
Убрать адрес. Оставить:
- Левый блок: логотип `NMC`, подстрока `Software, mobile and AI engineering studio. Working worldwide.`
- Правый блок: `© 2026 NMC` + `hello@nmc.wtf`

---

## 2. Hero (section `#top`)

**Задача секции:** за 3 секунды дать понять — мы закрываем технические и продуктовые задачи под ключ; пользователь должен захотеть прокрутить дальше.

### 2.1 Копирайт

**Eyebrow:**
`Software studio / web · mobile · AI · automation`

**H1 (display-title):**
`Ship the software your business actually needs.`
(акцентный фрагмент — `software your business actually needs.`)

**Lead (hero-lead):**
`We design, build, and harden web platforms, mobile apps, and AI automations — whether you start from zero or fix what's already in production.`

**Meta-строка (hero-meta):**
`8 years of product engineering · senior team · one point of accountability`

### 2.2 CTA
- Primary: `Start a project` → `#contact`
- Secondary: `See how we work` → `#workflow`

### 2.3 Hero footnote
Полностью убрать (география / график).
Вместо этого — компактная строка ключевых маркеров (опционально, 3 короткие метки через разделитель ·):
`Web · Mobile · AI automation · SOC 2 readiness · IT consulting`

### 2.4 Визуал
Оставить `HeroVisual`. В тексте визуала можно тонко отразить 4 домена (см. блок Services).

---

## 3. Services (section `#services`)

**Задача секции:** показать 4 направления. Каждая карточка = одна понятная фраза + что конкретно внутри.

**Eyebrow:** `What we do`
**H2:** `Four directions, one team behind them.`
**Section copy:**
`Take a product from zero or rebuild the part that's slowing you down. You get one senior crew across all four.`

### 3.1 Карточки (замена массива `capabilities`)

```
[
  {
    index: "01",
    title: "Web development",
    description: "SaaS platforms, internal tools, client portals, marketplaces. Built to carry real load and pass real audits.",
    meta: "Product design · frontend · backend · infra",
    focus: ["From scratch or rebuild", "High-load & data-heavy UIs", "Payments, auth, permissions", "Integrations with internal systems"],
    icon: Code
  },
  {
    index: "02",
    title: "Mobile development",
    description: "iOS and Android apps that hold up in the field — offline, sync, push, payments, release pipelines.",
    meta: "React Native · Swift · Kotlin · CI/CD",
    focus: ["Consumer apps", "Field / logistics / operations apps", "Store submission & release flow", "Device-specific performance work"],
    icon: DeviceMobileCamera
  },
  {
    index: "03",
    title: "AI solutions & automation",
    description: "We map your real business processes, find where AI actually returns value, then design and build the automation layer around it.",
    meta: "Process mapping · agents · integrations · guardrails",
    focus: ["Business process analysis", "Agentic workflows & RAG systems", "Tool-calling integrations (CRM, ERP, internal APIs)", "Human-in-the-loop review states"],
    icon: ShuffleAngular
  },
  {
    index: "04",
    title: "IT consulting & optimization",
    description: "Architecture review, technical due diligence, SOC 2 infrastructure readiness, performance and cost optimization of existing systems.",
    meta: "Audits · architecture · security · cost & performance",
    focus: ["Architecture & code audits", "SOC 2 infrastructure readiness", "Cloud cost optimization", "Legacy modernization & technical debt reduction"],
    icon: Cpu
  }
]
```

### 3.2 Разметка карточки
Расширить текущий `capability-row` подблоком `focus-list` (bullet-точки без иконок, 4 строки, шрифт mono). Каждая точка — конкретный тип задачи, а не маркетинговый слоган.

---

## 4. Workflow (section `#workflow`)

**Задача секции:** показать, что за 8 лет мы собрали повторяемый процесс, где каждая фаза закрывает конкретный риск. Клиент должен увидеть: «они не просто кодят, они ведут проект».

**Eyebrow:** `How we work`
**H2:** `A process built over 8 years of shipping products.`
**Section copy:**
`Every stage has a clear output and a clear owner. No phase exists for theater — each one removes a specific risk before it hits production.`

### 4.1 Шаги (заменить массив `processSteps` — 6 шагов вместо 4)

```
01  Discovery & business framing
    Мы начинаем не с кода, а с бизнеса.
    title: "Discovery & business framing"
    summary: "We map business goals, constraints, and the real cost of the problem before touching any tooling."
    detail: "Outputs: problem frame, success metrics, and a short list of what's actually worth building."
    cadence: "goals · constraints · risks"

02  Planning & architecture
    title: "Planning & architecture"
    summary: "Scope split into working increments, technical architecture, data model, integrations, and release plan."
    detail: "You see the full shape of the build before we start — no black boxes, no surprise rewrites."
    cadence: "scope · architecture · milestones"

03  Design & UX
    title: "Design & UX"
    summary: "Interfaces modeled on the real user path, not on a moodboard. Designed together with the engineers who'll ship it."
    detail: "We work in Figma with a design system so the UI can survive feature growth without falling apart."
    cadence: "flows · system · prototypes"

04  Engineering
    title: "Engineering"
    summary: "Working software in short increments, behind a real CI pipeline with tests, reviews, and observability from day one."
    detail: "You can check progress in staging any time — there's no 'reveal at the end' phase."
    cadence: "increments · reviews · staging"

05  Security, hardening & release
    title: "Security, hardening & release"
    summary: "Threat modeling, dependency and secret audits, load tests, SOC 2 posture preparation when required."
    detail: "We ship with a production runbook — on-call steps, rollback plan, and a documented recovery path."
    cadence: "audit · load · runbook"

06  Support & evolution
    title: "Support & evolution"
    summary: "After launch we stay on the system: monitoring, incident response, iteration on real usage data."
    detail: "You choose the engagement — a fixed support window, a retainer, or a clean handoff to your in-house team."
    cadence: "monitor · iterate · handoff"
```

### 4.2 Доп. плашка под стеком (под `ProcessStack`)
Тонкая строка с тремя маркерами — без раздувания текста:
`Senior engineers only · One accountable lead per project · Clear escalation at every phase`

---

## 5. AI & Automation (section `#ai`)

**Задача секции:** показать, что «AI-автоматизации» у нас — это не «мы подключим ChatGPT», а полноценная инженерная дисциплина: анализ процессов → выбор высокоценных участков → архитектура → внедрение → контроль.

**Eyebrow:** `AI & automation`
**H2:** `AI automation that actually returns money.`
**Section copy:**
`Most 'AI projects' fail because they automate the wrong thing. We start by finding the processes where automation has real ROI, then build the system around them.`

### 5.1 Левая колонка — 4 фазы работы над автоматизацией
Вместо текущего абстрактного списка `automationSignals`:

```
[
  {
    step: "01",
    title: "Process audit",
    copy: "We sit with your operators and map the actual workflow — where time leaks, where errors cost the most, where people are copying data between systems."
  },
  {
    step: "02",
    title: "Value targeting",
    copy: "Not every process is worth automating. We rank candidates by hours saved, error rate, and unlock potential — then cut the list to what's worth shipping first."
  },
  {
    step: "03",
    title: "Architecture",
    copy: "Agents, tools, retries, guardrails, human-in-the-loop review, observability. Designed so the system is auditable, not a black box."
  },
  {
    step: "04",
    title: "Build & integrate",
    copy: "Wired into your existing stack — CRM, ERP, data warehouse, internal APIs — with access control, logging, and a rollback path."
  }
]
```

### 5.2 Правая колонка — визуал
Оставить `AutomationScene`, но содержимое узлов в сцене переозвучить под новые фазы (process audit → targeting → architecture → build). Правки визуала — отдельная задача, не часть этого плана.

### 5.3 Нижняя плашка — SOC 2 readiness
Отдельная карточка под двумя колонками. Новый подблок внутри той же секции.

**Eyebrow:** `SOC 2 readiness`
**Title:** `Infrastructure prepared for audit, not patched the week before.`
**Copy:**
`We set up the controls, logging, access policies, and vendor posture so your SOC 2 Type I or Type II audit doesn't become a fire drill. Works for new builds and for existing systems that need to become compliant.`

**Bullets (mono-список):**
- Access control, SSO, and least-privilege roles
- Centralized audit logging and monitoring
- Vendor risk and subprocessor documentation
- Backup, disaster recovery, and incident response runbooks
- Developer workflow aligned with change-management controls

---

## 6. Why NMC (section `#why`)

**Задача секции:** снять сомнения. Это «ценностный» блок — отвечаем на невысказанные вопросы клиента («почему не фрилансер?», «почему не большое агентство?», «а вы точно справитесь?»).

**Eyebrow:** `Why teams pick NMC`
**H2:** `The boring reasons that actually matter.`
**Section copy:**
`No awards wall, no ping-pong table. Just the things that decide whether a project ships well.`

### 6.1 Сетка 2×3 (6 карточек)

```
01  8 years of product work
    "Long enough to have seen what breaks in production and early enough to still care about the details."

02  Senior-only team
    "No junior handoffs. The people scoping the work are the people writing the code."

03  One accountable lead
    "You talk to the person who owns delivery, not to a rotating account manager."

04  Security and stability first
    "Threat modeling, dependency hygiene, SOC 2 posture — done during the build, not after a breach."

05  Cost and performance discipline
    "We profile, we measure, we cut waste. Optimization is part of the build, not a separate sales line."

06  Worldwide, async-friendly
    "We work across time zones. You get written updates, clear handoffs, and real progress between calls."
```

### 6.2 Дополнительная полоса статистики (опционально)
Три маркера в mono-шрифте:
`8 yrs shipping products · 4 engineering domains · 1 accountable lead per project`

---

## 7. FAQ (section `#faq`)

**Задача секции:** добить остаточные возражения. Accordion-список из 6–8 вопросов. Компактно, без воды.

**Eyebrow:** `FAQ`
**H2:** `Answers before you ask.`

### 7.1 Вопросы

1. **Do you work with existing products or only from scratch?**
   `Both. About half of our engagements are rebuilds or optimization of systems already in production.`

2. **What does a typical engagement look like?**
   `A fixed-scope discovery phase (1–3 weeks), then iterative delivery. You get working software in staging from week one of engineering.`

3. **How do you price work?**
   `Fixed-scope phases after discovery. Retainers for long-running support. We don't bill hourly for output — we bill for outcomes.`

4. **Can you help us become SOC 2 compliant?**
   `We prepare the infrastructure, controls, and documentation posture so an audit becomes a formality. We don't issue the report — the auditor does — but the path is clear.`

5. **Which AI stack do you actually use?**
   `Model-agnostic. We pick per task — frontier models for reasoning, open-weights for controlled on-prem work, vector stores for retrieval. No vendor loyalty, only fit.`

6. **Do you sign NDAs and work under our contracts?**
   `Yes. NDA before discovery, then your MSA or ours, whichever is faster for legal.`

7. **What happens after launch?**
   `Three options: fixed support window, monthly retainer, or clean handoff to your team with full documentation.`

8. **Where is the team based?**
   `We operate worldwide, async-first. Location is a legal formality; delivery is not tied to a time zone.`

---

## 8. Contact (section `#contact`)

**Задача секции:** простая форма + прямая почта. Никаких адресов и расписаний.

**Eyebrow:** `Start the conversation`
**H2:** `Tell us what you're trying to ship.`
**Section copy:**
`A short note is enough — current problem, rough timeline, what you've already tried. We reply within one working day.`

### 8.1 Прямой канал (contact-direct-row)
Оставить `hello@nmc.wtf` + `CopyEmail`.

### 8.2 Убрать contact-details
Удалить текущий блок:
```
<span>Aleksandr Nemkov, IE</span>
<span>Working with teams in Europe and the US</span>
```

Заменить на один тонкий маркер:
`Working worldwide · usually reply within one working day`

### 8.3 Inquiry types в форме (src/lib/contact.ts — INQUIRY_OPTIONS)
Расширить до 5, чтобы матчить новое позиционирование:

```
[
  { value: "new_project",      label: "New project from scratch" },
  { value: "rebuild",          label: "Rebuild / optimization of existing system" },
  { value: "ai_automation",    label: "AI automation" },
  { value: "soc2_readiness",   label: "SOC 2 readiness" },
  { value: "consulting",       label: "Consulting / architecture review" },
  { value: "general",          label: "General" }
]
```

### 8.4 Форма — плейсхолдер message
Заменить текущий на:
`What are you trying to ship, by when, and what's currently in the way?`

### 8.5 Подпись под формой
`Usually answered within one working day.` — оставить.

---

## 9. Маппинг: что удаляем, что добавляем, что редактируем

### 9.1 Удалить

| Сущность | Место | Причина |
| --- | --- | --- |
| `WorkGallery` компонент | `src/components/home/work-gallery.tsx` + импорт в `page.tsx` | Нет публичных кейсов |
| Массив `selectedWork` | `page.tsx` | Связано с WorkGallery |
| Секция `#selected-work` | `page.tsx` | Связано с WorkGallery |
| Пункт навигации `Selected work` | `site-header.tsx` | Секция удалена |
| `hero-footnote` (Borjomi / async) | `page.tsx` | Убираем географию и график |
| `contact-details` (Aleksandr Nemkov, IE / Europe + US) | `page.tsx` | Убираем географию и график |
| `organizationJsonLd.address` | `layout.tsx` | Worldwide positioning |
| Массив `automationSignals` в старом виде | `page.tsx` | Заменяется на 4 фазы AI-процесса |

### 9.2 Добавить

| Сущность | Место |
| --- | --- |
| Секция `#why` (Why NMC) | `page.tsx` — между `#ai` и `#faq` |
| Секция `#faq` (FAQ) | `page.tsx` — между `#why` и `#contact` |
| Под-блок `SOC 2 readiness` | Внутри `#ai` |
| 2 новых шага в `processSteps` (Design & UX, Security & release) | `page.tsx` |
| 2 новых inquiry types | `src/lib/contact.ts` |
| Компонент `FaqAccordion` | Новый файл `src/components/home/faq-accordion.tsx` |
| Компонент `ValueGrid` (2×3 карточки Why NMC) | Новый файл `src/components/home/value-grid.tsx` |
| Компонент `AutomationPhases` | Новый файл `src/components/home/automation-phases.tsx` |

### 9.3 Отредактировать

| Сущность | Что меняется |
| --- | --- |
| `capabilities` массив | 4 новые карточки (см. §3.1) |
| `processSteps` массив | 6 шагов (см. §4.1) |
| Hero H1 / lead / meta | Новый копирайт (см. §2.1) |
| Hero CTA вторая | `See selected work` → `See how we work` |
| Header CTA | `Start a build` → `Start a project` |
| Header nav items | Новый набор (см. §1.1) |
| Meta `siteName` / `siteDescription` / `keywords` | Новые строки (см. §1.2) |
| Footer tagline | Новая строка (см. §1.3) |
| `INQUIRY_OPTIONS` | 6 пунктов (см. §8.3) |
| Contact form message placeholder | Новый текст (см. §8.4) |

---

## 10. Язык, тон, стоп-слова

### 10.1 Разрешённые приёмы
- Конкретные сроки (`within one working day`, `1–3 weeks discovery`).
- Конкретные артефакты (`runbook`, `staging`, `audit log`).
- Прямые отрицания там, где это снимает возражение (`No junior handoffs.`).

### 10.2 Стоп-слова и формулировки (запрещены на сайте)
- `cutting-edge`, `world-class`, `best-in-class`, `next-gen`, `state of the art`
- `unlock`, `empower`, `leverage`, `elevate`, `seamless`, `synergy`, `game-changing`
- `we are passionate about…`, `your trusted partner`, `bespoke solutions`
- `revolutionize`, `transform your business`, `digital transformation`
- Любые вариации «мы — команда профессионалов…».

### 10.3 Правила длины
- H1: ≤ 10 слов.
- Lead: ≤ 25 слов.
- Копия карточки (services / workflow / why): ≤ 30 слов.
- FAQ answer: ≤ 45 слов.
- Никаких абзацев длиннее 3 строк на десктопе.

---

## 11. Порядок имплементации (рекомендация для ralph/executor)

Разбивка на минимальные инкременты, каждый — одна проверяемая единица:

1. **Meta & nav refresh** — `layout.tsx`, `site-header.tsx`, footer.
2. **Hero rewrite** — копирайт + удаление footnote.
3. **Services rewrite** — массив `capabilities`, разметка строки (+focus-list).
4. **Remove Selected work** — удалить импорт, массив, секцию, пункт навигации, файл `work-gallery.tsx`.
5. **Workflow rewrite** — 6 шагов, расширение `processSteps`, плашка снизу.
6. **AI section rewrite** — 4 фазы (`AutomationPhases`), переименование секции `#automation` → `#ai`.
7. **SOC 2 block** — подблок внутри `#ai`.
8. **Why NMC section** — новый компонент `ValueGrid` + секция.
9. **FAQ section** — новый компонент `FaqAccordion` + секция.
10. **Contact cleanup** — удалить details, заменить плейсхолдер, расширить `INQUIRY_OPTIONS`.
11. **JSON-LD & SEO** — финальная сверка `organizationJsonLd`.
12. **Styles pass** — добавить/скорректировать CSS в `globals.css` под новые блоки.

Каждый пункт — отдельный стори в prd.json с явными критериями приёмки (текст присутствует, секция ссылается из навигации, компонент рендерится без ошибок, `npm run build` и `npm run lint` зелёные).

---

## 12. Финальная карта секций (сверху вниз)

```
┌────────────────────────────────────────────┐
│  HERO  — hook + промис решения проблемы    │
├────────────────────────────────────────────┤
│  SERVICES  — 4 направления (web/mobile/    │
│               AI/consulting)                │
├────────────────────────────────────────────┤
│  WORKFLOW  — 6 фаз с выходами и рисками    │
├────────────────────────────────────────────┤
│  AI & AUTOMATION  — 4 фазы процесса        │
│     └── SOC 2 readiness (под-блок)         │
├────────────────────────────────────────────┤
│  WHY NMC  — 6 причин (снимаем сомнения)    │
├────────────────────────────────────────────┤
│  FAQ  — 6–8 вопросов                       │
├────────────────────────────────────────────┤
│  CONTACT  — форма + hello@nmc.wtf          │
├────────────────────────────────────────────┤
│  FOOTER  — бренд + © + email               │
└────────────────────────────────────────────┘
```

---

## 13. Чек-лист соответствия брифу

- [x] Блоки под каждое из 4 направлений (Web / Mobile / AI / IT-consulting) — §3
- [x] Блок workflow с планированием, архитектурой, разработкой, поддержкой — §4 (6 шагов)
- [x] 8 лет продуктового опыта — отражено в Hero meta, Workflow H2, Why §6
- [x] AI-автоматизации = анализ процессов → таргетинг → архитектура → разработка — §5
- [x] Фокус на профит, стабильность, безопасность, экономию, проблем-солвинг — §6 (Why NMC)
- [x] SOC 2 infrastructure readiness — §5.3 и в Services §3 (card 04) и в FAQ §7
- [x] Убрать кейсы / примеры работ — §9.1
- [x] Убрать график и локацию, worldwide — §2.3, §8.2, §1.2, §1.3
- [x] Убрать бессмысленные блоки — заменены на конкретные §3–§7
- [x] Hero цепляет и ведёт дальше — §2
- [x] Сторителлинг по странице (проблема → опции → выгода → форма) — §12
- [x] Без перегрузки текстом, без клише — §10

---

_Документ — источник правды по наполнению. Все правки копирайта и структуры сайта сверяются с ним._
