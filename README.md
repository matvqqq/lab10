# landing-bose

Фінальний проєкт лабораторної роботи №10 з курсу «Web-технології».

- **Варіант:** 3 — Bose
- **Методологія:** BEM + CSS Cascade Layers (`@layer`)
- **Стек:** Vite, Pug, SCSS, PostCSS, Autoprefixer
- **Макет:** [Bose — Figma](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6703-88)
- **Контрольні фрейми:** 320, 744 та 1260 px (копії наданих референсів лежать у `docs/reference/`).

## Запуск

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run images
```

## Структура сторінки та BEM-блоки

- `header` — логотип, телефон, checkbox-меню та меню-оверлей.
- `hero` — головне зображення, SVG-звукова хвиля та курсивний заголовок.
- `recommended` / `product-card` — три рекомендовані продукти з назвою, типом і ціною.
- `category-gallery` / `category-item` — асиметрична галерея категорій Bose.
- `why-bose` — заголовок, список переваг та пояснювальний текст.
- `contact` / `contact-form` / `contact-details` — форма та контактні дані.
- `footer-banner` — нижнє повноширинне фото.
- `button` — спільні стилі кнопок з hover та pressed станами.

## Архітектура стилів

```text
src/styles/
├── abstracts/      # SCSS-токени та міксини
├── reset/          # нормалізація браузерних стилів
├── base/           # базова типографіка та CSS custom properties
├── layout/         # адаптивна модульна CSS Grid-сітка
├── components/     # BEM-блоки сторінки
├── utilities/      # допоміжні класи
└── main.scss       # порядок підключення
```

Порядок шарів оголошений один раз на початку `main.scss`:

```scss
@layer reset, base, layout, components, utilities;
```

Кожен SCSS-partial генерує правила тільки у відповідному шарі. Пріоритет між шарами визначається порядком `@layer`, а не специфічністю селектора. Всі стилі компонентів використовують BEM-іменування.

## Модульна сітка

Використано mobile-first CSS Grid:

| Контрольна ширина | Колонки | Поля | Gutter |
| --- | ---: | ---: | ---: |
| 320 px | 2 | 20 px | 20 px |
| 744 px | 6 | 72 px | 24 px |
| 1260 px | 12 | 120 px | 24 px |

Максимальна ширина контенту — 1020 px. На планшеті картки рекомендованого розділу розташовуються по центру в 4-колонковому блоці; на десктопі — по 4 колонки кожна. Галерея категорій використовує чергування широких і вузьких карток.

## Адаптивність та доступність

- Контрольні ширини: 320 / 744 / 1260 px; між ними сітка плавно адаптується.
- Мобільне меню відкривається CSS-checkbox без JavaScript.
- Для іконок використано inline SVG та `currentColor`.
- Поля мають пов'язані `label`, типи, `autocomplete`, `required` та видимий focus-стан.
- Для телефону й email використано посилання `tel:` та `mailto:`.
- Hero-зображення має `fetchpriority="high"`; решта зображень завантажуються lazy.

## Важливо про ресурси та pixel-perfect

Надані скриншоти використано як візуальні референси. Витягнуті з них фрагменти фото додано до `src/assets/`, щоб проєкт був самодостатнім і повторював композицію макета. Це не замінює оригінальні експорти з Figma: для остаточної здачі потрібно замінити ці фрагменти на вихідні фото у високій роздільності, а також експортувати оригінальний логотип, іконки й точні шрифти. Після запуску слід виконати накладання через PerfectPixel у трьох ширинах і додати скриншоти результату.

## Перевірки перед здачею

- [ ] `npm install`, `npm run build`, `npm run preview` — без помилок.
- [ ] `npm run lint` — без помилок Stylelint та Prettier.
- [ ] Перевірити `dist/index.html`: немає власного JavaScript-коду; допускається лише Vite-модуль, який імпортує SCSS.
- [ ] Перевірити підтримку `@layer` командами `npx browserslist` та Can I Use.
- [ ] PerfectPixel: 320 / 744 / 1260 px, відхилення метрик не більше 5 px.
- [ ] W3C Validator: 0 помилок.
- [ ] PageSpeed Insights: Mobile і Desktop.
- [ ] Додати скриншоти перевірок та URL GitHub Pages після публікації.

## Публікація

У `vite.config.js` вже налаштовано `base: '/landing-bose/'` для GitHub Actions. Створіть GitHub-репозиторій `landing-bose`, запуште проєкт і ввімкніть GitHub Pages через workflow у `.github/workflows/`.
