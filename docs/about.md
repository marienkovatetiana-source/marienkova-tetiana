# Сторінка «Про мене»: опис

Затверджено 28 листопада 2026; того ж дня тексти відредаговано під нові умови і затверджено. Адреса `/about`. Мова сайту — англійська. Тексти нижче не змінювати без узгодження з Тетяною.

Точки: 375 / 768 / 1024 / 1440 (без префікса / `md:` / `lg:` / `xl:`). Шапка, футер, фон-сітка й ширина контенту — спільні, див. [layout.md](layout.md); у навігації активний пункт About, у футері є посилання на цю сторінку. Відстань між секціями й поява блоків при скролі — як на головній.

Оновлено 2 грудня 2026 за зауваженнями до портфоліо: біо, третя картка «Working with me», досвід таймлайном, англійська B2.

Порядок секцій: top → life → how → experience (із закликом `next` поруч).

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
- Компоненти: `Badge as="h2"`, список `ServiceCell` в одній рамці (таймлайн, новіше зверху).
- Назва: «Experience».
- Під списком кнопка `Button variant="secondary"` «Download resume (PDF)»: завантажує `public/Tetiana_Marienkova_UI_UX_Designer.pdf` (резюме під ATS, з телефоном; згода Тетяни, 4 грудня 2026). 375 — на всю ширину, від `md` — за шириною тексту.
- Записи (мітка · назва · опис):
  - «February 2026 – now» · «UX/UI Designer, VISEORI» · «Digital agency. I design interfaces and built the company's website.»
  - «April 2022 – January 2026» · «Salon Administrator and Content Creator, PNS Belgium» · «For the company's beauty salon: client reception and bookings, photo and video content planning and creation, social media and ad banners. For its logistics company: brand visuals, ad creatives, Google banners and print design.» (PNS Belgium має салон краси й логістичну компанію; адміністрування й соцмережі — лише для салону, для логістики — лише креативи; сайтів там не робила)
  - «Education» · «UI/UX Design» · «GoIT»
  - «Education» · «Full Stack Development» · «GoIT» (два курси окремо; «зараз навчаюсь» не пишемо)
  - OKVADA і Plantin у досвіді не показуємо: це проєкти, а не місця роботи (рішення Тетяни, 3 грудня 2026).
  - «Languages» · «English: Upper-Intermediate (B2)» · «Ukrainian and Russian are native.»
- 375: одна колонка. 768, 1024 і 1440: список ліворуч (половина ширини), праворуч заклик (розділ 5).

## 5. Заклик — `next`
- Компоненти: `StackCard tone="accent"`, `Button variant="secondary"`.
- Речення: «I'd love to hear about the role or project you have in mind.»
- Кнопка: «Get in touch» → сторінка «Контакти» (`/contact`).
- 375: під досвідом, кнопка на всю ширину. 768, 1024 і 1440: картка праворуч від досвіду, за висотою вмісту, кнопка за шириною тексту.
