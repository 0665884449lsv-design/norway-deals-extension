# Firefox: як опублікувати на addons.mozilla.org

Усе робить Сергій сам (акаунт, пароль, 2FA). Claude нічого не надсилає.
Файл: `dist/norway-deals-firefox-0.3.5.zip` (`python3 build.py`). Тексти — `store/STORE.md`, розділ AMO.

## 1. Акаунт (один раз)
1. Відкрий https://addons.mozilla.org/developers/ → **Log in / Register**.
2. Створи **Mozilla account** (пошта 0665884449lsv@gmail.com або hei@norwaydeals.no), підтверди лист.
3. Увімкни **двофакторну перевірку** (Mozilla account → Security → Two-step authentication). Без неї AMO не дасть надіслати розширення.
4. На сторінці розробника прийми **Developer Agreement** (умови для авторів).
5. Профіль: **Display name** — `Norway Deals`.

## 2. Надіслати розширення
1. **Submit a New Add-on** → **On this site** (розширення буде в каталозі AMO).
2. **Upload** → `norway-deals-firefox-0.3.5.zip`. Платформи: ☑ Firefox ☑ Firefox for Android.
3. Перевірка файлу (validation). Попередження (warnings) — нормально, помилки (errors) — надішли мені скрін.
   Можливе попередження: `data_collection_permissions` працює з Firefox 140 (Android 142), а в нас мінімум 128. Це не помилка: старіші Firefox просто не покажуть окремого запиту згоди.
4. **Source code:** «Do you need to submit source code?» → **No** (код не мінімізований і не збирається).
5. **Describe add-on:** назва підтягнеться з zip. Summary, Description, Category (Shopping), Support email, Homepage — зі `store/STORE.md`.
   Мова за замовчуванням — норвезька (бокмол); англійську додай через **Manage translations / Add a locale**.
6. **License:** All Rights Reserved (Рекомендую: код наш, відкритий лише для перегляду).
7. **Privacy policy:** ☑ This add-on has a privacy policy → встав норвезький текст із PRIVACY.md.
8. **Notes to Reviewer:** текст зі `store/STORE.md`.
9. **Submit Version** — тисне Сергій.

## 3. Після
- Автоматична перевірка — хвилини, ручна — від днів до тижнів. Лист прийде на пошту акаунта.
- Після схвалення — скріншоти (`store/screenshots/`, ті самі nb/en) у **Edit Product Page → Images**.
- Нова версія: підняти `version` у manifest.json → `python3 build.py` → AMO **Upload New Version**.
