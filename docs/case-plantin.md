# Сторінка кейсу Plantin Beauty Studio

Адреса `/work/plantin-beauty`. Ніша в тексті: «beauty studio» (нігті, вії й брови, обличчя й тіло, перманентний макіяж, академія).

## Файли
Усі кейси малює один набір секцій у `src/components/sections/case/`: `CasePage.tsx` збирає сторінку з `CaseHero`, `CaseBody` (`CaseSidebar` зі змістом `CaseContents`, `CaseOverview`, `CaseChallenge`, `CaseProcess`, `CaseDecisions`, `CaseSolution`, `CaseUiKit`), `CaseNight`, `CaseNext` і `CaseContact`. Сцени: `DeviceScene.tsx` і `sceneMotion.ts`.

Слова кожного кейсу (Overview, Challenge, Process, Decisions, Solution, UI Kit) пишуться в адмінці Keystatic: блоки в тексті запису `src/content/work/<кейс>.mdoc`, схема блоків `caseBlocks` у `keystatic.config.ts`. Сторінка читає їх через `src/lib/caseSections.ts`; картинки блоків лежать у `public/images/work/<кейс>/`.

У `src/data/cases/<кейс>/`:
- `index.ts`: hero, картка проєкту, цитата темного блоку;
- `solution.ts`: екрани сцен Solution за порядком (кількість збігається з підписами в адмінці);
- `scenes.ts`: картинки й час сцен (поруч JSON з точками); спільний таймінг кліків у `src/data/cases/flow.ts`.

Реєстр `src/data/cases/registry.ts` каже, які адреси мають повну сторінку кейсу; усі їх малює `src/app/(site)/work/[slug]/page.tsx`. Склад даних описаний у `src/data/cases/types.ts`.

Блоки йдуть у тому порядку, в якому стоять у тексті запису, а номери в бейджах і пункти змісту рахуються за місцем блока. Блок, якого в тексті немає, пропускається.

## Сцени
1. Hero, Home: прокрутка, прив'язана до блоків (desktop і mobile зупиняються на тих самих секціях).
2. «Choosing a treatment»: шлях кліків по Nails усередині сайту (вкладки, фото, FAQ, Salon policy). Сторонні сервіси (Book now, WhatsApp) не натискаються.
3. «Buying the online course»: Academy, checkout, оплата, thank-you.

Кадри зняті з живого сайту; курсор (desktop) і дотик (mobile) натискають у реальні місця кнопок. Анімації: Web Animations API, пауза кліком по екранах (для клавіатури є прихована кнопка з `aria-pressed`), запуск через IntersectionObserver. При `prefers-reduced-motion` сцени стоять на першому кадрі.

## Адаптив
1024 і 1440: дві колонки з липкою карткою. 768: одна колонка, картка після hero, зміст схований, Process у дві колонки. 375: усе в одну колонку, у сценах лишається телефон (`aspect-phone`).

## Доступність
Контраст тексту за WCAG AA, видимий фокус на посиланнях, кнопках і картках, описані alt для перших кадрів сцен і кадрів Process та UI Kit.
