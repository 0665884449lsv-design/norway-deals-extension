"""Скріншоти для Chrome Web Store / AMO: 1280x800 + промо 440x280.
Вигадані магазин, бренд і товар (без впізнаваних магазинів). Стилі плашки й popup — копія з розширення 0.3.5.
python3 make.py <папка_виходу>
"""
import sys, os
from playwright.sync_api import sync_playwright

OUT = os.path.abspath(sys.argv[1])
ICONS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "icons")
os.makedirs(OUT, exist_ok=True)
import shutil
for n in ("icon128.png", "icon32.png"): shutil.copy(os.path.join(ICONS, n), os.path.join(OUT, n))

T = {
    "nb": {
        "c1": ("Samme vare – i din størrelse", "Står du på en produktside, viser Norway Deals om samme modell finnes i en annen norsk butikk i størrelsen din."),
        "c2": ("Følg prisen", "Ingen treff nå? Trykk «Følg prisen», så kan Ånden på norwaydeals.no følge med på prisen for deg."),
        "c3": ("Størrelsene dine – bare hos deg", "Kjønn, sko- og klesstørrelse lagres kun i nettleseren. Ingen konto, ingen sporing."),
        "shop": "Butikk A", "other": "Butikk B", "brand": "Eksempelmerke", "title": "Turjakke vanntett, herre",
        "price": "2 299,-", "size": "Størrelse", "buy": "Legg i handlekurv", "nav": ["Herre", "Dame", "Sko", "Tur", "Salg"],
        "head": "Også i din størrelse", "from": "fra", "go": "Se tilbudet", "watch": "Følg prisen",
        "pTitle": "Dine størrelser", "pG": "Hvem", "men": "Herre", "pShoe": "Skostørrelse", "pCloth": "Klesstørrelse",
        "pLang": "Språk", "langName": "Norsk", "pSave": "Lagre", "pSync": "Hentet fra norwaydeals.no", "pOpen": "Åpne Norway Deals",
        "promo": "Samme vare i din størrelse",
    },
    "en": {
        "c1": ("The same item – in your size", "On a product page, Norway Deals shows whether the same model is available in another Norwegian store in your size."),
        "c2": ("Watch the price", "Nothing right now? Tap “Watch price” and Ånden on norwaydeals.no can keep an eye on the price for you."),
        "c3": ("Your sizes stay with you", "Gender, shoe and clothing size are stored only in your browser. No account, no tracking."),
        "shop": "Store A", "other": "Store B", "brand": "Example Brand", "title": "Waterproof hiking jacket, men",
        "price": "2 299,-", "size": "Size", "buy": "Add to cart", "nav": ["Men", "Women", "Shoes", "Outdoor", "Sale"],
        "head": "Also in your size", "from": "from", "go": "See deal", "watch": "Watch price",
        "pTitle": "Your sizes", "pG": "Who", "men": "Men", "pShoe": "Shoe size", "pCloth": "Clothing size",
        "pLang": "Language", "langName": "English", "pSave": "Save", "pSync": "Taken from norwaydeals.no", "pOpen": "Open Norway Deals",
        "promo": "The same item in your size",
    },
}

JACKET = """<svg viewBox="0 0 200 220" width="300" height="330"><path d="M70 20 L100 35 L130 20 L175 45 L195 120 L170 128 L160 90 L160 210 L40 210 L40 90 L30 128 L5 120 L25 45 Z"
 fill="#5b7f95" stroke="#3d5a6c" stroke-width="3"/><path d="M100 35 L100 210" stroke="#3d5a6c" stroke-width="3"/>
 <path d="M70 20 Q100 55 130 20" fill="none" stroke="#3d5a6c" stroke-width="3"/><rect x="55" y="120" width="30" height="6" rx="3" fill="#3d5a6c"/>
 <rect x="115" y="120" width="30" height="6" rx="3" fill="#3d5a6c"/></svg>"""

