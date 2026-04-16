# NMC — Landing для Apple Developer Program (Organization)

## 1. Цель проекта

Публичный корпоративный лендинг компании **NMC**, который выполняет две задачи:

1. **Основная (формальная):** служит верифицируемым сайтом компании для регистрации в **Apple Developer Program по типу Organization**. Apple App Review вручную проверяет сайт заявителя: должен быть виден характер деятельности, услуги, контакты, юридическая сущность, имя основателя/подписанта и рабочий канал связи.
2. **Дополнительная (маркетинговая):** представляет NMC как независимую студию разработки (web / mobile / backend / AI) и собирает входящие запросы через форму обратной связи.

Важное ограничение этапа: **делаем только план и дизайн**, реализация сайта — отдельной задачей.

## 2. Требования Apple Developer Program к сайту организации

Сайт должен убедительно отвечать на вопросы ревьюера:

- Существует ли компания в реальности?
- Что именно она делает?
- Кто её подписант (и совпадает ли с именем в заявке + D-U-N-S)?
- Как с ней связаться по рабочему каналу (публичный email на собственном домене)?
- Связан ли сайт с мобильной разработкой (чтобы вступление в Developer Program выглядело логично)?

Отсюда обязательные блоки:

- Явное название организации (NMC) на всех страницах.
- Описание услуг, включающее **Mobile Applications** (критично — Apple хочет видеть, что компания реально делает приложения).
- Публичный корпоративный email на собственном домене (`hello@nmc.wtf`).
- Имя основателя: **Aleksandr Nemkov**. Должно совпадать с подписантом в Apple-заявке.
- Рабочая форма обратной связи (не только mailto).
- Год основания / копирайт, чтобы сайт не выглядел «свежесделанным под заявку».
- Упоминание платформ распространения (app distribution), без прямых громких заявлений про App Store до получения аккаунта.

## 3. Аудитория и сценарии

| Роль | Сценарий | Что должен получить |
|---|---|---|
| Apple App Review | Быстро проверить легитимность | Название, услуги (в т.ч. mobile), founder, домен, контакт, форма |
| Потенциальный клиент | Понять, чем занимается NMC и как написать | Hero → Services → How We Work → Contact |
| Партнёр / подрядчик | Проверить стек и связаться | Technology, Founder, Contact |

Основной CTA — **«Start a project»** (скролл/якорь на форму в блоке Contact).

## 4. Информационная архитектура

Одностраничный лендинг (SPA-scroll), секции соединены якорями из верхней навигации. Никаких глубоких вложенных страниц — Apple ревьюер и клиент должны всё увидеть за один скролл.

