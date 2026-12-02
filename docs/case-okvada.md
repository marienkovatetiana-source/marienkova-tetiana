# Сторінка кейсу OKVADA — рішення

Створено 2 грудня 2026 за шаблоном Plantin ([case-plantin.md](case-plantin.md)) і головним планом (крок 2). Сторінка: `/work/okvada`, файли в `src/components/sections/case/okvada/`, дані в `src/data/cases/okvada/`, картинки в `public/cases/okvada/`. Нових компонентів системи й токенів немає; повторно використано `CaseContents`, `CaseCells`, `CaseContact`, `DeviceScene`, `StepCard`, `StackCard`, `WorkCard`.

## Структура
Hero (ноутбук і телефон з Home) → ліва липка картка (Client, Industry, Year, Role, Platform, Languages, Deliverables, посилання, зміст) → праворуч:
- 01 Overview.
- 02 Challenge — 5 карток стосом (довіра раніше за ціну; дві аудиторії; список вакансій — суцільний текст; один короткий шлях до зв'язку; дві мови).
- 03 Process — Research, User flow, Wireframes, UI (кадри з Figma), Code (Night з `tokens.css`).
- 04 Decisions — три рішення (сторінка для водіїв замість списку вакансій; довіра, а не калькулятор; токени й мало руху) і блок «Checked with people» (інтерв'ю й тест, без подробиць).
- 05 Solution — сцени «The driver page» (прокрутка Careers), «Getting in touch» (форма: порожня → помилки → заповнена → thank-you), «In English and German» (Careers EN і DE поруч).
- 06 UI Kit & accessibility — 6 кольорів, шрифти, кнопка, поле, стани Lead form, блок Result (Lighthouse), Accessibility (4 клітинки).
- 07 Next steps — WordPress, справжнє надсилання форми, аналітика після згоди на cookie (з `okvada-build-plan.md`). Рішення Тетяни 2 грудня 2026: у кейсах, крім Plantin, цей блок лишається.
→ Night-блок → Next project (VISEORI, веде на `/#work`) → Contact.

## Рішення і факти (зі слів Тетяни, 2 грудня 2026)
- Інтерв'ю й тест були, усно; нотатків немає. У кейсі лише факт, що вони були; кількість людей, питань і результатів не пишемо. У Figma `Interviews — SIMULATED` і `Personas` — застарілі позначки, на сайті кейсу їх не показуємо.
- Рішення «сторінка для водіїв» — Тетяни: список вакансій як на HeadHunter стає суцільним текстом, сторінка з картками закриває питання водія, одразу є кнопка зв'язку з менеджером.
- «60+ тягачів» — актуальний факт (у Overview).
- Німецька версія перевірена носієм (Тетяна, 2 грудня 2026). У кейсі: «Languages: English, German», блок EN/DE і підпис про перевірку.
- Усі фото на живому сайті замінені, показ дозволений OKVADA. Кадри ззовні знято з живого сайту 2 грудня 2026 після заміни фото.
- Форма на сайті OKVADA — демо, нічого не надсилає; про це написано в підписі сцени й у Next steps.

## Lighthouse живого сайту (2 грудня 2026, `lighthouse` через npx, Chrome headless)
| Сторінка | Пристрій | Perf | A11y | BP | SEO |
|---|---|---|---|---|---|
| Home | mobile | 99 | 100 | 100 | 100 |
| Home | desktop | 100 | 97 | 100 | 100 |
| Careers | mobile | 99 | 100 | 100 | 100 |
| Careers | desktop | 100 | 100 | 100 | 100 |
LCP на mobile 2,1 с, CLS 0. Home desktop: одне зауваження `color-contrast` (елемент не з'ясовано). Це відкрито, у кейсі так і написано.

## Як знімалися кадри
- Скрипт puppeteer-core (з кешу npx Lighthouse) і Chrome: cookie-банер закрито через `localStorage` (`okvada-consent`), повні сторінки 1440 і 375 (dpr 2, у webp 600 px завширшки через ліміт висоти webp), форма на 1440×900 і 375×812 (dpr 2). Точки кліків — центр кнопки Send message у % вікна (`formMotion` у `scenes.ts`).
- Стопи прокрутки — верхи секцій із DOM живого сайту (`home-stops.json`, `careers-stops.json`).
- Кадри Figma (файл `06ISviKP4JoWAxecNOgJUb`): Customer Journey Maps `87:23269`, Sitemap `12:360`, wireframe Careers `266:10429` (верх), UI Careers What we offer `100:6438`, Lead form `102:1408`, Button `59:80` (нижній ряд), Field `59:191` (верхній ряд). Шрифт Barlow на UI Kit — кадр із живого сайту.

## Відкрите (TODO)
- Блок «Interviews and testing» (2 грудня 2026, за відповідями Тетяни): тест віддалений, за задачами (що потрібно для роботи; віза й переїзд; як відгукнутися), знахідка — забагато тексту, знахідка конкретизована на блоці віз (текст про візу й переїзд був задовгий), зміна — спростила текст і зробила з візи окрему секцію «Visa & relocation» з короткими кроками (рішення Тетяни, 2 грудня 2026). Тест проходив у дружньому форматі з колегами-водіями; цього в кейсі не пишемо, як і кількість людей. Конкретніше (який блок, яка відповідь) за бажанням додати в `OkvadaDecisions.tsx`.
- Підзаголовок hero: «A website for a road freight company that wins the trust of business clients and recruits drivers, in English and German» (2 грудня 2026; перша версія, про відповіді на питання водіїв, відхилена: сайт не лише про це).
- Lighthouse Home desktop (A11y 97): зауваження `color-contrast` у секції «What we carry» (`service-row`). З'ясовано 2 грудня 2026: це не помилка кольорів. Анімація появи (`card-open`, `animation-timeline: view()` у `home.css`) стартує з `opacity: 0.4`, Lighthouse читає рядки до прокрутки. Після появи opacity 1, кольори navy, teal-text і білий на navy проходять. Виправляти нічого, у кейсі так і написано.
- Next project (VISEORI) і «All work» ведуть на `/#work`, поки немає сторінки VISEORI.
- Блок Result: одне зауваження контрасту на Home desktop не виправлене.
- Адаптив перевірено на 375, 768 і 1024: горизонтального скролу немає. Реальні пристрої, Safari й `prefers-reduced-motion` не перевірялися.
- Storybook не запускався (компонентів системи не змінено).
- Hero-картинки високі (8159 і 13838 px), подаються без оптимізації, як у Plantin.
