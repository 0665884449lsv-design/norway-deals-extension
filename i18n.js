// Тексти плашки і вікна розширення, 6 мов сайту
var ND_T = {
  nb: { watch: "Følg prisen", head: "Også i din størrelse", headAny: "Også på Norway Deals", from: "fra", go: "Se tilbudet", close: "Lukk",
        pTitle: "Dine størrelser", pG: "Hvem", men: "Herre", women: "Dame", pShoe: "Skostørrelse", pCloth: "Klesstørrelse", pLang: "Språk",
        pSave: "Lagre", pSaved: "Lagret", pSync: "Hentet fra norwaydeals.no", pHint: "Åpne norwaydeals.no én gang, så hentes størrelsene dine automatisk.",
        pShops: "Virker på XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk og Boozt", pOpen: "Åpne Norway Deals" },
  uk: { watch: "Стежити за ціною", head: "Є у твоєму розмірі", headAny: "Є і на Norway Deals", from: "від", go: "Дивитись", close: "Закрити",
        pTitle: "Твої розміри", pG: "Хто", men: "Чоловік", women: "Жінка", pShoe: "Розмір взуття", pCloth: "Розмір одягу", pLang: "Мова",
        pSave: "Зберегти", pSaved: "Збережено", pSync: "Взято з norwaydeals.no", pHint: "Відкрий norwaydeals.no один раз, і розміри підтягнуться самі.",
        pShops: "Працює на XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk і Boozt", pOpen: "Відкрити Norway Deals" },
  en: { watch: "Watch price", head: "Also in your size", headAny: "Also on Norway Deals", from: "from", go: "See deal", close: "Close",
        pTitle: "Your sizes", pG: "Who", men: "Men", women: "Women", pShoe: "Shoe size", pCloth: "Clothing size", pLang: "Language",
        pSave: "Save", pSaved: "Saved", pSync: "Taken from norwaydeals.no", pHint: "Open norwaydeals.no once and your sizes are picked up automatically.",
        pShops: "Works on XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk and Boozt", pOpen: "Open Norway Deals" },
  ru: { watch: "Следить за ценой", head: "Есть в твоём размере", headAny: "Есть и на Norway Deals", from: "от", go: "Смотреть", close: "Закрыть",
        pTitle: "Твои размеры", pG: "Кто", men: "Мужчина", women: "Женщина", pShoe: "Размер обуви", pCloth: "Размер одежды", pLang: "Язык",
        pSave: "Сохранить", pSaved: "Сохранено", pSync: "Взято с norwaydeals.no", pHint: "Открой norwaydeals.no один раз, и размеры подтянутся сами.",
        pShops: "Работает на XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk и Boozt", pOpen: "Открыть Norway Deals" },
  pl: { watch: "Śledź cenę", head: "Też w Twoim rozmiarze", headAny: "Też na Norway Deals", from: "od", go: "Zobacz", close: "Zamknij",
        pTitle: "Twoje rozmiary", pG: "Kto", men: "Mężczyzna", women: "Kobieta", pShoe: "Rozmiar butów", pCloth: "Rozmiar ubrań", pLang: "Język",
        pSave: "Zapisz", pSaved: "Zapisano", pSync: "Pobrane z norwaydeals.no", pHint: "Otwórz norwaydeals.no raz, a rozmiary pobiorą się same.",
        pShops: "Działa na XXL, Fjellsport, Outnorth, Sport 1, Sport Outlet, Løpeshop, Bull Ski Kajakk i Boozt", pOpen: "Otwórz Norway Deals" },
  ar: { watch: "تابع السعر", head: "متوفر بمقاسك", headAny: "متوفر أيضًا على Norway Deals", from: "من", go: "عرض", close: "إغلاق",
        pTitle: "مقاساتك", pG: "لمن", men: "رجال", women: "نساء", pShoe: "مقاس الحذاء", pCloth: "مقاس الملابس", pLang: "اللغة",
        pSave: "حفظ", pSaved: "تم الحفظ", pSync: "مأخوذة من norwaydeals.no", pHint: "افتح norwaydeals.no مرة واحدة وستُؤخذ مقاساتك تلقائيًا.",
        pShops: "يعمل على XXL و Fjellsport و Outnorth و Sport 1 و Sport Outlet و Løpeshop و Bull Ski Kajakk و Boozt", pOpen: "افتح Norway Deals" }
};
function ndLang(l) { return ND_T[l] ? l : "nb"; }
function ndT(l, k, n) { var s = (ND_T[ndLang(l)] || ND_T.nb)[k] || ND_T.nb[k]; return n == null ? s : s.replace("{n}", n); }
