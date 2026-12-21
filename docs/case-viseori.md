# Сторінка кейсу VISEORI

Адреса `/work/viseori`. Секції спільні для всіх кейсів (див. [case-plantin.md](case-plantin.md)); тексти й дані в `src/data/cases/viseori/` та записі адмінки. Мови сайту: English і Russian.

## Структура
Hero (колесо послуг і прокрутка), картка проєкту зі змістом, далі Overview, Challenge, Process (Structure, User flow, Wireframes, UI, Code), Decisions, Solution, UI Kit & accessibility; темний блок, Next project, Contact.

## Сцени
- Hero: наведення на сегменти колеса, потім прокрутка Home.
- «From a service to a request»: Services, рекламна послуга, пакети, форма, thank-you (форма демонстраційна).
- «Case studies, then the team»: Cases, фільтр, кейс, наступний кейс, About.
- «Reviews without company names»: нерухомий кадр блоку відгуків (результати показані без назв компаній, щоб не розкривати дані клієнтів).

Кадри зняті з живого сайту; поля `hover`, `onHover`, `weight`, `scroll` описані в `paths.json` і `src/data/cases/flow.ts`.

Частина контенту на сайті VISEORI демонстраційна, цифри сайту не подаються як результати.

## Lighthouse живого сайту
Performance, Best Practices, SEO: 100; Accessibility: 100 (Services desktop: 96). LCP не більше 1,2 с. На 320 px горизонтального прокручування немає, основний текст 16 px.
