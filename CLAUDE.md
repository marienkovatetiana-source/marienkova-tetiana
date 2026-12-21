@AGENTS.md

# portfolio-system

Сайт-портфоліо Tetiana Marienkova на основі дизайн-системи.

## Проєкт і стек

- Next.js (App Router), TypeScript, Tailwind CSS v4.
- Токени оголошені в блоці `@theme` у [src/app/globals.css](src/app/globals.css): це єдине джерело значень.
- Компоненти: `src/components/`. Картинки: `src/assets/`. Шрифти: `src/app/fonts.ts`.
- Storybook (Vite) показує токени й компоненти окремо від сайту.
- Запуск: `npm run dev` (сайт, :3000), `npm run storybook` (:6006).

## Робота з Git

- Уся робота — в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Стандартну палітру Tailwind скинуто (`--color-*: initial`). Існує вісім кольорів:

- `canvas` (#ffffff): фон сторінки. `bg-canvas`.
- `surface` (#f9f9f7): картки й поля. `bg-surface`.
- `line` (#e6e6e6): декоративні лінії й рамки карток. `border-line`.
- `accent` (#dffca1, лайм): заливка основної кнопки, hover кнопок (secondary, ghost, soft). `bg-accent`.
- `ink` (#0a0a0a): основний текст, активний пункт меню (`bg-ink` з текстом `accent`). `text-ink`.
- `ink-muted` (#6e6e6e): приглушений текст, межа поля й кнопки без заливки (контраст ≥ 3:1). `text-ink-muted`, `border-ink-muted`.
- `accent-deep` (#094020, глибокий зелений): текст пункту меню при hover (без заливки), hover основної кнопки (заливка), іконка-стрілка в кнопці й на картці роботи. `hover:text-accent-deep`, `text-accent-deep`.
- `danger` (#b42318): текст помилки й межа поля в помилці. `text-danger`, `border-danger`. Значення запропоноване, на макеті помилки не було.

Прозорість: колір токена з модифікатором, наприклад `bg-canvas/60` (скло). Нового кольору це не створює.

## Типографіка

- Шрифти: `font-display` (DM Sans: заголовки, кнопки, меню, бейджі), `font-text` (Inter: описи, підписи). Inter підключений з кирилицею. DM Sans кирилиці не має: кирилиця в ньому піде системним шрифтом.
- Розміри (висота рядка, трекінг і жирність задані парами в `@theme`):
  - `text-display` 56, `text-hero` 30 (h1 до `md`), `text-section` 24 (h2 секцій до `md`), `text-lead` 22, `text-heading` 20;
  - `text-body` 16, `text-button` 16 (текст кнопок);
  - `text-label` 14 (мітки меню, бейджі, номери), `text-caption` 14 (дрібний допоміжний текст).
- Заголовки сторінок: h1 — `text-hero md:text-display`, h2 секції — `text-section md:text-display`; `text-heading` — назви карток.

## Відступи, радіуси й пропорції

- Відступи в компонентах: лише 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8 (`p-4`, `gap-2`, `px-6`). Окремо вони в `@theme` не оголошені, береться стандартна шкала Tailwind.
- Лише для сторінок, не для компонентів: `py-section` і `pb-section` (96 px між великими секціями), `max-w-page` (1200 px ширина контенту).
- Радіуси: `rounded-control` (pill: кнопки, поля, пункти меню, аватар) і `rounded-card` (28 px: картки, портрет, шапка, плашки).
- Пропорції: `aspect-cover` (9/5, обкладинка картки), `aspect-portrait` (4/5), `aspect-avatar` (1/1), `aspect-phone` (9/19, екран телефона в сценах кейсів).
- Темний блок: `surface-night` перевертає ролі кольорів усередині (чорний фон, білий текст, сірі — суміш `ink` і `canvas`, нових кольорів немає); посилання й кнопки на ньому при hover — `accent-deep` з текстом `accent`. Стоїть на блоці послуг, темній картці Approach і футері.
- Ефекти: `backdrop-blur-glass` (матове скло шапки й плашок), `tilt-card` (нахил картки з портретом), `shadow-soft` (м'яка тінь), `fold-corner` і `fold-flap` (загнутий кут «аркуша», розмір `--fold` 48 px), `fade-down` (елемент згасає донизу), `animate-marquee` і `marquee-paused` (нескінченний рядок і його пауза). Фон першого екрана — сіра сітка-клітинка `ink`, клітинка близько 64 px, підібрана так, щоб краї контенту й верх першого елемента лежали на лініях (`GridField.tsx` у секціях): лінії прогинаються від курсора; на дотику й при зменшеному русі нерухомі.

## Компоненти

Кожен компонент має одну історію в Storybook `Components/<Назва>` з Controls і сторінку docs.

- `Button`: `variant` `primary` (на `accent`), `secondary` (без заливки, межа `ink-muted`), `ghost` (тільки текст, для посилань у футері) і `soft` (на `surface` з тінню `shadow-soft`, для Resume); `size` `md` і `lg`; з `href` стає посиланням; `arrow` додає круглу іконку-стрілку, що повертається на 45° при hover і focus. Стани: default, hover, focus, disabled. Вимкнена: `disabled` дає `aria-disabled`, фокус лишається, пояснення в `disabledReason` зв'язане через `aria-describedby`.
- `FormField`: текстове поле з підписом над ним; `multiline` робить `textarea` (кути `rounded-card`). Параметри `label`, `id`, `hint` (у помилці її замінює текст помилки), `autoComplete`, `error`, `errorText` (скрінрідер чує префікс «Error:»), `disabled`. Стани: default, hover, focus, заповнене, помилка (межа й текст `danger`, іконка), disabled.
- `WorkCard`: картка роботи (обкладинка `aspect-cover` з круглою іконкою-стрілкою, назва, опис, `href`, необов'язкові `role` і `year` одним рядком внизу картки; обкладинка з адмінки — об'єкт `{ src, width, height }`; `layout="wide"` ставить обкладинку й текст поруч від `lg`; `layout="sheet"` — «аркуш» із загнутим кутом, `tone` `surface`/`accent`/`ink` і `tags`; такий «аркуш» при hover і focus піднімається; `mockup` — обкладинка на екрані ноутбука (`src/assets/laptop-frame.webp`, рамка нерухома): без сірої підкладки, екран на ширину вмісту картки, основання до країв картки, скріншот у екрані дрейфує при скролі, тому в ньому потрібен запас по краях (~10%); у записі кейсу галочка «Show the cover in a laptop» (`coverMockup`), обкладинка — звичайний скріншот; `layout="sheet-wide"` — «аркуш» на всю ширину: від `lg` обкладинка праворуч від тексту). Стани: default, hover (стрілка повертається на 45° і міняє кольори), focus.
- `Navigation`: пункти меню (Work `/work`, About `/about`, Contact `/contact`), активний визначається за адресою (`usePathname`, `aria-current="page"`). Стани пункту: default, hover (зелений текст), focus, активний. На вузькому екрані (менше `lg`) згортається в кнопку з іконкою (назва «Menu», disclosure: `aria-expanded`, `aria-controls`, без `role="menu"`); відкрите меню лежить поверх контенту, сторінка під ним не прокручується, закривається Escape, вибором пункту й зміною адреси. Поля натискання не менше 44×44. `menuActions`: дії в згорнутому меню.
- `Badge`: мітка-«пігулка» з лаймовою крапкою; єдиний вигляд для назв секцій (`as="h2"`) і ролі в hero.
- `ReviewCard`: відгук замовника (крупна цитата `highlight`, ім'я, роль, повний текст). Менше `md` повний текст згорнутий і відкривається кнопкою «Read full review» (`aria-expanded`); сама картка не клікабельна. `sourceHref` додає посилання «View on LinkedIn» під роллю (від `md` праворуч від автора).
- `Header`: липка шапка з брендом (аватар, ім'я), `Navigation` і слотом `actions` (менше `lg` вони в меню). Ховається при скролі вниз, з'являється при скролі вгору.
- `PortraitCard`: портрет із нахилом `tilt-card` (`tilt={false}` — без нахилу) і плашкою імені; роль на плашці необов'язкова.
- `Tag`: тег-пігулка без крапки, `tone` `light` або `dark`, не клікабельний.
- `ServiceCell`: клітинка сітки сервісів (мітка, назва, опис; необовʼязкові `tags` знизу), не клікабельна.
- `StepCard`: картка кроку (номер, заголовок, текст). Від `lg` з мишею текст видно при hover і focus; нижче й на дотику — завжди. З `onOpen` картинка відкривається більшою у вікні поверх сторінки (на сторінці кейсу це робить `StepZoom`: заголовок і текст зверху; закривають Close, Escape, клік поза вікном).
- `StackCard`: картка стосу (`tone` `surface`, `accent` або темна `ink`); `StackCounter`: лічильник «01 / 03». Липкість задає секція.
- `DisclosureRow`: рядок, що розкривається (`aria-expanded`, «+»/«−»). Стани: default, hover, focus, відкритий, disabled.
- `QuoteCard`: картка-цитата з дією.

## Анімації (GSAP)

- Для анімацій на сайті використовуємо GSAP (`gsap`, `@gsap/react`). Інших бібліотек анімації не додавати. Скіли GSAP лежать у `.agents/skills/` (підключені в `.claude/skills/`): читай відповідний перед роботою.
- Правила руху нашого проєкту (де код, `"use client"`, поява, сітка кейсів, мікровзаємодії, перехід між сторінками, reduced motion, тривалості, «усе має бути видно») зібрані в скілі `motion` ([.claude/skills/motion/SKILL.md](.claude/skills/motion/SKILL.md)). Він доповнює скіли GSAP: перед будь-якою зміною руху читай його.
- Підключення в одному місці: [src/lib/gsap.ts](src/lib/gsap.ts) (`gsap`, `ScrollTrigger`, `useGSAP`). Імпортуй звідти, плагіни окремо не реєструй.
- Код анімацій: обгортки в `src/components/motion/` (поява при скролі, послідовна поява карток). Секції обгортаються в них, компоненти системи (`Button`, `WorkCard` тощо) анімацій у собі не містять.
- У React лише через `useGSAP` з `scope` (сам прибирає анімації при розмонтуванні). Рух тільки через transform і opacity.
- `prefers-reduced-motion: reduce` (людина вимкнула рух у системі): прибираємо все, що рухається: зсуви (`y`, `translate`), масштабування (`scale`), поворот «штори» (`clip-path`), паралакс, малювання ліній, підйом картки при hover. Лишаємо тільки плавне проявлення (`opacity`) і crossfade між сторінками (`ViewTransition`, `page-fade`). Через `gsap.matchMedia()` пишемо дві гілки: `no-preference` (повний рух) і `reduce` (тільки opacity), а не «вимкнути все». Контент ніколи не лишається прихованим. Для Tailwind-станів: `motion-reduce:` скасовує `scale` і `translate`, кольори лишаються. Нова анімація без гілки `reduce` не приймається.
- Наявний рух (сітка-клітинка `GridField`, `tilt-card`, `animate-marquee`, шапка, що ховається) лишається на своєму коді; без окремого узгодження його не переписувати.

## Правила

- Кольори, розміри тексту, радіуси й пропорції беруться тільки з токенів. Нових кольорів не додавати.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-md`), не використовувати: Tailwind мовчки їх ігнорує.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8). `section` і `max-w-page` тільки на сторінках.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#...]`) заборонені.
- Спершу береш готовий компонент, нового не створюєш. Якщо елемента немає в системі, не вигадуй: перелічи, чого бракує, і запитай.
- Кожен інтерактивний елемент має стани default, hover, focus (видимий контур, контраст ≥ 3:1) і disabled; поле форми ще й помилку.
- Вимкнена кнопка робиться через `aria-disabled` з поясненням під нею, а не атрибутом `disabled`.
- Картинки дизайну сайту (портрет, About, обкладинки компонентів) лежать у `src/assets` і імпортуються (`import cover from "@/assets/..."`), не з `public`. Виняток: картинки, які додаються через адмінку Keystatic (обкладинки, OG, картинки тексту кейсу), лежать у `public/images/work/<slug>/`; їх виводять за адресою зі запису кейсу.
- Після змін у компоненті оновлюй його історію й docs у Storybook. Змінився `@theme`: онови сторінку `Foundations/Tokens` і перезапусти dev-сервери (нові класи без перезапуску можуть не з'явитися).
- Брейкпоінти: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280). `sm:` і `2xl:` не використовуються.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють. Сторінки сайту лежать у `src/app/(site)/` (route group, адреси не змінюються); адмінка має власний кореневий layout у `src/app/(keystatic)/`.
- Сторінка 404: `NotFoundSection`; її показують `src/app/(site)/not-found.tsx` (кейсу немає) і `src/app/global-not-found.tsx` (адреси немає; прапорець `experimental.globalNotFound`).
- Секції сторінок лежать у `src/components/sections/`. Це не компоненти системи: історій у Storybook не потребують.

## Адмінка (Keystatic)

- Локальний режим, до GitHub ще не підключено. Запуск: `npm run dev`, адреса http://localhost:3000/keystatic/ (відкривай через дашборд: прямий перехід на внутрішню адресу, наприклад `/keystatic/collection/work/`, через `trailingSlash` дає «Not found»).
- Конфіг і колекція «Work»: [keystatic.config.ts](keystatic.config.ts) у корені. Поля: title+slug, role, year, order, tags, summary, cover, coverAlt, ogImage, draft, caseText (markdoc з готовими блоками `overview`, `challenge`, `process`, `decisions`, `solution`, `uikit`).
- Екрани адмінки: `src/app/(keystatic)/` (layout без шапки, футера й фону сайту); API: `src/app/api/keystatic/[...params]/route.ts`.
- Записи кейсів: `src/content/work/<slug>.mdoc` (з'являться після першого збереження); картинки з адмінки: `public/images/work/<slug>/`.
- Сайт читає записи через `src/lib/work.ts`: лише опубліковані (чернетка вимкнена), за порядком; читання кешується (`"use cache"`, тег `work`). `/work` і блок на головній (перші три) беруть дані звідти; колір картки (`tone`) рахується за місцем у списку; блок «Next project» у кейсі — наступний запис за порядком.
- Усі сторінки кейсів малює один файл `src/app/(site)/work/[slug]/page.tsx` із запису адмінки. Кейс, для якого в коді є hero, картка проєкту й екрани сцен (`okvada`, `viseori`, `plantin-beauty`, реєстр [src/data/cases/registry.ts](src/data/cases/registry.ts)), виходить повною сторінкою кейсу: слова беруться з блоків запису (`src/lib/caseSections.ts`), а порядок блоків, номери в бейджах і зміст ліворуч рахуються за порядком у тексті запису (вільний текст і картинки між блоками теж виводяться на своєму місці; блок, якого немає, пропускається), екрани й рух сцен Solution лишаються в коді (`solution.ts` кейсу, зіставляються з підписами за порядком). Будь-який інший запис виходить простою сторінкою (текст і картинки в порядку адмінки, внизу «Other work»). Чернетка або відсутній запис дає 404.
- Превью чернеток: кнопка Preview в адмінці веде на `/api/preview/enable?to=/work/<slug>/` (Next `draftMode`), чернетка тоді видна лише в цьому браузері, унизу плашка з «Exit preview» (`/api/preview/disable`), сторінка `noindex`. Локально (`npm run dev`) вмикає будь-хто на цьому компʼютері, на живому сайті лише власник репозиторію: перевіряється куки входу Keystatic і право запису в репозиторій (`src/lib/preview.ts`). Превью працює для всіх кейсів. Без превʼю чернетка дає 404. Записи читаються з `src/content/work` і під час роботи функції на Vercel (чернетка, яку немає в збірці, сторінка, що перебудовується); щоб файли потрапили до функції, у `next.config.ts` стоїть `outputFileTracingIncludes` — без нього превʼю чернетки на живому сайті дає 404.
- Картинки з адмінки читаються за реальними розмірами файла (`sharp`); обкладинка (WebP) й alt обов'язкові; картинка шерингу JPG або PNG, без обкладинки збірка зупиняється.
- SEO: `src/lib/seo.ts` (`pageMetadata`) дає `title` (з підписом «| Tetiana Marienkova»), `description`, canonical і `openGraph` (title без підпису, description, картинка, `siteName`) для кожної сторінки: сторінка зі своїм `openGraph` замінює layout цілком, тож нову сторінку роби через цей помічник. Для кейсів `workMetadata` бере назву, короткий опис і картинку з поля OG запису; без неї `public/og-default.jpg`. `metadataBase` у `src/app/(site)/layout.tsx`.
- Кейс самого портфоліо (`src/data/cases/portfolio`, запис `portfolio.mdoc`) має ще блоки `changes` (план і сайт), `beforeafter`, `ai` і `results`; сцен Solution у нього немає.
- У блоці `decisions` є необовʼязкове порівняння варіантів («Compared options», кольори бренду клієнта, підпис): `CaseOptions.tsx`. Без варіантів не виводиться. Список розділів під карткою проєкту, коли не вміщається, зсувається під картку (`CaseContents.tsx`).
- Спільні підписи сторінки кейсу (текст кнопки демо «Visit online demo», заголовки блоків Challenge «What the site had to get right» і Process «From research to live code») лежать у компонентах `src/components/sections/case/`, не в даних кейсів: у всіх кейсів вони однакові.
- Дані кейсу (назва, роль, теги, опис, обкладинка) і слова сторінки (Overview, Challenge, Process, Decisions, Solution, UI Kit) живуть у записі адмінки, а не в `src/data/cases/`: там лишилися hero, картка проєкту, фінальна фраза й екрани сцен. Картинки блоків лежать у `public/images/work/<slug>/`.

## Форма заявки

- Форма стоїть у секції `contact` на головній і `contact-form` на `/contact`: [ContactForm.tsx](src/components/sections/ContactForm.tsx). Серверна функція (Server Action) з перевірками, пасткою для ботів і надсиланням: [contactActions.ts](src/components/sections/contactActions.ts).
- Лист надсилається через Resend (пакет `resend`) на пошту акаунта Resend; `replyTo` — пошта відвідувача.
- Ключ — змінна `RESEND_API_KEY`: локально в `.env.local`, для сайту в налаштуваннях Vercel. У код його не записуємо.
- Файли `.env*` не відкриваємо й не читаємо.

## Посилання

- План сайту: [docs/План сайту-портфоліо — чернетка.md](docs/План%20сайту-портфоліо%20—%20чернетка.md)
- Рішення про токени: [docs/token-decisions.md](docs/token-decisions.md)
- Опис головної сторінки: [docs/homepage.md](docs/homepage.md)
- Опис сторінки «Про мене» (`/about`): [docs/about.md](docs/about.md)
- Опис сторінки «Контакти» (`/contact`): [docs/contact.md](docs/contact.md)
- Сторінка кейсу Plantin: [docs/case-plantin.md](docs/case-plantin.md)
- Сторінка кейсу OKVADA: [docs/case-okvada.md](docs/case-okvada.md)
- Сторінка кейсу VISEORI: [docs/case-viseori.md](docs/case-viseori.md)
- Спільне для всіх сторінок (навігація, футер): [docs/layout.md](docs/layout.md)
- Storybook: `npm run storybook`, http://localhost:6006 (токени: `Foundations/Tokens`)
