# Головна сторінка: опис

Оновлено 27 листопада 2026 (рішення заняття 7). Головний відвідувач — рекрутер, цільова дія — заявка через форму. Мова сайту — англійська. Тексти нижче не змінювати без узгодження.

Точки: 375 / 768 / 1024 / 1440. Між точками розкладка тягнеться; вище 1440 вміст у `max-w-page` по центру, фони секцій на всю ширину.

## 0. Навігація — `nav`
- Зміст: бренд (аватар, ім'я) → `#top`; пункти Work → `#work`, Process → `#process`, About → `#about`, Contact → `#contact`; кнопки LinkedIn (ghost) і Resume (PDF) (soft). Липка; ховається при скролі вниз, з'являється при скролі вгору.
- 375: бренд зліва, кнопка меню справа; меню поверх сторінки, сторінка під ним не прокручується; у меню пункти, Resume і LinkedIn.
- 768: як 375.
- 1024: пункти в рядок, LinkedIn і Resume праворуч (в один рядок вміщаються; нижче 1024 — кнопка меню).
- 1440: як 1024, вміст у фіксованій ширині.

## 1. Перший екран — `top`
- Зміст: роль «UI/UX Designer & Front-end Developer» (на екрані один раз); заголовок «I design and code websites for businesses starting from zero»; підзаголовок «From competitor research to live code, I build multi-page sites that turn a company's strengths into a clear user path.»; основна кнопка «Contact me about a role» → `#contact`, другорядна «Resume»; портрет.
- 375: текст, кнопки одна під одною на всю ширину, портрет під кнопками.
- 768: портрет під текстом, кнопки в ряд за шириною тексту.
- 1024: текст ліворуч, портрет праворуч.
- 1440: як 1024.
- `id="top"` стоїть на секції hero.
- Роль стоїть у Badge над заголовком; на плашці портрета лише ім'я.
- Роль переноситься між ролями («UI/UX Designer» / «& Front-end Developer»), слова не розриваються.

## 2. Обрані роботи — `work`
- Зміст: «Selected work»; картки OKVADA «Corporate website for a transport company», VISEORI «Project for a digital agency», Plantin Beauty Studio «Multi-page website for a nail studio»; кнопка «All work». Заповнювач до тижнів 5–6.
- 375: картки одна під одною, обкладинка над текстом, «All work» на всю ширину.
- 768: як 375, «All work» за шириною тексту.
- 1024: великі картки одна під одною, обкладинка й текст поруч (`WorkCard layout="wide"`, обкладинка 2/3 ширини).
- 1440: як 1024.

## 3. How I work — `process`
- Зміст: «How I work»; текст: «From research to a live site, I build your website myself. I start with competitor analysis to understand the market. Then I map the user flow down to the details, so everything is at hand and nobody searches the site for the right button. Wireframes let you test the interface midway, without getting distracted by pretty pictures. Coding the design myself means the Figma file fully matches the live site.»; рядок інструментів: Figma, HTML, CSS, JavaScript, Git & GitHub, Webflow, Framer, Claude Code.
- 375: текст на всю ширину; інструменти переносяться цілими назвами на 2–3 рядки.
- 768: ширина тексту обмежена (2/3, з 1024 — половина); інструменти в один рядок простим приглушеним текстом.
- 1024: як 768.
- 1440: як 768.

## 4. Відгуки — `reviews`
- Зміст: «Client reviews»; три картки відгуків (заглушки, перед публікацією замінити справжніми або прибрати); кнопка «Contact me about a role» → `#contact` (другорядна).
- 375 / 768 / 1024 / 1440: поведінку визначимо під час реалізації (зараз у коді три в ряд з `md`).

## 5. Про мене — `about`
- Зміст: «About me»; короткий абзац-заглушка (текст буде пізніше). Фото і «More about me» поки не додаємо.
- 375: текст на всю ширину.
- 768: як 375, ширина тексту обмежена.
- 1024 і 1440: як 768, текст під міткою, на половину ширини.

## 6. Заявка — `contact`
- Зміст: заголовок «Tell me about the role»; форма Name, Email, Message (лічильник «0 / 1000» у підказці поля, оновлюється під час набору); кнопка «Send message to Tetiana»; під нею «I'll reply within 24 hours.»
- Перевірки виконує серверна функція (Server Action); пробіли на краях ігноруються. Під час набору помилки не з'являються.
- Після помилки над формою зведення «Check the form»: кожна помилка — посилання на своє поле; фокус переходить на зведення.
- Захист від ботів: приховане поле-пастка («Leave this field empty»); якщо воно заповнене, відповідь як на успіх, але нічого не відбувається.
- Листи поки не надсилаються (TODO), тому стан збою ще не зроблений.
- 375: заголовок, форма в одну колонку, поля й кнопка на всю ширину.
- 768: одна колонка, ширина форми обмежена.
- 1024: заголовок ліворуч, форма праворуч, вирівняні по верху.
- 1440: як 1024.

Тексти форми:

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

Поведінка форми: помилка під своїм полем текстом з іконкою; введене не зникає після помилки і збою; поки йде надсилання, повторне натискання не відправляє форму (кнопка через `aria-disabled`, повтор блокується в обробнику).

## 7. Футер — `footer`
- Зміст: ім'я, © 2026, Email, LinkedIn, Telegram, кнопка «↑ Back to top» → `#top`. Кнопка стоїть тільки у футері, не плаває.
- 375: усе одне під одним.
- 768: як 375.
- 1024: в один рядок.
- 1440: в один рядок.

## Загальне
- Кнопки за шириною тексту, крім основних кнопок на 375 (на всю ширину).
- Анімація: проста поява блоків (проявлення й невеликий підйом).
- Ширина текстових блоків обмежена комфортною довжиною рядка, вирівнювання по лівому краю.

## Компоненти: що є і чого бракує

| Секція | Компоненти системи | Чого бракує |
|---|---|---|
| nav | Header, Navigation, Button | — |
| top | Badge, Button, PortraitCard | — |
| work | Badge, WorkCard, Button | — |
| process | Badge | — |
| reviews | Badge, ReviewCard, Button | — |
| about | Badge | — |
| contact | Badge, FormField, Button | повідомлення про збій (разом із надсиланням) |
| footer | Button | — |

Якщо елемента немає в системі, не вигадувати: перелічити й запитати (CLAUDE.md).

## Посилання на ще не створене
- Resume і LinkedIn поки `#`.
- Картки робіт і «All work» ведуть на `#work`: сторінок кейсів і «Роботи» ще немає (тижні 5–6).
- Адреси Email і Telegram, пошта для `mailto:` у збої форми — TODO.

## Відкриті питання (вирішимо під час реалізації)
1. Поведінка «Відгуків» на всіх ширинах (зараз три в ряд з `md`).
2. Блок «Що я роблю» з плану (три напрями) в описі тижня 4 відсутній: додати чи прибрати.
3. Куди надсилається форма.
