// На norwaydeals.no: беремо розміри дорослої людини з профілю сайту, щоб не вводити їх двічі.
// Сайт уже має кнопку «Підключити розширення» (20.11): бачить data-anden-ext="1" і шле postMessage
// { andenExt: "connect", q: "lang=..&g=..&smin=..&smax=..&cloth=.." }; відповідаємо { andenExtDone: "connect" }
document.documentElement.setAttribute("data-anden-ext", "1");
window.addEventListener("message", e => {
  if (e.source !== window || !e.data || e.data.andenExt !== "connect") return;
  try {
    const q = new URLSearchParams(String(e.data.q || ""));
    const smin = parseFloat(q.get("smin")), smax = parseFloat(q.get("smax"));
    const profile = {
      g: q.get("g") === "women" ? "women" : "men",
      smin: isFinite(smin) ? smin : null,
      smax: isFinite(smax) ? smax : (isFinite(smin) ? smin : null),
      cloth: (q.get("cloth") || "").split(",").map(x => x.trim()).filter(Boolean)
    };
    chrome.storage.local.set({ profile, lang: q.get("lang") || "", synced: Date.now(), manual: false }, () => {
      window.postMessage({ andenExtDone: "connect" }, location.origin);
    });
  } catch (err) { /* без відповіді сайт просто не покаже «Готово» */ }
});

(function () {
  try {
    const people = JSON.parse(localStorage.getItem("anden_people") || "[]");
    if (!Array.isArray(people) || !people.length) return;
    const who = parseInt(localStorage.getItem("anden_who") || "0", 10);
    let p = people[who];
    if (!p || p.g === "kids") p = people.find(x => x && x.g !== "kids");
    if (!p) return;
    const profile = {
      g: p.g === "women" ? "women" : "men",
      smin: Number(p.smin) || null,
      smax: Number(p.smax) || Number(p.smin) || null,
      cloth: Array.isArray(p.cloth) ? p.cloth.map(String) : []
    };
    const lang = localStorage.getItem("anden_lang") || "";
    chrome.storage.local.get(["manual"], st => {
      if (st.manual) return; // людина вписала розміри руками у вікні розширення, не перетираємо
      chrome.storage.local.set({ profile, lang, synced: Date.now() });
    });
  } catch (e) { /* профілю немає, нічого не робимо */ }
})();
