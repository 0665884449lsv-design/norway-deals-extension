# Norway Deals: розширення для Chrome і Firefox

Окремий проєкт, сайт і код бота не чіпає. Бере дані з публічного `https://norwaydeals.no/api/gfeed`.

## Що робить
На сторінці товару XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk або Boozt шукає ту саму модель на Norway Deals.
- Якщо в іншому магазині вона дешевша щонайменше на 50 kr і 3 % саме в розмірі людини, справа внизу з'являється плашка:
  ціна, магазин і кнопка на norwaydeals.no (`utm_source=chrome_ext`). Текст нейтральний: без слів «дешевше / економія» і без суми.
- Якщо такого нема — маленька кнопка «♡ Стежити» → `norwaydeals.no/?q=<адреса товару>&watch=1`.
  Поки сайт `watch=1` не знає, людина сама тисне «Зберегти – Джин стежитиме».

## Файли
- `manifest.json`: Manifest V3, доступ лише до norwaydeals.no і цих 8 магазинів, дозвіл `storage`
- `content.js`: читає товар зі сторінки (XXL окремо, інші через JSON-LD / meta), показує плашку або «Стежити»
- `match.js`: зіставлення моделі, типу речі (куртка ≠ штани), розміру, статі
- `background.js`: запит до API (кеш 10 хв)
- `sync.js`: на norwaydeals.no забирає розміри з профілю сайту
- `popup.*`, `i18n.js`: вікно розширення з розмірами, 6 мов
- `tests/match.test.js`: `node tests/match.test.js`
- `build.py`: `python3 build.py` → `dist/norway-deals-chrome-<v>.zip` і `dist/norway-deals-firefox-<v>.zip` (Firefox для ПК + Android)
- `store/`: тексти для магазинів розширень (`STORE.md`), інструкція Firefox (`FIREFOX.md`), скріншоти

## Поставити собі для перевірки
1. Розпакуй chrome-zip у папку.
2. Chrome → `chrome://extensions` → увімкни «Режим розробника» (справа вгорі).
3. «Завантажити розпаковане» → вибери цю папку.
4. Відкрий norwaydeals.no один раз (підтягнуться розміри), потім будь-який товар на xxl.no.

## Публікація
- **Chrome Web Store** — власний акаунт розробника Сергія (статус «не продавець»). Завантажити `norway-deals-chrome-<v>.zip`,
  тексти й відповіді про приватність — зі `store/STORE.md`, скріншоти 1280×800 — `store/screenshots/`.
  «Надіслати на перевірку» тисне Сергій.
- **Firefox (addons.mozilla.org)** — покроково в `store/FIREFOX.md`.
- Політика приватності — `PRIVACY.md` (репо публічне, посилання можна давати в магазинах).
- Нова версія: підняти `version` у manifest.json → `python3 build.py` → завантажити новий zip.
