const $ = id => document.getElementById(id);

function paint(lang, st) {
  const L = k => ndT(lang, k);
  $("t_title").textContent = L("pTitle"); $("t_g").textContent = L("pG");
  $("t_men").textContent = L("men"); $("t_women").textContent = L("women");
  $("t_shoe").textContent = L("pShoe"); $("t_cloth").textContent = L("pCloth"); $("t_lang").textContent = L("pLang");
  $("save").textContent = L("pSave"); $("t_shops").textContent = L("pShops"); $("t_open").textContent = L("pOpen");
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  $("status").textContent = st && st.synced && !st.manual ? L("pSync") : (st && st.profile ? "" : L("pHint"));
}

chrome.storage.local.get(["profile", "lang", "synced", "manual"], st => {
  const lang = ndLang(st.lang || (navigator.language || "nb").slice(0, 2));
  const p = st.profile || {};
  $("g").value = p.g || "men";
  $("shoe").value = p.smin ? (p.smax && p.smax !== p.smin ? p.smin + "-" + p.smax : p.smin) : "";
  $("cloth").value = (p.cloth || []).join(", ");
  $("lang").value = lang;
  paint(lang, st);
  $("lang").onchange = () => paint($("lang").value, st);
});

$("save").onclick = () => {
  const s = $("shoe").value.replace(",", ".").split(/[-–]/).map(x => parseFloat(x)).filter(x => isFinite(x));
  const profile = {
    g: $("g").value,
    smin: s[0] || null, smax: s[1] || s[0] || null,
    cloth: $("cloth").value.split(/[,\s]+/).map(x => x.trim().toUpperCase()).filter(Boolean)
  };
  const lang = $("lang").value;
  chrome.storage.local.set({ profile, lang, manual: true }, () => { $("status").textContent = ndT(lang, "pSaved"); });
};
