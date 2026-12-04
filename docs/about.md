# Сторінка «Про мене»: опис

Затверджено 28 листопада 2026; того ж дня тексти відредаговано під нові умови і затверджено. Адреса `/about`. Мова сайту — англійська. Тексти нижче не змінювати без узгодження з Тетяною.

Точки: 375 / 768 / 1024 / 1440 (без префікса / `md:` / `lg:` / `xl:`). Шапка, футер, фон-сітка й ширина контенту — спільні, див. [layout.md](layout.md); у навігації активний пункт About, у футері є посилання на цю сторінку. Відстань між секціями й поява блоків при скролі — як на головній.

Оновлено 2 грудня 2026 за зауваженнями до портфоліо: біо, третя картка «Working with me», досвід таймлайном, англійська B2.

Порядок секцій: top → life → how → experience (із закликом `next` унизу).

Головний читач — рекрутер. Біо й увесь текст від першої особи, звертання «you». Без шкал і переліків навичок; без слів unique, innovative, creative, key, passion, без «not only…, but also…» і переліків із трьох прикметників.

Фото — невеликі картки `PortraitCard` (4:5, плашка з підписом). Вони не клікабельні й на весь екран не відкриваються. У широких фото обрізаються боки так, щоб людина лишалась у кадрі.

## 1. Вступ — `top`
- Компоненти: `Badge`, h1, текст, `PortraitCard`.
- Badge: «About me». h1: «The person behind the screens».
- Біо (до 80 слів) трьома абзацами:
  - «Computers and drawing have held my attention for as long as I can remember.»
  - «Creating content in Belgium made me curious about how good websites are built. Web design hooked me, so I moved into UX/UI. Then screens alone weren't enough, and I started learning to code.»
  - «Today I design websites and code them myself, from my new home in Lithuania.»
- Фото: `about-hello.jpg`, підпис «Hi, it's me», alt «Tetiana smiling, with a tropical garden and the sea behind».
- 375: текст, під ним фото. 768: те саме, фото вужче за контент. 1024 і 1440: текст ліворуч, фото праворуч.

## 2. Фото з життя — `life`
- Компоненти: `Badge as="h2"`, 3 × `PortraitCard`.
- Назва: «Beyond the screen».

| Файл | Підпис | Alt |
|---|---|---|
| `about-snow.jpg` | Winter mode | Selfie in a ski helmet and goggles at a snowy resort |
| `about-sunset.jpg` | Golden hour | Tetiana sitting on a stone wall, watching the sunset over the sea |
| `about-buddha.jpg` | Copying the Buddha | Tetiana raising a hand like the big Buddha statue behind |

- Фото без нахилу (`tilt={false}`); нахил лишається тільки в фото вступу.
- 375: одна колонка. 768, 1024 і 1440: три в ряд.
- 1024 і 1440: поява віялом, як у проєктів на головній: фото лежать стосом посередині й під час прокрутки розходяться в ряд. При зменшеному русі й без JavaScript ряд стоїть одразу.

## 3. Як зі мною працювати — `how`
- Компоненти: `Badge`, h2, 3 × `StackCard` без номерів.
- Badge: «Working with me». h2: «What working with me looks like».

| Заголовок | Текст |
|---|---|
| You see it working | I show you a live page you can open and scroll. |
| I suggest, you decide | If I disagree, I offer another option and explain why. |
| I learn what a project needs | I started coding after design, and I now build the sites I design. |

- 375: одна колонка. 768: дві колонки, третя картка на всю ширину. 1024 і 1440: три в ряд.

## 4. Досвід — `experience`
Переписано 4 грудня 2026 (прохання Тетяни): дуже стисла версія резюме, щоб рекрутер захотів відкрити PDF. Тексти — чернетка, ще не затверджені.
- Компоненти: `Badge`, h2, `Button size="lg" arrow`, дві сітки `ServiceCell` у рамках.
- Badge: «Experience». h2: «My resume in short».
- Кнопка «Download resume (PDF)» стоїть угорі секції (сюди веде Resume у шапці): завантажує `public/Tetiana_Marienkova_UI_UX_Designer.pdf` (резюме під ATS, з телефоном; згода Тетяни, 4 грудня 2026). 375 — під заголовком на всю ширину; від `md` — праворуч від заголовка.
- Блок навичок стоїть на темній плашці (`surface-night`, `rounded-card`), як послуги на головній, щоб сторінка не була суцільно світлою (4 грудня 2026).
- Навички (мітка · назва · опис · теги):
  - «UX» · «From research to prototype» · «I find out what people need before I draw screens.» · User Interviews, Usability Testing, User Flows, Prototyping
  - «UI» · «Design systems» · «Consistent interfaces for every screen size.» · Figma, UI Kits, Design Tokens, WCAG AA
  - «Front-end» · «Design I can build» · «I code my designs and work closely with developers.» · HTML, CSS, JavaScript, AI-assisted Design
- Досвід і освіта (мітка · назва · опис):
  - «February 2026 – now» · «UX/UI Designer, VISEORI» · «Main designer at a digital agency: websites for clients, ad creatives and handoff to developers.» (фрази про власний сайт VISEORI немає: він ще не дороблений)
  - «April 2022 – January 2026» · «Salon Administrator and Content Creator, PNS Belgium» · «Client service and bookings at a beauty salon; content and ad creatives for the salon and a logistics company.» (адміністрування — лише для салону, для логістики — лише креативи; сайтів там не робила)
  - «Education · GoIT» · «UX/UI Engineering with AI» · «2026–2027. Also Full Stack Development (2026–2027) and UI/UX Design (2026).»
  - «Languages» · «English: Upper-Intermediate (B2)» · «Ukrainian and Russian are native.»
  - OKVADA і Plantin у досвіді не показуємо: це проєкти, а не місця роботи (рішення Тетяни, 3 грудня 2026).
- 375: усе в одну колонку. 768: навички в одну колонку, досвід і освіта у дві. 1024 і 1440: навички в три, досвід у дві.

## 5. Заклик — `next`
- Компоненти: `StackCard tone="accent"`, `Button variant="secondary"`.
- Речення: «I'd love to hear about the role or project you have in mind.»
- Кнопка: «Get in touch» → сторінка «Контакти» (`/contact`).
- Стоїть під досвідом на всю ширину. 375: кнопка на всю ширину; від `md` — за шириною тексту.
