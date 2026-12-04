# Сторінка «Контакти»: опис

Затверджено 28 листопада 2026. Адреса `/contact`. Мова сайту — англійська. Тексти нижче не змінювати без узгодження з Тетяною.

Точки: 375 / 768 / 1024 / 1440 (без префікса / `md:` / `lg:` / `xl:`). Шапка, футер, фон-сітка й ширина контенту — спільні, див. [layout.md](layout.md); у навігації активний пункт Contact, у футері є посилання на цю сторінку.

Порядок секцій: contact-intro → contact-channels → contact-form → contact-questions.

## 1. Заголовок — `contact-intro`
- h1 «Contact»; підзаголовок «Tell me about your project or just say hello. I reply within 24 hours.»
- Усі ширини: текст на всю ширину контенту.

## 2. Канали — `contact-channels`
- Пошта текстом (`mailto:`), кнопка «Copy email», LinkedIn, Telegram, GitHub. Behance тут немає. Кнопки резюме тут немає: вона дублювала Resume в шапці (рішення Тетяни, 4 грудня 2026). Це єдине місце зі способами зв'язку: у футері їх немає. Адреси — в `src/components/sections/links.ts`.
- «Copy email» копіює адресу й на 2 секунди показує «Copied».
- LinkedIn, Telegram і GitHub відкриваються в новій вкладці.
- 1024 і 1440: канали в рядок. 375 і 768: одне під одним, кнопка «Copy email» на всю ширину.

## 3. Форма — `contact-form`
- Назва (`Badge as="h2"`): «Or write to me here».
- Той самий `ContactForm`, що й на головній: тексти, перевірки й надсилання описані в [homepage.md](homepage.md), розділ «Заявка».
- 1024 і 1440: назва ліворуч, форма праворуч. 375 і 768: одна колонка.

## 4. Запитання — `contact-questions`
Додано 4 грудня 2026 (прохання Тетяни). Секція для замовників на фриланс, не для рекрутерів: знімає сумніви перед першим повідомленням. Тексти затверджені Тетяною 4 грудня 2026; відповіді про мови переписані за її уточненням: вона говорить англійською, українською й російською, а сайт може зробити будь-якою іншою мовою — переклад надсилає замовнику, і той перевіряє його природність з носієм.
- Назва (`Badge as="h2"`): «Before we start».
- Список `DisclosureRow`: кожне запитання відкривається окремо.
- Розкладка як у форми: 1024 і 1440 — назва ліворуч, список праворуч; 375 і 768 — одна колонка.
- Порядок (за Тетяною): питання про мову сайту — одне з найважливіших, тому воно вгорі; про мови, якими вона говорить, — останнє.
- Запитання й відповіді:
  - «What should I include in my first message?» — «A few lines are enough: what your business does, why you need a website, a link to your current site if you have one, and when you would like to launch.»
  - «Can my website be in another language?» — «Yes, I can build it in any other language. I send you the translation to review, and you check with a native speaker that it sounds natural.»
  - «Can I get in touch if I don’t have a brief yet?» — «Yes. Describe the task in your own words. That is enough to see where to start, and I’ll ask about the rest.»
  - «Can I hire you for design only?» — «Yes. I can do the design in Figma only: user flows, wireframes, screens for desktop and mobile, and the components behind them. Or I can take on the whole website, from design to code and launch.»
  - «Can you improve a website I already have?» — «Yes. I can start with a UX audit to find what gets in a visitor’s way. Then we decide whether to fix those places or redesign the site.»
  - «How do you estimate the cost and timeline?» — «It depends on the number of pages and languages, the features you need, such as forms or online booking, and how ready your texts and photos are. Once these are clear, I send you an estimate before the work starts.»
  - «What if my texts and photos aren’t ready?» — «You can still get in touch. I can help plan what each page needs to say and which photos it calls for. Keep in mind that the timeline depends on when the content is ready.»
  - «Can we work remotely, and which languages do you speak?» — «Yes. I’m based in Kaunas and work remotely worldwide. I speak English, Ukrainian and Russian, and you can follow the progress on a live page.»
