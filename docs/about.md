# Сторінка «Про мене»: опис

Затверджено 28 листопада 2026; того ж дня тексти відредаговано під нові умови і затверджено. Адреса `/about`. Мова сайту — англійська. Тексти нижче не змінювати без узгодження з Тетяною.

Точки: 375 / 768 / 1024 / 1440 (без префікса / `md:` / `lg:` / `xl:`). Шапка, футер, фон-сітка й ширина контенту — спільні, див. [layout.md](layout.md); у навігації активний пункт About, у футері є посилання на цю сторінку. Відстань між секціями й поява блоків при скролі — як на головній.

Порядок секцій: top → life → how → experience (із закликом `next` поруч).

Головний читач — рекрутер. Біо й увесь текст від першої особи, звертання «you». Без шкал і переліків навичок; без слів unique, innovative, creative, key, passion, без «not only…, but also…» і переліків із трьох прикметників.

Фото — невеликі картки `PortraitCard` (4:5, плашка з підписом). Вони не клікабельні й на весь екран не відкриваються. У широких фото обрізаються боки так, щоб людина лишалась у кадрі.

## 1. Вступ — `top`
- Компоненти: `Badge`, h1, текст, `PortraitCard`.
- Badge: «About me». h1: «The person behind the screens».
- Біо (до 80 слів) трьома абзацами:
  - «I always wanted to be one of those IT people: give me a computer and something to draw, and I was happy.»
  - «Creating content in Belgium made me curious about how good websites are built. Web design hooked me, so I moved into UX/UI. Then screens alone weren't enough, and I started learning to code.»
  - «Today I design websites and code them myself, from my new home in Lithuania. It's also my favourite hobby.»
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
| New tasks are fine | If something is new to me, I learn it. |

- 375: одна колонка. 768: дві колонки, третя картка на всю ширину. 1024 і 1440: три в ряд.

## 4. Досвід — `experience`
- Компоненти: `Badge as="h2"`, текст.
- Назва: «Experience».
- Текст (2–4 речення, не як CV): «I'm a UX/UI Designer at VISEORI, a digital agency, where I've been designing interfaces since February 2026 and built the company's website. I've also built websites for OKVADA, a transport company, and for Plantin Beauty Studio, a nail studio. Before VISEORI I spent almost four years at PNS in Belgium, looking after website and marketing content and making visuals for digital platforms. I studied UI/UX design at GoIT, where I'm now taking the full stack course; my Ukrainian and Russian are native, and my English is intermediate.»
- 375: одна колонка. 768, 1024 і 1440: текст ліворуч (половина ширини), праворуч заклик (розділ 5).

## 5. Заклик — `next`
- Компоненти: `StackCard tone="accent"`, `Button variant="secondary"`.
- Речення: «I'd love to hear about the role or project you have in mind.»
- Кнопка: «Get in touch» → сторінка «Контакти» (`/contact`).
- 375: під досвідом, кнопка на всю ширину. 768, 1024 і 1440: картка праворуч від досвіду на всю його висоту, кнопка за шириною тексту.
