# Головна сторінка: опис

Оновлено 27 листопада 2026 (v2: редизайн за референсами). Головний відвідувач — рекрутер, цільова дія — заявка через форму. Мова сайту — англійська. Тексти нижче не змінювати без узгодження з Тетяною.

Точки: 375 / 768 / 1024 / 1440 (без префікса / `md:` / `lg:` / `xl:`). Між точками розкладка тягнеться; вище 1440 вміст у `max-w-page` по центру, фони секцій на всю ширину.

Референси (для звірки, якщо доступний браузер; копіювати не піксель у піксель, а переносити ідею в нашу систему — світлий фон, лайм, `rounded-card`, Badge):
- himeshmehta.in — секція «How it works» (картки «драбинкою», розкриття тексту при наведенні) → наш `process`;
- hereisramy.com — «Decisions behind my work» (картки-«аркуші» із загнутим кутом і тегами) → наш `work`; «No guesswork…» (картки, що липнуть і накладаються стосом) → наш `approach`; «My Leadership record» (цитата + список, що розкривається) → наш `experience`;
- awmedia.marketing — сітка 6 сервісів із тонкими лініями → наш `services`; «How we work» (лічильник змінюється разом із карткою) → лічильник у `approach`.

Порядок секцій: nav → top → work → services → process → approach → experience → reviews → contact → footer.

## 0. Навігація — `nav`
- Зміст: бренд (аватар, ім'я) → `#top`; пункти Work → `#work`, Services → `#services`, Process → `#process`, Experience → `#experience`, Contact → `#contact`; кнопки LinkedIn (ghost) і Resume (PDF) (soft). Липка; ховається при скролі вниз, з'являється при скролі вгору.
- 375 і 768: бренд зліва, кнопка меню справа; меню поверх сторінки, сторінка під ним не прокручується; у меню пункти, Resume і LinkedIn.
- 1024: пункти в рядок, LinkedIn і Resume праворуч. Якщо 5 пунктів і 2 кнопки не вміщаються — кнопка меню до 1024, у рядок з `xl:` (так зроблено в awmedia.marketing); у Navigation, історії й CLAUDE.md змінити брейкпоінт.
- 1440: як 1024, вміст у фіксованій ширині.
- Пізніше (тижні 5–6, коли будуть сторінки кейсів): випадне меню Work з превʼю трьох кейсів, як у awmedia.marketing. Зараз не робимо.

## 1. Перший екран — `top`
Без змін.
- Зміст: роль «UI/UX Designer & Front-end Developer» у Badge над заголовком; заголовок «I design and code websites for businesses starting from zero»; підзаголовок «From competitor research to live code, I build multi-page sites that turn a company's strengths into a clear user path.»; основна кнопка «Contact me about a role» → `#contact`, другорядна «Resume»; портрет (на плашці лише ім'я).
- 375: текст, кнопки одна під одною на всю ширину, портрет під кнопками.
- 768: портрет під текстом, кнопки в ряд за шириною тексту.
- 1024 і 1440: текст ліворуч, портрет праворуч.

## 2. Обрані роботи — `work` (картки-«аркуші», як у hereisramy.com)
- Зміст: Badge «Selected work»; три картки; кнопка «All work» → `#work`.
  - OKVADA — «Corporate website for a transport company»; теги: Corporate website · Careers page · SEO.
  - VISEORI — «Project for a digital agency»; теги: Digital agency · Lead generation.
  - Plantin Beauty Studio — «Multi-page website for a nail studio»; теги: Online booking · FAQ.
- Картка: великий заголовок (назва кейсу), рядок опису, теги-пігулки внизу, загнутий кут угорі праворуч (як аркуш паперу). Фон карток по черзі з палітри: `surface`, `accent`, `ink` (на `ink` текст `canvas`, теги з контуром). Нових кольорів не вводити. Картки з обкладинками (рішення Тетяни).
- Наведення: стрілка повертається на 45° (як зараз у WorkCard), картка трохи піднімається. Поява при скролі: картки по черзі проявляються й піднімаються.
- 375 і 768: картки одна під одною.
- 1024 і 1440: дві колонки; третя картка на всю ширину.

## 3. What I do — `services` (сітка, як у awmedia.marketing)
- Зміст: Badge «What I do»; заголовок h2 «Design and code from one person»; сітка з 6 клітинок, розділених тонкими лініями `line`, уся сітка в рамці `rounded-card`. У клітинці: дрібна мітка зверху (`text-label`, `ink-muted`, великими літерами), назва (`text-heading`), рядок опису (`ink-muted`). Клітинки не клікабельні, стрілок немає.

| Мітка | Назва | Опис |
|---|---|---|
| DESIGN | UI/UX design | Interfaces built around a clear user path. |
| SYSTEMS | Design systems in Figma | Components and tokens that keep every page consistent. |
| CODE | Front-end development | Responsive layouts in HTML, CSS and JavaScript. |
| TURNKEY | Websites from scratch | From brief to launch, design and code by one person. |
| RESEARCH | Competitor research | I study the market before the first screen. |
| UX | User flows and wireframes | Structure tested before visual design. |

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

## 5. Approach — `approach` (стос карток, як у hereisramy.com, + лічильник, як у awmedia.marketing)
- Зміст: Badge «Approach»; заголовок h2 «Decisions that shape every site»; 3 картки + картка-заклик.

