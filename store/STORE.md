# Тексти для Chrome Web Store і addons.mozilla.org (0.3.5)

Назви магазинів у текстах і на скріншотах НЕ згадуємо (рішення Сергія 05.12). Скріншоти — `store/screenshots/` (вигадані «Butikk A / B», малюнок замість фото). Перерисувати: `python3 store/make_screenshots.py store/screenshots` (потрібні Playwright і Chrome).

Політика приватності (URL): https://github.com/0665884449lsv-design/norway-deals-extension/blob/main/PRIVACY.md
Контакт: hei@norwaydeals.no · Сайт: https://norwaydeals.no

---

## Chrome Web Store → Store listing

**Назва і короткий опис** беруться з `_locales` у zip (міняти тут не можна):
- nb: «Norway Deals: billigere i din størrelse» / «Viser om samme vare finnes billigere i en annen norsk butikk, i din størrelse.»
- en: «Norway Deals: cheaper in your size» / «Shows when the same item is cheaper in another Norwegian store, in your size.»

**Category:** Shopping · **Language:** Norsk bokmål (головна), + English (Add localization)

### Description — nb (Norsk bokmål)
```
Norway Deals hjelper deg å finne samme klesplagg, sko eller turutstyr i din størrelse – uten å åpne ti faner.

Slik virker det
• Når du ser på en produktside i en norsk nettbutikk, sjekker utvidelsen om samme modell finnes i en annen norsk butikk på norwaydeals.no.
• Finnes den i din størrelse, ser du en liten boks nederst til høyre med pris og butikk. Ett trykk tar deg til tilbudet.
• Ingen treff? Trykk «Følg prisen», så kan Ånden på norwaydeals.no følge med på prisen for deg.

Dine størrelser
• Skriv inn kjønn, sko- og klesstørrelse i utvidelsen – eller åpne norwaydeals.no én gang, så hentes de automatisk.
• Størrelsene lagres bare i nettleseren din.

Personvern
• Ingen konto, ingen informasjonskapsler, ingen sporing, ingen salg av data.
• Utvidelsen leser bare merke, produktnavn og pris fra produktsiden og spør norwaydeals.no om samme vare.

Språk: norsk, engelsk, ukrainsk, polsk, russisk og arabisk.
```

### Description — en (English)
```
Norway Deals helps you find the same clothing, shoes or outdoor gear in your size – without opening ten tabs.

How it works
• When you look at a product page in a Norwegian online store, the extension checks norwaydeals.no for the same model in another Norwegian store.
• If it is available in your size, a small box appears in the bottom right corner with the price and the store. One click takes you to the deal.
• Nothing found? Tap “Watch price” and Ånden on norwaydeals.no can keep an eye on the price for you.

Your sizes
• Enter gender, shoe and clothing size in the extension – or open norwaydeals.no once and they are picked up automatically.
• Your sizes are stored only in your browser.

Privacy
• No account, no cookies, no tracking, no selling of data.
• The extension only reads the brand, product name and price from the product page and asks norwaydeals.no for the same item.

Languages: Norwegian, English, Ukrainian, Polish, Russian and Arabic.
```

**Graphic assets:** Store icon — `icons/icon128.png`. Screenshots (1280×800): `nb-1…3` у головну мову, `en-1…3` у English. Small promo tile 440×280: `nb-promo` / `en-promo`.

## Chrome Web Store → Privacy practices

**Single purpose:**
```
Shows whether the product the user is viewing in a Norwegian online store is available in the user's size in another Norwegian store listed on norwaydeals.no.
```

**Permission justification — storage:**
```
Stores the user's gender, shoe size, clothing size and language locally in the browser, so the extension can match products in the user's size.
```

**Host permission justification:**
```
norwaydeals.no: the extension sends a product search (brand, model, gender, size) to the public norwaydeals.no API and reads the user's saved sizes from the norwaydeals.no profile page. Store sites: a content script reads brand, product name and price from product pages on a fixed list of Norwegian clothing and outdoor stores and shows a small box when the same item is found. No other sites are accessed.
```

**Remote code:** No, I am not using remote code.

**Data usage** — позначити лише:
- ☑ Website content (назва товару, бренд, ціна зі сторінки)

і всі три пункти «I certify…» (не продаємо; не для іншої мети; не для кредитоспроможності).

**Privacy policy URL:** посилання вгорі файлу.

## Chrome Web Store → Distribution
Public · All regions · Free.

---

## addons.mozilla.org (AMO)

Ті самі описи (nb / en) і скріншоти. **Category:** Shopping. **Support email:** hei@norwaydeals.no. **Homepage:** https://norwaydeals.no

**Summary (≤250):**
- nb: `Viser om samme vare finnes i en annen norsk butikk, i din størrelse.`
- en: `Shows whether the same item is available in another Norwegian store, in your size.`

**Privacy policy:** вставити текст «Norsk» з PRIVACY.md.

**Notes to Reviewer:**
```
No build step, no minified or remote code: the zip contains the source as is (repo: https://github.com/0665884449lsv-design/norway-deals-extension).
How to test: 1) Click the toolbar icon and set e.g. Men, shoe size 44, clothing size L, Save. 2) Open any product page on https://www.xxl.no/ (e.g. a jacket). After a few seconds a small box appears in the bottom right: either a matching offer from another store, or a "Watch price" button that opens norwaydeals.no.
Data: brand, product name, gender and size are sent to the public API https://norwaydeals.no/api/gfeed to find the same item (declared as websiteContent). Sizes are stored in browser.storage.local only.
```
