// node tests/match.test.js — перевірка зіставлення на справжніх даних із магазинів і norwaydeals.no (05.12)
const assert = require("assert");
const M = require("../match.js");
let n = 0;
const t = (name, fn) => { fn(); n++; console.log("ok", name); };

const xxl = { brand: "Asics", name: "GEL-Kayano 32, løpesko, herre - Blå", price: 2299 };
const fjs = { brand: "Asics", name: "Asics Women´s Gt-2000 15 GORE-TEX Dark Aubergine/black", price: 1900 };
const hoka = { brand: "Hoka", name: "HOKA M CLIFTON 10", price: 1799 };

t("модель XXL без категорії й кольору", () => assert.deepStrictEqual(M.modelTokens(xxl), ["gel", "kayano", "32"]));
t("модель Fjellsport без бренду й статі", () => assert.deepStrictEqual(M.modelTokens(fjs).slice(0, 3), ["gt", "2000", "15"]));
t("Hoka: M і бренд викинуто", () => assert.deepStrictEqual(M.modelTokens(hoka), ["clifton", "10"]));

t("номер моделі точний: 32 ≠ 20", () => {
  const toks = M.modelTokens(xxl);
  assert.ok(M.sameModel({ title: "ASICS Gel-Kayano 32", brand: "ASICS" }, xxl, toks));
  assert.ok(!M.sameModel({ title: "ASICS GEL-KAYANO 20 - WHITE", brand: "ASICS" }, xxl, toks));
  assert.ok(!M.sameModel({ title: "Asics Gel-Kayano 33 | Herre", brand: "Asics" }, xxl, toks));
});
t("Clifton 10 Wide теж Clifton 10, Clifton 9 ні", () => {
  const toks = M.modelTokens(hoka);
  assert.ok(M.sameModel({ title: "Hoka Clifton 10 Herre (WHITE / WHITE)", brand: "Hoka" }, hoka, toks));
  assert.ok(!M.sameModel({ title: "Hoka Clifton 9 GTX Mens", brand: "Hoka" }, hoka, toks));
});

