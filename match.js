// Чисті функції зіставлення: назва моделі, розміри, стать. Їх же ганяють тести в Node
var ND_M = (function () {
  // слова, які не є назвою моделі
  const NOISE_RAW = ("herre dame barn junior jr unisex mens men womens women women's men's w m kids løpesko joggesko sko sneakers " +
    "støvler vintersko tursko fjellsko jakke bukse genser skallbukse skalljakke dunjakke boots shoe shoes jacket pants for til med og " +
    "and the svart hvit blå grå grønn rød black white blue grey gray green red jkt wmn " +
    // кольори: магазини пишуть їх у кінці назви без розділювача («Ubic Gtx 3l Jkt M Shadow Blue»)
    "navy olive sand beige brown brun gul yellow orange oransje pink rosa lilla purple burgundy khaki charcoal " +
    "ink ocean forest moss stone granite dusty dark deep night shadow grape leaf beauty quiet noir sort marine " +
    "turquoise teal coral mint crush bone cream ivory silver gold mustard rust plum wine cherry sky steel").split(" ");

  const norm = s => String(s || "").toLowerCase().replace(/[´`’']/g, "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9æøå½⅓⅔ ]+/g, " ").replace(/\s+/g, " ").trim();

  function num(v) {
    if (v == null) return null;
    const n = parseFloat(String(v).replace(/\s/g, "").replace(",-", "").replace(",", "."));
    return isFinite(n) && n > 0 ? n : null;
  }

  // 2) Слова моделі: без бренду, кольору, категорії
  function allTokens(p) {
    const b = norm(p.brand);
    // сезон «25/26» у назві XXL — не номер моделі; колір у дужках або після « - » відкидаємо
    let name = String(p.name).split(/\s[-–|]\s/)[0].split(",")[0].split("(")[0].replace(/\b\d{2}\/\d{2}\b/g, " ");
    let toks = norm(name).split(" ").filter(t => t && (t.length > 1 || /\d/.test(t) || !"mwu".includes(t))).filter(t => !NOISE.has(t));
    toks = toks.filter(t => !b.split(" ").includes(t));
    // колір із даних сторінки (JSON-LD color), якщо магазин його дає
    if (p.color) { const cw = norm(p.color).split(" "); toks = toks.filter(t => !cw.includes(t)); }
    // скорочення бренду в назві: TNF = The North Face, HH = Helly Hansen
    const ini = b.split(" ").map(x => x[0]).join("");
    if (ini.length > 1) toks = toks.filter(t => t !== ini);
    return toks;
  }
  function modelTokens(p) { return allTokens(p).slice(0, 4); }

  // 3) Розміри: «EU 44», «44½», «43 1/3», «42 2/3», «M»
  function shoeSize(s) {
    s = String(s).replace(/^eu\s*/i, "").replace(",", ".").trim();
    const frac = { "½": .5, "⅓": 1 / 3, "⅔": 2 / 3, "1/2": .5, "1/3": 1 / 3, "2/3": 2 / 3 };
    const m = s.match(/^(\d{2})(?:\.(\d+)|\s*(½|⅓|⅔|1\/2|1\/3|2\/3))?$/);
    if (!m) return null;
    return +m[1] + (m[2] ? parseFloat("0." + m[2]) : m[3] ? frac[m[3]] : 0);
  }
  function fits(item, prof) {
    if (!prof) return true;
    const sizes = item.sizes || [];
    if (!sizes.length) return false;
    const shoes = sizes.map(shoeSize).filter(v => v != null);
    if (shoes.length) {
      if (!prof.smin) return false;
      const lo = prof.smin - 0.34, hi = (prof.smax || prof.smin) + 0.34;
      return shoes.some(v => v >= lo && v <= hi);
    }
    const cl = (prof.cloth || []).map(c => String(c).toUpperCase());
    return cl.length ? sizes.some(z => cl.includes(String(z).toUpperCase().trim())) : false;
  }

  function sameModel(item, p, toks) {
    const t = norm(item.title), b = norm(p.brand);
    if (b && !norm(item.brand + " " + item.title).includes(b)) return false;
    const words = t.split(" ");
    // номер моделі має збігатися точно (Kayano 32 ≠ Kayano 20), решта слів просто мають бути в назві
    // номер моделі й короткі слова (X, GT, SS) — лише цілим словом: «Mach X 2» ≠ «Mach 2»
    if (!toks.every(k => /\d/.test(k) || k.length <= 2 ? words.includes(k) : t.includes(k))) return false;
    // зайві слова моделі в назві картки: «Quest Mono», «Clifton 10 Wide» — це вже інша річ.
    // Коротка назва (1-2 слова) зайвих слів не терпить, довша терпить одне
    const mine = allTokens(p).join(" ");
    const extra = allTokens({ brand: item.brand || p.brand, name: item.title }).filter(k => !mine.includes(k));
    // слова типу речі (top, jacket, vest) не рахуються як назва моделі: «Road SS Top» — це 2 слова моделі
    const named = toks.filter(k => !CAT_WORDS.has(k)).length;
    return extra.length <= (named >= 3 ? 1 : 0);
  }

  // тип речі: щоб «Oppdal Insulated Shell Jacket» не збігся з «Oppdal Insulated Shell Pants»
  const CATS = {
    jacket: "jacket jakke jkt coat kape parka anorak vest",
    pants: "pants pant bukse bukser trousers tights shorts skallbukse",
    top: "genser sweater hoodie fleece shirt skjorte tee top ls ss halfzip zip",
    shoe: "sko shoe shoes boot boots støvel støvler sneakers løpesko"
  };
  const CAT_WORDS = new Set(Object.values(CATS).join(" ").split(" ").map(norm));
  const GROUP_CAT = { jackets: "jacket", pants: "pants", tops: "top", sneakers: "shoe", shoes: "shoe", boots: "shoe" };
  function catOf(text) {
    const w = norm(text).split(" ");
    // норвезькі складні слова: skalljakke, dunjakke, turbukse, vintersko
    const SUF = { jakke: "jacket", jakker: "jacket", bukse: "pants", bukser: "pants", genser: "top", sko: "shoe", støvler: "shoe", støvel: "shoe" };
    for (const c in CATS) if (CATS[c].split(" ").map(norm).some(k => w.includes(k))) return c;
    for (const x of w) for (const suf in SUF) if (x.length > suf.length + 2 && x.endsWith(norm(suf))) return SUF[suf];
    return null;
  }
  function sameKind(item, p) {
    const a = catOf(p.name);
    const b = catOf(item.title) || GROUP_CAT[item.group] || null;
    return !a || !b || a === b;
  }

  function genderOf(p, prof) {
    const n = norm(p.name);
    if (/\b(dame|women|womens|w)\b/.test(n)) return "women";
    if (/\b(herre|men|mens|m)\b/.test(n)) return "men";
    return (prof && prof.g) || "men";
  }
  const NOISE = new Set(NOISE_RAW.map(norm));

  return { norm, num, allTokens, modelTokens, shoeSize, fits, sameModel, sameKind, catOf, genderOf, NOISE };
})();
if (typeof module !== 'undefined') module.exports = ND_M;