BADGE_CSS = """
.c{position:relative;font:14px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#fff;color:#14201b;border-radius:14px;
   box-shadow:0 6px 24px rgba(0,0,0,.18);padding:12px 14px;width:270px;border:2px solid #105e48}
.c .h{font-weight:700;color:#105e48;margin-bottom:4px;padding-right:20px}
.c .p{font-size:20px;font-weight:800}
.c .m{color:#55625c;font-size:12.5px;margin:2px 0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.c a{display:block;text-align:center;background:#105e48;color:#fff;text-decoration:none;border-radius:10px;padding:8px;font-weight:700}
.c a.w{background:none;color:#105e48;padding:6px 0 0;font-weight:600}
.c button{position:absolute;top:8px;right:10px;border:0;background:none;font-size:18px;color:#55625c}
.pill{display:flex;align-items:center;gap:6px;font:600 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#fff;
   border:2px solid #105e48;border-radius:999px;padding:4px 4px 4px 12px;box-shadow:0 4px 14px rgba(0,0,0,.15)}
.pill a{color:#105e48;text-decoration:none}.pill button{border:0;background:none;font-size:16px;color:#55625c;padding:2px 6px}
.pop{font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;width:280px;padding:14px;color:#14201b;background:#fff;
   border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.25);border:1px solid #d5ddd9}
.pop h1{font-size:16px;margin:0 0 10px;color:#105e48}
.pop label{display:block;margin:8px 0 3px;font-weight:600;font-size:12.5px}
.pop .in{width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #c9d3ce;border-radius:8px}
.pop .row{display:flex;gap:8px}.pop .row>div{flex:1}
.pop .b{margin-top:12px;text-align:center;padding:8px;border-radius:10px;background:#105e48;color:#fff;font-weight:700}
.pop .note{color:#55625c;font-size:12px;margin-top:8px}.pop a{color:#105e48;font-weight:600}
"""


def page(L, cap, overlay, size_sel="L"):
    nav = "".join(f"<span>{n}</span>" for n in L["nav"])
    sizes = "".join(f'<span class="sz{" on" if s == size_sel else ""}">{s}</span>' for s in ["S", "M", "L", "XL", "XXL"])
    return f"""<!doctype html><meta charset="utf-8"><style>
body{{margin:0;width:1280px;height:800px;display:flex;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#105e48;overflow:hidden}}
.cap{{width:400px;padding:70px 44px;box-sizing:border-box;color:#fff}}
.cap .logo{{font-weight:800;font-size:20px;opacity:.9;margin-bottom:120px;display:flex;align-items:center;gap:10px}}
.cap .logo img{{width:36px;height:36px}}
.cap h2{{font-size:36px;line-height:1.15;margin:0 0 20px}}.cap p{{font-size:18px;line-height:1.5;opacity:.92;margin:0}}
.win{{flex:1;margin:40px 40px 40px 0;background:#fff;border-radius:12px;overflow:hidden;position:relative;box-shadow:0 10px 40px rgba(0,0,0,.3)}}
.bar{{height:40px;background:#e8ecea;display:flex;align-items:center;gap:8px;padding:0 14px}}
.bar i{{width:12px;height:12px;border-radius:50%;background:#c3ccc8;display:inline-block}}
.url{{flex:1;margin-left:14px;background:#fff;border-radius:16px;height:24px;font-size:13px;color:#69756f;line-height:24px;padding-left:14px}}
.ext{{width:26px;height:26px;border-radius:6px;display:flex;align-items:center;justify-content:center}}
.ext.on{{background:#cfdcd6}}.ext img{{width:18px;height:18px}}
.top{{height:56px;border-bottom:1px solid #e3e7e5;display:flex;align-items:center;padding:0 28px;gap:28px;font-size:14px;color:#333}}
.top b{{font-size:20px;color:#222;margin-right:30px}}
.prod{{display:flex;gap:40px;padding:34px 40px}}
.img{{width:360px;height:400px;background:#f2f4f3;border-radius:8px;display:flex;align-items:center;justify-content:center}}
.info .br{{color:#69756f;font-size:14px}}.info h3{{font-size:26px;margin:6px 0 14px;color:#222}}
.info .pr{{font-size:30px;font-weight:800;color:#222;margin-bottom:22px}}
.sz{{display:inline-block;border:1px solid #bfc7c3;border-radius:6px;padding:8px 14px;margin:6px 6px 0 0;font-size:14px}}
.sz.on{{border:2px solid #222;font-weight:700}}
.buy{{margin-top:26px;width:280px;text-align:center;background:#222;color:#fff;padding:14px;border-radius:8px;font-weight:700}}
.ov{{position:absolute;right:16px;bottom:16px}}.ovp{{position:absolute;right:12px;top:44px}}
{BADGE_CSS}</style>
<div class="cap"><div class="logo"><img src="icon128.png">Norway Deals</div><h2>{cap[0]}</h2><p>{cap[1]}</p></div>
<div class="win"><div class="bar"><i></i><i></i><i></i><div class="url">{L['shop'].lower().replace(' ', '')}.example/produkt/turjakke</div>
<div class="ext{' on' if overlay == 'popup' else ''}"><img src="icon32.png"></div></div>
<div class="top"><b>{L['shop']}</b>{nav}</div>
<div class="prod"><div class="img">{JACKET}</div><div class="info"><div class="br">{L['brand']}</div><h3>{L['title']}</h3>
<div class="pr">{L['price']}</div><div>{L['size']}</div><div>{sizes}</div><div class="buy">{L['buy']}</div></div></div>
{OVERLAYS[overlay](L)}</div>"""


