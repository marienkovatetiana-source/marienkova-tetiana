# Головна сторінка: опис

Оновлено 27 листопада 2026 (v2: редизайн за референсами). Головний відвідувач — рекрутер, цільова дія — заявка через форму. Мова сайту — англійська. Тексти нижче не змінювати без узгодження з Тетяною.

Точки: 375 / 768 / 1024 / 1440 (без префікса / `md:` / `lg:` / `xl:`). Між точками розкладка тягнеться; вище 1440 вміст у `max-w-page` по центру, фони секцій на всю ширину.

Референси (для звірки, якщо доступний браузер; копіювати не піксель у піксель, а переносити ідею в нашу систему — світлий фон, лайм, `rounded-card`, Badge):
- himeshmehta.in — секція «How it works» (картки «драбинкою», розкриття тексту при наведенні) → наш `process`;
- hereisramy.com — «Decisions behind my work» (картки-«аркуші» із загнутим кутом і тегами) → наш `work`; «No guesswork…» (картки, що липнуть і накладаються стосом) → наш `reviews`;
- awmedia.marketing — сітка 6 сервісів із тонкими лініями → наш `services`; «How we work» (лічильник змінюється разом із карткою) → лічильник у `reviews`.

Порядок секцій: nav → top → work → services → process → reviews → approach → contact → footer.