t("розміри взуття всіх форматів", () => {
  assert.strictEqual(M.shoeSize("EU 44"), 44);
  assert.strictEqual(M.shoeSize("44½"), 44.5);
  assert.ok(Math.abs(M.shoeSize("43 1/3") - 43.333) < 0.01);
  assert.ok(Math.abs(M.shoeSize("42 2/3") - 42.667) < 0.01);
  assert.strictEqual(M.shoeSize("37.5"), 37.5);
  assert.strictEqual(M.shoeSize("M"), null);
});
t("розмір 44: 44 так, 43⅓ і 44⅔ майже так, 44½ ні", () => {
  const p = { smin: 44, smax: 44, cloth: ["M"] };
  assert.ok(M.fits({ sizes: ["EU 44"] }, p));
  assert.ok(M.fits({ sizes: ["43 2/3"] }, p));
  assert.ok(!M.fits({ sizes: ["44½"] }, p));
  assert.ok(!M.fits({ sizes: ["37", "38"] }, p));
  assert.ok(!M.fits({ sizes: [] }, p));
});
t("одяг за літерою", () => {
  assert.ok(M.fits({ sizes: ["S", "M"] }, { cloth: ["M"] }));
  assert.ok(!M.fits({ sizes: ["XL"] }, { cloth: ["M"] }));
});
t("стать із назви", () => {
  assert.strictEqual(M.genderOf(fjs, { g: "men" }), "women");
  assert.strictEqual(M.genderOf(xxl, { g: "women" }), "men");
  assert.strictEqual(M.genderOf({ name: "Fujispeed 4" }, { g: "women" }), "women");
});
t("куртка не збігається зі штанами тієї ж серії", () => {
  const p = { brand: "BERGANS", name: "Oppdal Insulated Shell Jacket Women", price: 3199 };
  const toks = M.modelTokens(p);
  const pants = { title: "Bergans Oppdal Insulated Shell Pants Women", brand: "Bergans", group: "pants" };
  const jkt = { title: "Bergans Oppdal Insulated Shell Jacket Women (Mint Crush)", brand: "Bergans", group: "jackets" };
  assert.ok(M.sameModel(pants, p, toks) && !M.sameKind(pants, p));
  assert.ok(M.sameModel(jkt, p, toks) && M.sameKind(jkt, p));
  assert.ok(M.sameKind({ title: "Bergans Oppdal Insulated W Jkt" }, p));
});
t("тип зі складних норвезьких слів", () => {
  assert.strictEqual(M.catOf("Betula GTX OE Jacket, skalljakke"), "jacket");
  assert.strictEqual(M.catOf("Trollfjellet turbukse"), "pants");
  assert.strictEqual(M.catOf("Vinterstøvler herre"), "shoe");
  assert.strictEqual(M.catOf("Merino ull lue"), null);
});
t("сезон і скорочення бренду викинуто", () => {
  assert.deepStrictEqual(M.modelTokens({ brand: "Mammut", name: "Alpine Jacket Stoney HS Thermo Hooded 25/26, skijakke - Grønn" }), ["alpine", "stoney", "hs", "thermo"]);
  assert.deepStrictEqual(M.modelTokens({ brand: "The North Face", name: "TNF Quest Jacket, skalljakke, herre - Svart" }), ["quest"]);
});
t("зайві слова моделі: Quest Mono і Clifton 10 Wide — інші речі", () => {
  const tnf = { brand: "The North Face", name: "TNF Quest Jacket, skalljakke, herre - Svart", price: 1299 };
  assert.ok(!M.sameModel({ title: "The North Face M QUEST MONO JACKET - Utejakke", brand: "The North Face" }, tnf, M.modelTokens(tnf)));
  assert.ok(M.sameModel({ title: "The North Face Quest Jacket (TNF Black)", brand: "The North Face" }, tnf, M.modelTokens(tnf)));
  assert.ok(!M.sameModel({ title: "HOKA M CLIFTON 10 WIDE", brand: "Hoka" }, hoka, M.modelTokens(hoka)));
  const nim = { brand: "Asics", name: "GEL-Nimbus 28, løpesko, herre - Grønn", price: 2299 };
  assert.ok(M.sameModel({ title: "ASICS Gel-Nimbus 28", brand: "ASICS" }, nim, M.modelTokens(nim)));
  assert.ok(M.sameModel({ title: "Asics GEL-NIMBUS 28 mengde løpesko herre", brand: "Asics" }, nim, M.modelTokens(nim)));
});
t("кольори Fjellsport у кінці назви не стають словами моделі", () => {
  assert.deepStrictEqual(M.modelTokens({ brand: "Millet", name: "Millet Ubic Gtx 3l Jkt M Shadow Blue" }), ["ubic", "gtx", "3l"]);
  assert.deepStrictEqual(M.modelTokens({ brand: "Millet", name: "Millet Kamet Grid Hd M Grape Leaf" }), ["kamet", "grid", "hd"]);
  assert.deepStrictEqual(M.modelTokens({ brand: "Gridarmor", name: "Gridarmor Men's Snøkrystall Solid Half Zip Ullgenser Black Beauty" }).slice(0, 2), ["snøkrystall", "solid"]);
  assert.deepStrictEqual(M.modelTokens({ brand: "X", name: "X Fancy Model Lagoon Haze", color: "Lagoon Haze" }), ["fancy", "model"]);
});
t("знайдено в прогоні 05.12: Road SS Top ≠ Road Fade SS Top, Mach X 2 ≠ Mach 2", () => {
  const top = { brand: "Asics", name: "Asics Road Ss Top Cream", price: 550, color: "Cream" };
  assert.ok(!M.sameModel({ title: "Asics Road Fade Ss Top, treningstrøye, herre", brand: "Asics" }, top, M.modelTokens(top)));
  const mx = { brand: "Hoka", name: "HOKA M MACH X 2", price: 2799 };
  assert.deepStrictEqual(M.modelTokens(mx), ["mach", "x", "2"]);
  assert.ok(!M.sameModel({ title: "Hoka Mach 2 Herre (GRAPEFRUIT / ELECTRIC CORAL)", brand: "Hoka" }, mx, M.modelTokens(mx)));
  const sk = { brand: "Hoka", name: "HOKA M Skyward X", price: 3299 };
  assert.ok(M.sameModel({ title: "Hoka Skyward X Herre (LUNA MOTH / BLACK)", brand: "Hoka" }, sk, M.modelTokens(sk)));
  const rx = { brand: "Hoka", name: "HOKA U ROCKET X 3", price: 3399 };
  assert.ok(M.sameModel({ title: "Hoka Rocket X 3 (BLACK / GOLD)", brand: "Hoka" }, rx, M.modelTokens(rx)));
});
console.log(n + " тестів пройшло");
