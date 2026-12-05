// Запити до norwaydeals.no йдуть звідси: у фоні немає обмежень CORS сторінки магазину
const API = "https://norwaydeals.no/api/gfeed";
const cache = new Map(); // ключ запиту -> {t, items}
const TTL = 10 * 60 * 1000;

async function search({ q, g, lang, smin, smax, cloth }) {
  const p = new URLSearchParams({ lang: lang || "nb", modes: "sport,fashion", g: g || "men", q, offset: "0", col: "1" });
  // API без розміру відповідає need_size; розмір фільтруємо ще раз у content.js, бо для точного пошуку API віддає всі розміри
  p.set("smin", String(smin || 42));
  p.set("smax", String(smax || smin || 42));
  p.set("cloth", cloth || "M");
  const key = p.toString();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < TTL) return hit.items;
  const r = await fetch(API + "?" + key, { credentials: "omit" });
  if (!r.ok) throw new Error("http " + r.status);
  const j = await r.json();
  const items = (j.items || []).map(i => ({
    title: i.title, brand: i.brand, store: i.store, price: i.price, old: i.old, sizes: i.sizes || [], group: i.group,
    others: (i.others || []).map(o => ({ store: o.store, price: o.price }))
  }));
  cache.set(key, { t: Date.now(), items });
  return items;
}

chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  if (msg && msg.type === "nd_search") {
    search(msg).then(items => reply({ ok: true, items }), e => reply({ ok: false, error: String(e) }));
    return true;
  }
});
