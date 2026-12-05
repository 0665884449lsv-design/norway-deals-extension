# Norway Deals для Chrome: «дешевше у твоєму розмірі»

Окремий проєкт, сайт і код Льоші не чіпає. Бере дані з публічного `https://norwaydeals.no/api/gfeed`.

## Що робить
На сторінці товару XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk або Boozt шукає ту саму модель на Norway Deals.
Якщо в іншому магазині вона дешевша щонайменше на 50 kr і 3 % саме в розмірі людини, справа внизу з'являється плашка
з ціною, магазином, економією і кнопкою на norwaydeals.no (`utm_source=chrome_ext`).

## Файли
- `manifest.json`: Manifest V3, доступ лише до norwaydeals.no і чотирьох магазинів
- `content.js`: читає товар зі сторінки (XXL окремо, інші через JSON-LD), показує плашку
- `match.js`: зіставлення моделі, типу речі (куртка ≠ штани), розміру, статі
- `background.js`: запит до API (кеш 10 хв)
- `sync.js`: на norwaydeals.no забирає розміри з профілю сайту
- `popup.*`: вікно розширення з розмірами, 6 мов
- `tests/match.test.js`: `node tests/match.test.js`

## Поставити собі для перевірки
1. Розпакуй zip у папку.
2. Chrome → `chrome://extensions` → увімкни «Режим розробника» (справа вгорі).
3. «Завантажити розпаковане» → вибери цю папку.
4. Відкрий norwaydeals.no один раз (підтягнуться розміри), потім будь-який товар на xxl.no.

## Публікація в Chrome Web Store
Zip без папки `tests`, у Developer Dashboard Олексія (роль Item manager): опис 6 мовами з `_locales`,
скріншоти 1280×800, посилання на політику приватності (текст у `PRIVACY.md`, треба викласти на сторінку).