### Навигация (sticky top bar)
`NMC` (логотип, якорь #top) · About · Services · Work · Tech · Contact · **[Start a project]** (primary button → #contact)

### Секции (порядок сверху вниз)

1. **Hero** (`#top`)
2. **About**
3. **Services**
4. **How We Work**
5. **Technology**
6. **Platforms**
7. **Founder**
8. **Contact + Form**
9. **Footer**

## 5. Контент по секциям

Финальные тексты (англ., доработано для Apple-ревью — добавлены год основания, явная юр. сущность, уточнение про mobile и app distribution).

### 5.1 Hero (`#top`)
- **Eyebrow:** `NMC — Software Development Studio`
- **H1:** `Web, Mobile & AI Software Development`
- **Subheading:** `We build modern web platforms, mobile applications, and AI-powered software systems for digital products and business workflows.`
- **Primary CTA:** `Start a project` → `#contact`
- **Secondary CTA:** `Our services` → `#services`
- **Meta pill:** `Est. 2023 · Independent Studio`

### 5.2 About (`#about`)
- **Section label:** `About`
- **H2:** `An independent studio building modern digital products.`
- **Body:**
  > NMC is an independent software development studio focused on building modern digital products. We work across web development, mobile applications, backend systems, and AI integrations — from early product shaping to production delivery and long-term support.
- **Key facts (3 tiles):**
  - `Independent studio` · `Founded 2023`
  - `Web · Mobile · Backend · AI`
  - `Remote-first · EU time zone`

### 5.3 Services (`#services`)
- **Section label:** `Services`
- **H2:** `What we build.`
- **4 cards:**
  1. **Web Development** — Custom web applications, SaaS platforms, dashboards, and internal tools.
  2. **Mobile Applications** — Native-quality mobile product interfaces and application experiences for modern platforms, including builds intended for managed app distribution environments.
  3. **Backend Systems** — APIs, integrations, automation flows, and scalable server architecture.
  4. **AI Integrations** — AI-powered features, workflow automation, and intelligent product systems.

> Примечание для ревью: карточка Mobile намеренно намекает на app-distribution, но не заявляет наличия уже опубликованных приложений в App Store.

### 5.4 How We Work (`#work`)
- **Section label:** `Process`
- **H2:** `Practical execution. Clean systems.`
- **Body:**
  > We focus on practical execution, clean system design, and long-term maintainability. Every product decision is guided by performance, usability, and scalable architecture.
- **4 шага (numbered list):**
  1. **Discover** — Product goals, constraints, technical landscape.
  2. **Design** — Architecture, interfaces, data flows, integration points.
  3. **Build** — Iterative delivery with working increments.
  4. **Operate** — Monitoring, support, and evolution after launch.

### 5.5 Technology (`#tech`)
- **Section label:** `Technology`
- **H2:** `Tools we reach for.`
- **Groups:**
  - **Frontend:** TypeScript · React · Next.js
  - **Backend:** Node.js · NestJS · REST / GraphQL
  - **Mobile:** Cross-platform mobile stack for modern app distribution
  - **Infra:** Cloud infrastructure · CI/CD · Observability
  - **AI:** LLM integrations · Workflow automation · Agentic systems

### 5.6 Platforms (`#platforms`)
- **Section label:** `Platforms`
- **H2:** `Where our software runs.`
- **Body:**
  > NMC develops software products and digital experiences for web and mobile platforms, including solutions intended for modern app distribution environments such as managed mobile app stores.

### 5.7 Founder (`#founder`)
- **Section label:** `Founder`
- **Имя:** `Aleksandr Nemkov`
- **Роль:** `Founder & Software Engineer`
- **Bio:**
  > Software engineer focused on web development, mobile products, and AI-powered systems. Leads engineering and product direction at NMC.
- **Ссылки:** GitHub · LinkedIn (плейсхолдеры, заменяются позже)

### 5.8 Contact (`#contact`)
- **Section label:** `Contact`
- **H2:** `Let's talk about your project.`
- **Left column (инфо):**
  - Email: `hello@nmc.wtf` (mailto-ссылка)
  - Response time: `Usually within 1 business day`
  - Inquiry types: `New projects · Partnerships · General`
- **Right column (форма):** см. раздел 6.

### 5.9 Footer
- Слева: `© 2026 NMC · Independent Software Development Studio`
- По центру: nav-якоря (дубль верхнего меню)
- Справа: `hello@nmc.wtf`

## 6. Форма обратной связи → Telegram

### 6.1 Поля формы

| Поле | Тип | Обязательное | Валидация |
|---|---|---|---|
| `name` | text | да | 2–80 символов |
| `email` | email | да | RFC email |
| `company` | text | нет | ≤ 120 символов |
| `inquiryType` | select | да | `New project` / `Partnership` / `General` |
| `message` | textarea | да | 10–2000 символов |
| `consent` | checkbox | да | «I agree to be contacted regarding my request» |
| `hp_field` | hidden text | — | honeypot, должен остаться пустым |

### 6.2 UX-состояния

- **Idle** — пустая форма.
- **Validating** — подсветка ошибок инлайн под полями.
- **Submitting** — кнопка `Sending…`, поля disabled.
- **Success** — зелёный баннер: `Thanks — we've received your message and will reply to {email} soon.`
- **Error** — красный баннер + fallback: `Something went wrong. Please email us directly at hello@nmc.wtf.`

### 6.3 Техническая схема отправки (спецификация для будущей реализации)

Классический serverless-паттерн: фронт шлёт JSON на собственный API endpoint, тот форвардит в Telegram. **Бот-токен никогда не попадает в клиент.**

```
[Browser form]
      │  POST /api/contact  (JSON)
      ▼
[Serverless function]  ──►  honeypot + rate-limit + validate
      │
      │  POST https://api.telegram.org/bot<TOKEN>/sendMessage
      ▼
[Telegram Bot API]  ──►  сообщение в закреплённый chat_id
```

**Endpoint:** `POST /api/contact`

**Request body (JSON):**
```json
{
  "name": "string",
  "email": "string",
  "company": "string|null",
  "inquiryType": "new_project|partnership|general",
  "message": "string",
  "consent": true,
  "hp_field": ""
}
```

**Серверная логика:**
1. Проверить `hp_field === ""` (ботов молча дропаем с 200 OK).
2. Rate-limit по IP: не более 5 запросов за 10 минут (in-memory или KV).
3. Валидировать поля по таблице 6.1.
4. Собрать текст для Telegram (Markdown):
   ```
   📬 New inquiry — NMC
   ───────────────────
   Type: {inquiryType}
   Name: {name}
   Email: {email}
   Company: {company || "—"}

   Message:
   {message}
   ```
5. Отправить через `sendMessage` с `parse_mode: "Markdown"`, `disable_web_page_preview: true`.
6. Ответить клиенту `{ ok: true }` / `{ ok: false, error }`.

**Секреты (переменные окружения):**
- `TELEGRAM_BOT_TOKEN` — токен бота от @BotFather.
- `TELEGRAM_CHAT_ID` — id чата/канала получателя (можно получить через @userinfobot).

**Подготовительные шаги (вне кода):**
1. Создать бота через @BotFather → получить токен.
2. Создать приватный канал или использовать личный chat; добавить бота админом (если канал).
3. Получить `chat_id` (через @userinfobot или `getUpdates`).
4. Прописать оба значения как секреты в хостинге (Vercel / Cloudflare / др.).

### 6.4 Безопасность и антиспам
- Honeypot-поле (`hp_field`) скрыто CSS, не автозаполняется.
- Rate-limit по IP на сервере.
- Минимальная длина сообщения (отсечь `"test"` / `"hi"`).
- Client-side validation дублируется на сервере (никогда не доверяем только браузеру).
- CORS: endpoint отвечает только same-origin.
- В логи сервера не пишем полный `message` — только факт, тип и укороченный email.

## 7. Дизайн-направление

- **Тон:** сдержанный, «engineering studio», без маркетингового блеска.
- **Палитра:** почти-чёрный фон `#0B0B0C`, основной текст `#F2F2F2`, вторичный `#9A9AA2`, акцент `#E8E8EA` (светлые кнопки на тёмном). Один цветовой акцент допустим — холодный графит.
- **Типографика:** geometric sans (Inter / Geist / similar). H1 — крупный, широкий трекинг, жирный вес. Body — 16–17px.
- **Сетка:** 12-колоночная, max content width ~1200px, щедрые вертикальные ритмы (96–120px между секциями).
- **Стиль элементов:** плоские карточки с тонкой рамкой `1px rgba(255,255,255,0.08)`, без теней. Скругления 12px. Кнопки — solid light-on-dark / outline.
- **Иллюстрации:** никакого стокового арта. Допустимы минималистичные моно-иконки для карточек Services.
- **Mobile:** навигация → hamburger, карточки складываются в 1 колонку, hero уменьшается до одной колонки по вертикали.

## 8. План работ в Stitch

1. **Design System:** создать систему `NMC Dark` с палитрой, типографикой, радиусами и состояниями кнопок.
2. **Project:** создать проект `NMC — Apple Dev Landing`.
3. **Screens** (по порядку, десктоп + мобильный вариант для ключевых):
   - `01 — Hero`
   - `02 — About`
   - `03 — Services`
   - `04 — How We Work`
   - `05 — Technology`
   - `06 — Platforms`
   - `07 — Founder`
   - `08 — Contact + Form (idle)`
   - `08b — Contact + Form (success state)`
   - `09 — Footer`
   - `10 — Mobile composite (1-column overview)`
4. **Apply** design system ко всем экранам.

## 9. Что НЕ входит в текущий этап

- Реализация сайта (Next.js / любой другой стек).
- Деплой и домен (`nmc.wtf` уже предполагается существующим).
- Создание Telegram-бота и настройка секретов.
- SEO-копия, OG-картинки, favicon-набор.
- Юридические тексты (Privacy, Terms) — добавляются, когда появится форма персональных данных на проде; на этапе Apple-заявки достаточно checkbox-consent.

## 10. Открытые вопросы к заказчику

1. Год основания NMC — подтвердить (в плане стоит 2023).
2. Публичные ссылки founder (GitHub / LinkedIn) — дать финальные URL.
3. Юридическая форма и страна регистрации компании (нужно для Apple-заявки, на сайте можно не светить, но в D-U-N-S должно совпадать).
4. Получатель Telegram-сообщений — личный чат Aleksandr или общий канал команды?
5. Нужен ли языковой переключатель EN/RU? По умолчанию — только EN (Apple-ревью идёт на англ.).
