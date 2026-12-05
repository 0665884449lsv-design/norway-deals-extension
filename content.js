// Сторінка товару в магазині: шукаємо ту саму модель дешевше на Norway Deals у розмірі людини
(function () {
  const STORES = { "xxl.no": "XXL", "fjellsport.no": "Fjellsport", "outnorth.com": "Outnorth", "sport1.no": "Sport 1",
    "sportoutlet.no": "Sport Outlet", "loepeshop.no": "Løpeshop", "bull-ski-kajakk.no": "Bull Ski Kajakk", "boozt.com": "Boozt" };
  const host = location.hostname.replace(/^www\./, "");
  const HERE = STORES[host] || host;
  const SITE = "https://norwaydeals.no/";
  const { norm, num, modelTokens, fits, sameModel, sameKind, genderOf } = ND_M;

  // 1) Дані товару: JSON-LD (Fjellsport, Outnorth, Sport 1), окремо XXL
  function fromLd() {
    // усі вузли Product / ProductGroup зі сторінки: Sport 1 і Boozt дають групу, а ціни лежать у варіантах
    const nodes = [];
    for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
      let j; try { j = JSON.parse(s.textContent); } catch (e) { continue; }
      for (const o of [].concat(j && j["@graph"] || j)) {
        if (!o || !/Product/.test(String(o["@type"]))) continue;
        nodes.push(o, ...[].concat(o.hasVariant || []));
      }
    }
    if (!nodes.length) return null;
    const head = nodes.find(o => /ProductGroup/.test(String(o["@type"]))) || nodes[0];
    const brandOf = o => typeof o.brand === "string" ? o.brand : (o.brand && o.brand.name) || "";
    const prices = [];
    for (const o of nodes) {
      for (let x of [].concat(o.offers || [])) {
        for (const y of [].concat(x && x.offers || x)) {
          if (!y) continue;
          // лише ціни в кронах: у Outnorth і Boozt є й закордонні версії; перекреслена стара ціна не рахується
          const specs = [].concat(y.priceSpecification || []).filter(z => z && !/Strikethrough/i.test(String(z.priceType || "")));
          for (const z of [y, ...specs]) {
            if (z.priceCurrency && z.priceCurrency !== "NOK") continue;
            const v = num(z.price != null ? z.price : z.lowPrice);
            if (v) prices.push(v);
          }
        }
      }
    }
    const name = head.name || (nodes.find(o => o.name) || {}).name;
    if (!name || !prices.length) return null;
    const brand = brandOf(head) || brandOf(nodes.find(o => brandOf(o)) || {});
    const color = head.color || (nodes.find(o => o.color) || {}).color || "";
    return { brand, name, price: Math.min(...prices), color };
  }

  function fromXxl() {
    const h1 = document.querySelector("h1");
    if (!h1) return null;
    // бренд: посилання /b/<код>/<Назва> поруч із заголовком, інакше перше слово адреси сторінки
    let brand = "", near = h1;
    for (let i = 0; i < 8 && near && !brand; i++) {
      near = near.parentElement;
      const b = near && near.querySelector('a[href^="/b/"]:not([href="/b/brandindex"])');
      if (b) { const parts = b.getAttribute("href").split("/").filter(Boolean); brand = decodeURIComponent(parts[2] || parts[1] || ""); }
    }
    if (!brand) brand = (location.pathname.split("/")[1] || "").split("-")[0];
    // ціна: перше «2299,-» у блоці навколо заголовка
    let box = h1, price = null;
    for (let i = 0; i < 6 && box && !price; i++) {
      box = box.parentElement;
      const m = box && box.innerText.match(/(\d[\d\s ]{1,7}),-/);
      if (m) price = num(m[1]);
    }
    if (!price) return null;
    return { brand, name: h1.innerText.split("\n").pop(), price };
  }

  // запасний шлях: meta product:price:amount + og:title (Magento, Shopify та інші)
  function fromMeta() {
    const m = n => (document.querySelector(`meta[property="${n}"]`) || {}).content;
    const price = num(m("product:price:amount") || m("og:price:amount"));
    const cur = m("product:price:currency") || m("og:price:currency") || "NOK";
    const name = (document.querySelector("h1") || {}).innerText || m("og:title");
    if (!price || cur !== "NOK" || !name) return null;
    return { brand: m("product:brand") || "", name: name.trim(), price };
  }

  function product() {
    const p = host === "xxl.no" ? (fromXxl() || fromLd()) : (fromLd() || fromMeta() || fromXxl());
    if (!p || !p.name || !p.price) return null;
    if (!p.brand) p.brand = norm(p.name).split(" ")[0];
    return p;
  }


  // 4) Плашка
  let shown = null;
  // стилі в тіньовому DOM: CSSStyleSheet (не блокується CSP сторінки), а у Firefox, де з content script це може
  // не спрацювати, запасний <style>
  function styleRoot(root, css) {
    try { const sh = new CSSStyleSheet(); sh.replaceSync(css); root.adoptedStyleSheets = [sh]; return; } catch (e) {}
    const st = document.createElement("style"); st.textContent = css; root.appendChild(st);
  }

  // «Стежити»: відкриваємо сайт із посиланням на цей товар. Сайт сам упізнає річ за посиланням (/api/glink)
  // і показує «Зберегти – Джин стежитиме». Адресу беремо без ?параметрів, щоб не нести мітки магазину
  function watchUrl() {
    return SITE + "?q=" + encodeURIComponent(location.origin + location.pathname) +
      // watch=1: сайт одразу тисне «Зберегти – Джин стежитиме» (поки сайт його не знає, просто ігнорує)
      "&watch=1&utm_source=chrome_ext&utm_medium=watch&utm_campaign=" + encodeURIComponent(host);
  }

  // Коли дешевшого немає: маленька кнопка «Стежити за ціною» (сайт сам надішле лист / push, коли подешевшає)
  function watchPill(lang, q) {
    if (shown) shown.remove();
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647";
    const root = wrap.attachShadow({ mode: "closed" });
    const css = (`
      .w{display:flex;align-items:center;gap:6px;font:600 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#fff;
         border:2px solid #105e48;border-radius:999px;padding:4px 4px 4px 12px;box-shadow:0 4px 14px rgba(0,0,0,.15)}
      a{color:#105e48;text-decoration:none;white-space:nowrap}a:hover{text-decoration:underline}
      button{border:0;background:none;font-size:16px;cursor:pointer;color:#55625c;padding:2px 6px}
    `);
    root.innerHTML = `<div class="w"><a target="_blank" rel="noopener">♡ ${ndT(lang, "watch")}</a><button>×</button></div>`;
    styleRoot(root, css);
    root.querySelector("a").href = watchUrl();
    root.querySelector("button").title = ndT(lang, "close");
    // закрили кнопку — більше не показуємо її в цьому магазині до кінця сесії браузера
    root.querySelector("button").onclick = () => { wrap.remove(); shown = null; try { sessionStorage.setItem("nd_pill_off", "1"); } catch (e) {} };
    document.documentElement.appendChild(wrap);
    shown = wrap;
  }

  function badge(best, p, lang, sized, q) {
    if (shown) shown.remove();
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647";
    const root = wrap.attachShadow({ mode: "closed" });
    const rtl = lang === "ar";
    const url = SITE + "?q=" + encodeURIComponent(q) + "&utm_source=chrome_ext&utm_medium=badge&utm_campaign=" + encodeURIComponent(host);
    // стилі через CSSStyleSheet: їх не блокує політика безпеки сторінки магазину, на відміну від <style>
    const css = (`
        .c{position:relative;font:14px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#fff;color:#14201b;border-radius:14px;
           box-shadow:0 6px 24px rgba(0,0,0,.18);padding:12px 14px;width:270px;border:2px solid #105e48;direction:${rtl ? "rtl" : "ltr"}}
        .h{font-weight:700;color:#105e48;margin-bottom:4px;padding-${rtl ? "left" : "right"}:20px}
        .p{font-size:20px;font-weight:800}
        .m{color:#55625c;font-size:12.5px;margin:2px 0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        a{display:block;text-align:center;background:#105e48;color:#fff;text-decoration:none;border-radius:10px;padding:8px;font-weight:700}
        a:hover{background:#0c4a39}
        a.w{background:none;color:#105e48;padding:6px 0 0;font-weight:600}a.w:hover{text-decoration:underline;background:none}
        button{position:absolute;top:8px;${rtl ? "left" : "right"}:10px;border:0;background:none;font-size:18px;cursor:pointer;color:#55625c}
    `);
    root.innerHTML = `
      <div class="c">
        <button title="${ndT(lang, "close")}">×</button>
        <div class="h">${ndT(lang, sized ? "head" : "headAny")}</div>
        <div>${ndT(lang, "from")} <span class="p">${best.price} kr</span> · ${esc(best.store)}</div>
        <div class="m">${esc(best.title)}</div>
        <a href="${url}" target="_blank" rel="noopener">${ndT(lang, "go")}</a>
        <a class="w" href="${watchUrl()}" target="_blank" rel="noopener">♡ ${ndT(lang, "watch")}</a>
      </div>`;
    styleRoot(root, css);
    root.querySelector("button").onclick = () => { wrap.remove(); try { sessionStorage.setItem("nd_x_" + location.pathname, "1"); } catch (e) {} };
    document.documentElement.appendChild(wrap);
    shown = wrap;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // 5) Основний хід
  let busy = false;
  async function run() {
    if (busy) return;
    try { if (sessionStorage.getItem("nd_x_" + location.pathname)) return; } catch (e) {}
    let p = null;
    for (let i = 0; i < 6 && !p; i++) { p = product(); if (!p) await new Promise(r => setTimeout(r, 1000)); }
    if (!p) return;
    busy = true;
    try {
      const st = await chrome.storage.local.get(["profile", "lang"]);
      const prof = st.profile && (st.profile.smin || (st.profile.cloth || []).length) ? st.profile : null;
      const lang = ndLang(st.lang || (navigator.language || "nb").slice(0, 2));
      const toks = modelTokens(p);
      if (!toks.length) return;
      const q = [p.brand, ...toks].join(" ");
      const res = await chrome.runtime.sendMessage({
        type: "nd_search", q, g: genderOf(p, prof), lang,
        smin: prof && prof.smin, smax: prof && prof.smax, cloth: prof && (prof.cloth || [])[0]
      });
      // Norway Deals не відповів — порівняння немає, але «Стежити» показуємо все одно
      if (!res || !res.ok) { let off = false; try { off = !!sessionStorage.getItem("nd_pill_off"); } catch (e) {} if (!off) watchPill(lang, q); return; }
      const here = norm(HERE);
      const offers = [];
      for (const it of res.items) {
        if (!sameModel(it, p, toks) || !sameKind(it, p) || !fits(it, prof)) continue;
        // розміри відомі лише для головного магазину картки; інші магазини беремо, тільки коли розмір не задано
        const list = prof ? [{ store: it.store, price: it.price }] : [{ store: it.store, price: it.price }, ...it.others];
        for (const o of list) {
          if (norm(o.store) === here) continue;
          offers.push({ store: o.store, price: o.price, title: it.title });
        }
      }
      offers.sort((a, b) => a.price - b.price);
      const best = offers[0];
      // показуємо лише справжню різницю: щонайменше 50 kr і 3 %
      if (best && p.price - best.price >= 50 && best.price <= p.price * 0.97) badge(best, p, lang, !!prof, q);
      else {
        let off = false; try { off = !!sessionStorage.getItem("nd_pill_off"); } catch (e) {}
        if (!off) watchPill(lang, q); else if (shown) { shown.remove(); shown = null; }
      }
    } catch (e) { /* мовчки: плашка просто не з'явиться */ }
    finally { busy = false; }
  }

  // XXL та інші перемикають сторінки без перезавантаження, стежимо за адресою
  let last = location.href;
  setInterval(() => {
    if (location.href !== last) { last = location.href; if (shown) { shown.remove(); shown = null; } setTimeout(run, 1200); }
  }, 800);
  run();

})();
