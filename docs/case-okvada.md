# Сторінка кейсу OKVADA

Адреса `/work/okvada`. Секції спільні для всіх кейсів (див. [case-plantin.md](case-plantin.md)); тексти й дані в `src/data/cases/okvada/` та записі адмінки. Мови живого сайту: English і German.

## Структура
Hero (ноутбук і телефон з Home), картка проєкту зі змістом, далі Overview, Challenge, Process (Research, User flow, Wireframes, UI, Code), Decisions, Solution, UI Kit & accessibility; темний блок, Next project, Contact.

## Сцени
- «A driver's path»: Home, Careers, віза й переїзд, відгук у Telegram (зовнішній сервіс не натискається).
- «A client's path»: Home, Services, питання про оплату й страхування, форма (порожня, помилки, заповнена), thank-you. Форма на сайті демонстраційна.

## Lighthouse живого сайту
| Сторінка | Пристрій | Perf | A11y | BP | SEO |
|---|---|---|---|---|---|
| Home | mobile | 99 | 100 | 100 | 100 |
| Home | desktop | 100 | 97 | 100 | 100 |
| Careers | mobile | 99 | 100 | 100 | 100 |
| Careers | desktop | 100 | 100 | 100 | 100 |

LCP на mobile 2,1 с, CLS 0.

## Кадри
Повні сторінки 1440 і 375, webp 600 px завширшки; Chrome обмежує висоту знімка 16384 px, тому dpr підбирається під довжину сторінки. Точки кліків у `driver-path.json` і `client-path.json` (центр цілі у відсотках вікна), стопи прокрутки hero в `home-stops.json`.
