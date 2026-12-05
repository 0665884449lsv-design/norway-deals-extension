// Тексти плашки і вікна розширення, 6 мов сайту
var ND_T = {
  nb: { watch: "Følg prisen", head: "Billigere i din størrelse", headAny: "Billigere på Norway Deals", save: "spar {n} kr", go: "Se tilbudet", close: "Lukk",
        pTitle: "Dine størrelser", pG: "Hvem", men: "Herre", women: "Dame", pShoe: "Skostørrelse", pCloth: "Klesstørrelse", pLang: "Språk",
        pSave: "Lagre", pSaved: "Lagret", pSync: "Hentet fra norwaydeals.no", pHint: "Åpne norwaydeals.no én gang, så hentes størrelsene dine automatisk.",
        pShops: "Virker på XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk og Boozt", pOpen: "Åpne Norway Deals" },
  uk: { watch: "Стежити за ціною", head: "Дешевше у твоєму розмірі", headAny: "Дешевше на Norway Deals", save: "економія {n} kr", go: "Дивитись", close: "Закрити",
        pTitle: "Твої розміри", pG: "Хто", men: "Чоловік", women: "Жінка", pShoe: "Розмір взуття", pCloth: "Розмір одягу", pLang: "Мова",
        pSave: "Зберегти", pSaved: "Збережено", pSync: "Взято з norwaydeals.no", pHint: "Відкрий norwaydeals.no один раз, і розміри підтягнуться самі.",
        pShops: "Працює на XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk і Boozt", pOpen: "Відкрити Norway Deals" },
  en: { watch: "Watch price", head: "Cheaper in your size", headAny: "Cheaper on Norway Deals", save: "save {n} kr", go: "See deal", close: "Close",
        pTitle: "Your sizes", pG: "Who", men: "Men", women: "Women", pShoe: "Shoe size", pCloth: "Clothing size", pLang: "Language",
        pSave: "Save", pSaved: "Saved", pSync: "Taken from norwaydeals.no", pHint: "Open norwaydeals.no once and your sizes are picked up automatically.",
        pShops: "Works on XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk and Boozt", pOpen: "Open Norway Deals" },
  ru: { watch: "Следить за ценой", head: "Дешевле в твоём размере", headAny: "Дешевле на Norway Deals", save: "экономия {n} kr", go: "Смотреть", close: "Закрыть",
        pTitle: "Твои размеры", pG: "Кто", men: "Мужчина", women: "Женщина", pShoe: "Размер обуви", pCloth: "Размер одежды", pLang: "Язык",
        pSave: "Сохранить", pSaved: "Сохранено", pSync: "Взято с norwaydeals.no", pHint: "Открой norwaydeals.no один раз, и размеры подтянутся сами.",
        pShops: "Работает на XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk и Boozt", pOpen: "Открыть Norway Deals" },
  pl: { watch: "Śledź cenę", head: "Taniej w Twoim rozmiarze", headAny: "Taniej na Norway Deals", save: "oszczędzasz {n} kr", go: "Zobacz", close: "Zamknij",
        pTitle: "Twoje rozmiary", pG: "Kto", men: "Mężczyzna", women: "Kobieta", pShoe: "Rozmiar butów", pCloth: "Rozmiar ubrań", pLang: "Język",
        pSave: "Zapisz", pSaved: "Zapisano", pSync: "Pobrane z norwaydeals.no", pHint: "Otwórz norwaydeals.no raz, a rozmiary pobiorą się same.",
        pShops: "Działa na XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk i Boozt", pOpen: "Otwórz Norway Deals" },
  ar: { watch: "تابع السعر", head: "أرخص بمقاسك", headAny: "أرخص على Norway Deals", save: "توفير {n} kr", go: "عرض", close: "إغلاق",
        pTitle: "مقاساتك", pG: "لمن", men: "رجال", women: "نساء", pShoe: "مقاس الحذاء", pCloth: "مقاس الملابس", pLang: "اللغة",
        pSave: "حفظ", pSaved: "تم الحفظ", pSync: "مأخوذة من norwaydeals.no", pHint: "افتح norwaydeals.no مرة واحدة وستُؤخذ مقاساتك تلقائيًا.",
        pShops: "يعمل على XXL و Fjellsport و Outnorth و Sport 1 و Sport Outlet و Løpeshop و Bull Ski Kajakk و Boozt", pOpen: "افتح Norway Deals" }
};
function ndLang(l) { return ND_T[l] ? l : "nb"; }
function ndT(l, k, n) { var s = (ND_T[ndLang(l)] || ND_T.nb)[k] || ND_T.nb[k]; return n == null ? s : s.replace("{n}", n); }