## 0. Навігація — `nav`
- Зміст: бренд (аватар, ім'я) → `#top`; пункти Work → `#work`, About → `#process` (секція How I work), Contact → `#contact`; кнопка Resume (PDF) (soft). LinkedIn у шапці немає, він у футері. Липка; ховається при скролі вниз, з'являється при скролі вгору.
- 375 і 768: бренд зліва, кнопка меню справа; меню поверх сторінки, сторінка під ним не прокручується; у меню пункти й Resume.
- 1024: пункти в рядок, Resume праворуч. Якщо пункти й кнопка не вміщаються — кнопка меню до 1024, у рядок з `xl:` (так зроблено в awmedia.marketing); у Navigation, історії й CLAUDE.md змінити брейкпоінт.
- 1440: як 1024, вміст у фіксованій ширині.
- Пізніше (тижні 5–6, коли будуть сторінки кейсів): випадне меню Work з превʼю трьох кейсів, як у awmedia.marketing. Зараз не робимо.

## 1. Перший екран — `top`
Без змін.
- Зміст: роль «UI/UX Designer & Front-end Developer» у Badge над заголовком; заголовок «I design and code interfaces that turn visitors into customers»; підзаголовок «From competitor research to live code, I build each interface around a company's strengths and a clear user path.»; кнопка «Let's work together» → `#contact` (Resume лишається тільки в шапці); портрет (на плашці лише ім'я).
- 375: текст, кнопка на всю ширину, портрет під кнопкою.
- 768: портрет під текстом, кнопка за шириною тексту.
- 1024 і 1440: текст ліворуч, портрет праворуч.

## 2. Обрані роботи — `work` (картки-«аркуші», як у hereisramy.com)
- Зміст: Badge «Selected work»; заголовок h2 «From problem to website»; три картки; кнопка «All work» → `#work`.
  - OKVADA — «Corporate website for a transport company»; теги: Corporate website · Careers page · SEO.
  - VISEORI — «Project for a digital agency»; теги: Digital agency · Lead generation.
  - Plantin Beauty Studio — «Multi-page website for a nail studio»; теги: Online booking · FAQ.
- Картка: великий заголовок (назва кейсу), рядок опису, теги-пігулки внизу, загнутий кут угорі праворуч (як аркуш паперу). Фон карток по черзі з палітри: `surface`, `accent`, `ink` (на `ink` текст `canvas`, теги з контуром). Нових кольорів не вводити. Картки з обкладинками (рішення Тетяни).
- Наведення: стрілка повертається на 45° (як зараз у WorkCard), картка трохи піднімається. Поява при скролі (від 1024, як «Decisions behind my work» у hereisramy.com): картки лежать веером праворуч від заголовка й під час прокрутки розлітаються в сітку. При фокусі з клавіатури, зменшеному русі й без JavaScript сітка стоїть одразу.
- 375 і 768: картки одна під одною.
- 1024 і 1440: дві колонки; третя картка на всю ширину, у ній текст ліворуч, обкладинка праворуч. Коли буде 4-й проєкт — сітка 2×2.

## 3. What I do — `services` (сітка, як у awmedia.marketing)
- Зміст: Badge «What I do»; заголовок h2 «Design and code from one person»; сітка з 6 клітинок, розділених тонкими лініями `line`, уся сітка в рамці `rounded-card`. Уся секція — чорна плашка (`surface-night`, `rounded-card`). У клітинці: дрібна мітка зверху (`text-label`, `ink-muted`, великими літерами), назва (`text-heading`), рядок опису (`ink-muted`). Клітинки не клікабельні, стрілок немає.

| Мітка | Назва | Опис |
|---|---|---|
| RESEARCH | Research and UX audit | I study the market and find what stops users on your site. |
| UX | Wireframes and prototypes | User flows and clickable prototypes, tested before visual design. |
| DESIGN | UI/UX design | Interfaces built around a clear user path, on every screen size. |
| SYSTEMS | Design systems in Figma | Components and tokens that keep every page consistent. |
| CODE | Front-end development | Responsive layouts in HTML, CSS and JavaScript. |
| TURNKEY | Websites and landing pages | From brief to launch, design and code by one person. |

- 375: одна колонка.
- 768 і 1024: дві колонки (3 ряди).
- 1440: три колонки (2 ряди).

## 4. How I work — `process` (картки «драбинкою», як у himeshmehta.in)
- Зміст: Badge «How I work»; заголовок h2 «From research to a live site»; підзаголовок «I build your website myself.»; 4 картки; під ними рядок інструментів: Figma, HTML, CSS, JavaScript, Git & GitHub, Webflow, Framer, Claude Code (як зараз).

| № | Заголовок картки | Текст (розкривається) |
|---|---|---|
| 1 | Competitor research | I start with competitor analysis to understand the market. |
| 2 | User flow | I map the user flow down to the details, so everything is at hand and nobody searches the site for the right button. |
| 3 | Wireframes | Wireframes let you test the interface midway, without getting distracted by pretty pictures. |
| 4 | Design in code | Coding the design myself means the Figma file fully matches the live site. |

- Картка: номер угорі праворуч (`ink-muted`), заголовок `text-heading`; фон `canvas`, рамка `line`, `rounded-card`. Рядок інструментів — простий текст, не теги. Іконок у системі поки немає (лише стрілки) — якщо потрібні іконки, Claude питає.
- 1024 і 1440: дві колонки «драбинкою» — картки 2 і 4 зсунуті вниз відносно 1 і 3 (зсув кроком відступів/section-токеном, без значень у дужках). При наведенні й фокусі заголовок стає `accent-deep`, під ним розкривається текст.
- 375 і 768: картки одна під одною, без зсуву, текст видно завжди (на дотик наведення немає). На дотикових пристроях від 1024 текст теж видно завжди.
- Текст карток завжди є в розмітці (скрінрідер читає його незалежно від наведення).

## 5. Відгуки — `reviews` (стос карток, як у hereisramy.com, + лічильник, як у awmedia.marketing)
- Зміст: Badge «Client reviews» (h2); 3 картки відгуків (справжні, погоджені з власниками: Andrius, Director of UAB Okvada; Vesta, Owner of Plantin Beauty Studio; Alexander, Founder of VISEORI; тексти — у `ReviewsStack.tsx`, не змінювати) + картка-заклик «Looking for a UI/UX designer who codes?» з текстом «Full-time roles» / «Remote worldwide, any time zone» / «Hybrid in Kaunas or Vilnius» / «Also open to short projects» і кнопкою «Let's work together» → `#contact` (фон `accent`, кнопка secondary).
- 768, 1024 і 1440: картки липнуть (`position: sticky`) і при скролі накладаються стосом, кожна наступна трохи нижче попередньої (зсув кроками відступів). Остання картка на мить затримується перед тим, як стос поїде далі.
- 1024 і 1440: Badge і лічильник «01 / 03» у лівій колонці, тримаються поруч зі стосом; лічильник перемикається, коли наступна картка доходить до середини екрана; на картці-заклику зникає.
- 375: картки звичайним списком одна під одною, без липкості; лічильника немає.

## 6. Approach — `approach` (картки в ряд, без анімації стосу)
- Зміст: Badge «Approach»; заголовок h2 «Decisions that shape every site»; 3 картки. Кнопки немає: форма одразу нижче.

| № | Заголовок | Текст |
|---|---|---|
| 01 | Research before screens | Most companies list vacancies as a plain list of requirements. For OKVADA I designed a separate page that answers every question drivers have. It is easy to track in SEO and to promote with ads. |
| 02 | Answer the main doubt | Clients of Plantin Beauty Studio often didn't know which service to choose. A block of answers and a WhatsApp button close that doubt. |
| 03 | One person from design to code | I move the design into code myself, so nothing gets lost between the designer and the developer. |

- Картки: фон `surface`, `rounded-card`, номер великим `text-display`; середня картка темна (`surface-night`).
- 375: одна колонка.
- 768: дві колонки, третя картка на всю ширину.
- 1024 і 1440: три в ряд.

## 7. Experience — прибрано
Секцію прибрано за рішенням Тетяни: досвід не акцентуємо. Компоненти `QuoteCard` і `DisclosureRow` лишаються в системі. Текст цитати (на сторінці не показується): «I design and code interfaces that turn visitors into customers.»

## 8. Заявка — `contact`
Без змін (див. тексти й поведінку нижче).
- 375: заголовок, форма в одну колонку, поля й кнопка на всю ширину.
- 768: одна колонка, ширина форми обмежена.
- 1024 і 1440: заголовок ліворуч, форма праворуч, вирівняні по верху.
- Зміст: заголовок «Tell me about the role or project»; форма Name, Email, Message (лічильник «0 / 1000» у підказці поля); кнопка «Send message to Tetiana»; під нею «I'll reply within 24 hours.» Перевірки — у серверній функції; зведення помилок «Check the form»; поле-пастка для ботів. Лист надсилається через Resend; будь-яка помилка надсилання: форма лишається з введеним, над нею повідомлення про збій.

| Поле або ситуація | Текст |
|---|---|
| Мітки | Name / Email / Message |
| Кнопка | Send message to Tetiana |
| Заголовок зведення помилок | Check the form |
| Мітка поля-пастки | Leave this field empty |
| Рядок під кнопкою | I'll reply within 24 hours. |
| Name: порожнє | Enter your name. |
| Email: порожнє | Enter your email. |
| Email: формат | Email needs an @ and a domain, like name@company.com. |
| Message: порожнє | Enter your message. |
| Message: понад 1000 символів | Message can be up to 1,000 characters. |
| Успіх (на місці форми) | Message sent. I'll reply to your email within 24 hours. |
| Збій | Your message didn't go through because of a technical error. Try again, or write to me at [email]. ([email] — посилання mailto:) |
| Під час надсилання | Sending message… |

## 9. Футер — `footer`
Чорний на всю ширину (`surface-night`); hover посилань і кнопки — темно-зелена заливка з лаймовим текстом. Зміст: ім'я, під ним двома рядками «Based in Kaunas, Lithuania» / «Remote worldwide», Email, LinkedIn, Telegram, GitHub, «↑ Back to top» → `#top`. Року й © немає. 375 і 768: усе одне під одним; 1024 і 1440: в один рядок.

## Загальне
- Фон першого екрана: сіра сітка-клітинка (клітинка близько 64 px; краї контенту й верх першого елемента лежать на лініях), лінії прогинаються від курсора; донизу згасає. На дотику й при зменшеному русі нерухома.
- Кнопки за шириною тексту, крім основних кнопок на 375 (на всю ширину).
- Поява блоків при скролі: проявлення й невеликий підйом.
- Ритм: сітка (services), «драбинка» (process) і стос (reviews) не повинні виглядати однаково — різні фони секцій/карток із палітри.
- Ширина текстових блоків обмежена комфортною довжиною рядка.

## Що додано в систему (пункти «Пізніше» ще не зроблені)
- WorkCard: варіант «аркуш» (загнутий кут, фон із палітри, теги).
- Тег-пігулка без лаймової крапки (теги в кейсах).
- Клітинка сітки сервісів (мітка, назва, опис).
- Картка кроку (номер, заголовок, текст, що розкривається при наведенні/фокусі від `lg`).
- Картка стосу + лічильник «01 / 03».
- Рядок списку, що розкривається (зараз на сторінці не використовується).
- Картка-цитата (зараз на сторінці не використовується).
- Пізніше: порівняльна картка «Two lanes» (як у awmedia.marketing) — лише коли буде вміст; випадне меню Work з превʼю.
Кожен новий компонент системи — з історією в Storybook і рядком у CLAUDE.md. Секції — у `src/components/sections/`, без історій.

## Посилання на ще не створене
- Resume поки `#` (файл резюме буде пізніше). LinkedIn, Telegram і GitHub відкриваються в новій вкладці.
- Картки робіт і «All work» ведуть на `#work`: сторінок кейсів ще немає (тижні 5–6).
- Email (він же `mailto:` у збої форми), LinkedIn і Telegram підставлені: `src/components/sections/links.ts`.

## Відкриті питання
1. Вміст порівняльної картки «Two lanes» (поки не робимо).