OVERLAYS = {
    "badge": lambda L: f"""<div class="ov"><div class="c"><button>×</button><div class="h">{L['head']}</div>
<div>{L['from']} <span class="p">1799 kr</span> · {L['other']}</div><div class="m">{L['brand']} {L['title']}</div>
<a>{L['go']}</a><a class="w">♡ {L['watch']}</a></div></div>""",
    "pill": lambda L: f"""<div class="ov"><div class="pill"><a>♡ {L['watch']}</a><button>×</button></div></div>""",
    "popup": lambda L: f"""<div class="ovp"><div class="pop"><h1>{L['pTitle']}</h1><label>{L['pG']}</label><div class="in">{L['men']} ▾</div>
<div class="row"><div><label>{L['pShoe']}</label><div class="in">44</div></div><div><label>{L['pCloth']}</label><div class="in">L</div></div></div>
<label>{L['pLang']}</label><div class="in">{L['langName']} ▾</div><div class="b">{L['pSave']}</div>
<div class="note">{L['pSync']}</div><div class="note"><a>{L['pOpen']}</a></div></div></div>""",
}


def promo(L):
    return f"""<!doctype html><meta charset="utf-8"><style>body{{margin:0;width:440px;height:280px;background:#105e48;color:#fff;
font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 34px;box-sizing:border-box}}
.l{{display:flex;align-items:center;gap:12px;font-weight:800;font-size:28px}}img{{width:56px;height:56px}}
p{{font-size:20px;margin:18px 0 0;line-height:1.3;opacity:.95}}</style>
<div class="l"><img src="icon128.png">Norway Deals</div><p>{L['promo']}</p>"""


with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome")
    for lang, L in T.items():
        for i, (ov, ck) in enumerate([("badge", "c1"), ("pill", "c2"), ("popup", "c3")], 1):
            html = os.path.join(OUT, "_tmp.html")
            open(html, "w", encoding="utf-8").write(page(L, L[ck], ov))
            pg = b.new_page(viewport={"width": 1280, "height": 800})
            pg.goto("file://" + html); pg.screenshot(path=os.path.join(OUT, f"{lang}-{i}-{ov}-1280x800.png")); pg.close()
        open(html, "w", encoding="utf-8").write(promo(L))
        pg = b.new_page(viewport={"width": 440, "height": 280})
        pg.goto("file://" + html); pg.screenshot(path=os.path.join(OUT, f"{lang}-promo-440x280.png")); pg.close()
    os.remove(html)
    for n in ("icon128.png", "icon32.png"): os.remove(os.path.join(OUT, n))
    b.close()