| № | Заголовок | Текст |
|---|---|---|
| 01 | Research before screens | Most companies list vacancies as a plain list of requirements. For OKVADA I designed a separate page that answers every question drivers have. It is easy to track in SEO and to promote with ads. |
| 02 | Answer the main doubt | Clients of Plantin Beauty Studio often didn't know which service to choose. A block of answers and a WhatsApp button close that doubt. |
| 03 | One person from design to code | I move the design into code myself, so nothing gets lost between the designer and the developer. |
| — | Looking for a UI/UX designer who codes? | кнопка «Contact me about a role» → `#contact` |

- Картки 01–03: фон `surface`, `rounded-card`, номер великим `text-display`/`text-heading`. Картка-заклик: фон `accent`, кнопка secondary (primary зливається з фоном).
- 1024 і 1440: Badge, заголовок і лічильник стоять у лівій колонці й тримаються поруч зі стосом; нижче 1024 заголовок над картками.
- Лічильник перемикається, коли наступна картка доходить до середини екрана. Картка-заклик на мить затримується перед тим, як стос поїде далі.
- 768, 1024 і 1440: картки липнуть (`position: sticky`) і при скролі накладаються одна на одну стосом, кожна наступна трохи нижче попередньої (зсув кроками відступів). На 1024 і 1440 ліворуч липкий лічильник «01 / 03», який змінюється, коли наступна картка доходить до верху; на картці-заклику лічильник зникає.
- 375: картки звичайним списком одна під одною, без липкості; номер усередині картки, окремого лічильника немає.

## 6. Experience — `experience` (замість About; як «My Leadership record» у hereisramy.com)
- Зміст: Badge «Experience»; ліворуч картка-цитата: «I design and code websites for businesses starting from zero.» і кнопка «Resume» (secondary: soft зливається з карткою); праворуч список, що розкривається:

| Рядок | Тривалість | Текст (розкривається) |
|---|---|---|
| Web and UI/UX design | 1 year | Multi-page websites from scratch for companies that had no site: research, design systems in Figma, responsive front-end. |
| Content and SMM | ~4 years | Content and social media for a beauty salon. |

- Назви компаній і дат не ставимо. Рядок — кнопка з `aria-expanded`, іконка «+»/«−» або стрілка з системи; можна відкрити кілька рядків.
- 375 і 768: цитата над списком, на всю ширину.
- 1024 і 1440: дві колонки, цитата ліворуч (липка, поки видно список), список праворуч.

## 7. Відгуки — `reviews`
Як зараз (заглушки, перед публікацією замінити справжніми або прибрати; кнопка «Contact me about a role» → `#contact`, другорядна).
- 375: одна колонка.
- 768: дві колонки, третя картка на всю ширину.
- 1024 і 1440: три в ряд.

## 8. Заявка — `contact`
Без змін (див. тексти й поведінку нижче).
- 375: заголовок, форма в одну колонку, поля й кнопка на всю ширину.
- 768: одна колонка, ширина форми обмежена.
- 1024 і 1440: заголовок ліворуч, форма праворуч, вирівняні по верху.
- Зміст: заголовок «Tell me about the role»; форма Name, Email, Message (лічильник «0 / 1000» у підказці поля); кнопка «Send message to Tetiana»; під нею «I'll reply within 24 hours.» Перевірки — у серверній функції; зведення помилок «Check the form»; поле-пастка для ботів. Лист надсилається через Resend; будь-яка помилка надсилання: форма лишається з введеним, над нею повідомлення про збій.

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
Без змін: ім'я, © 2026, Email, LinkedIn, Telegram, «↑ Back to top» → `#top`. 375 і 768: усе одне під одним; 1024 і 1440: в один рядок.

## Загальне
- Кнопки за шириною тексту, крім основних кнопок на 375 (на всю ширину).
- Поява блоків при скролі: проявлення й невеликий підйом.
- Ритм: сітка (services), «драбинка» (process) і стос (approach) не повинні виглядати однаково — різні фони секцій/карток із палітри.
- Ширина текстових блоків обмежена комфортною довжиною рядка.

## Що додано в систему (пункти «Пізніше» ще не зроблені)
- WorkCard: варіант «аркуш» (загнутий кут, фон із палітри, теги).
- Тег-пігулка без лаймової крапки (теги в кейсах).
- Клітинка сітки сервісів (мітка, назва, опис).
- Картка кроку (номер, заголовок, текст, що розкривається при наведенні/фокусі від `lg`).
- Картка стосу + лічильник «01 / 03».
- Рядок списку, що розкривається (Experience).
- Картка-цитата (Experience).
- Пізніше: порівняльна картка «Two lanes» (як у awmedia.marketing) — лише коли буде вміст; випадне меню Work з превʼю.
Кожен новий компонент системи — з історією в Storybook і рядком у CLAUDE.md. Секції — у `src/components/sections/`, без історій.

## Посилання на ще не створене
- Resume і LinkedIn поки `#`.
- Картки робіт і «All work» ведуть на `#work`: сторінок кейсів ще немає (тижні 5–6).
- Адреси Email і Telegram, пошта для `mailto:` у збої форми — TODO.

## Відкриті питання
1. Вміст порівняльної картки «Two lanes» (поки не робимо).
