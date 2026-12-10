# Gramática

Довідник португальської граматики для україномовних.

Це **довідник, а не курс і не тренажер**: знайти конструкцію → зрозуміти правило → порівняти PT-BR / PT-PT → перейти до пов'язаних тем.

## Що є в проєкті

- 356 тем у єдиному каталозі (кількість синхронізована з `CATALOG.length` на головній сторінці);
- окремі глибокі модулі для вже вичитаних тем;
- структурований fallback-шар, який не допускає 404 для тем каталогу;
- українські пояснення, португальські приклади та позначення варіантів;
- пошук за українськими, португальськими та англійськими назвами й аліасами;
- breadcrumbs, пов'язані теми, таблиці, responsive/mobile navigation;
- accessibility basics: skip-link, keyboard search, focus-visible, reduced motion;
- автоматичний content audit і CI quality gate.

## Архітектурний принцип

Контент є даними, незалежними від UI. Спеціалізовані модулі в `src/content/pages/` мають пріоритет. Для тем, які ще не пройшли окрему лінгвістичну вичитку, використовується `src/content/generated-pages.ts`.

Це **не маскує відсутність роботи**: fallback потрібен для цілісності навігації та тестування повного каталогу, а теми з fallback мають бути поступово замінені на фактологічно вичитані статті.

## Локальний запуск

Проєкт розрахований на запуск локально без зовнішньої бази даних: якщо `DATABASE_URL` не задано, сервер автоматично використовує вбудований PGLite. Локальна база живе в пам'яті процесу й скидається після перезапуску dev-сервера.

Потрібен Node.js із підтримкою сучасного ESM/TypeScript toolchain (рекомендовано актуальний LTS).

### Встановлення

```bash
npm install
```

### Режим розробки

Звичайний запуск:

```bash
npm run dev
```

Явно локальний режим, який прив'язує сервер тільки до localhost:

```bash
npm run dev:local
```

Після запуску відкрийте **http://localhost:8080**.

### Перевірка production-збірки локально
Production build:

```bash
npm run build
npm run preview:local
```

Після запуску preview відкрийте **http://localhost:8081**.

> Для локального запуску `DATABASE_URL` не потрібен. Не створюйте власний `.env` лише для запуску сайту, якщо вам не потрібні додаткові інтеграції.

### Корисні перевірки

```bash
npm run typecheck
npm run lint
npm test
npm run audit:content
```

Якщо потрібна повністю чиста установка:

```bash
rm -rf node_modules
npm ci
npm run dev:local
```

У PowerShell еквівалент для очищення залежностей:

```powershell
Remove-Item -Recurse -Force node_modules
npm ci
npm run dev:local
```

## Контент

Контент тем лежить у `src/content/pages/`. Каталог навігації — `src/content/catalog.ts`.

Перед релізною перевіркою корисно окремо запускати `npm run audit:content`: він перевіряє цілісність каталогу, page metadata, `related`-зв'язки та формує попередження для категоричних мовних тверджень і high-depth тем без явного поля прикладів/використань. Це статичний QA-шар; він не замінює лінгвістичну верифікацію джерелами.

## Локальна архітектура даних

Без `DATABASE_URL` використовується PGLite, а міграції з `migrations/*.sql` застосовуються автоматично. Якщо пізніше задати `DATABASE_URL`, застосунок переходить на PostgreSQL/Neon без зміни коду застосунку.
## QA

```bash
npm run typecheck
npm run lint
npm run audit:content
npm run qa:static
```

`audit:content` перевіряє:

- унікальність ID;
- покриття каталогу;
- наявність page provider для кожної теми;
- цілісність `related`;
- `ESSENTIAL_IDS` і `COMPARISON_IDS`.

CI запускає ті самі перевірки для кожного push / pull request.

## Структура

- `src/content/catalog.ts` — каталог тем і навігаційні ID;
- `src/content/pages/` — вичитані тематичні модулі;
- `src/content/generated-pages.ts` — безпечний coverage fallback;
- `src/content/load.ts` — завантаження сторінок;
- `src/components/` — presentation components;
- `scripts/content-audit.mjs` — структурний аудит;
- `AUDIT.md` — історичний аудит і зафіксовані проблеми/рішення;
- `docs/MASTER-GRAMMAR-AUDIT-2026-09-25.md` — canonical master map, architecture specification and current completeness audit.

## Принцип якості

Кількість сторінок не є головним KPI. Для довідника важливіші **фактична точність, природна українська, коректні PT-BR / PT-PT відмінності, приклади без вигаданих правил, цілісні перехресні посилання та передбачувана навігація**.
