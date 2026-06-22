# HANDOFF_NOTE.md — Milestone 2

## Что сделано
- В `locales.json` поле `flag` заменено на `country_code` (ISO 3166-1 alpha-2, нижний регистр)
- Сервер раздаёт статику из `public/`
- UI: таблица локалей с флагом (flag-icons CDN), кодом, языком, страной, валютой, TLD
- Поиск фильтрует по коду, стране, языку в реальном времени
- Тест обновлён: проверяет `country_code` вместо `flag`

## Контракт API не менялся
`GET /locales` — тот же URL, тот же JSON (изменено только имя поля: `flag` → `country_code`).

## Как запустить
```bash
node server.js          # http://localhost:3000
```

## Как проверить
```bash
node test-locales.mjs   # 3 теста
curl http://localhost:3000/locales          # JSON
curl http://localhost:3000/                 # index.html
curl http://localhost:3000/style.css        # CSS
curl http://localhost:3000/app.js           # JS
```

Открыть http://localhost:3000 в браузере — таблица с 27 локалями и флагами.
Ввести "Австралия" или "en" в поиск — фильтрация строк.
