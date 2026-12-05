#!/usr/bin/env python3
"""Збирає два zip: для Chrome і для Firefox (комп'ютер + Android).
python3 build.py  ->  dist/norway-deals-chrome-<v>.zip, dist/norway-deals-firefox-<v>.zip
"""
import json, os, shutil, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ["background.js", "content.js", "i18n.js", "match.js", "popup.html", "popup.js", "sync.js", "icons", "_locales"]


def pack(manifest, name):
    os.makedirs(os.path.join(HERE, "dist"), exist_ok=True)
    out = os.path.join(HERE, "dist", name)
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2))
        for f in FILES:
            p = os.path.join(HERE, f)
            if os.path.isdir(p):
                for root, _, names in os.walk(p):
                    for n in names:
                        full = os.path.join(root, n)
                        z.write(full, os.path.relpath(full, HERE))
            else:
                z.write(p, f)
    return out


def main():
    m = json.load(open(os.path.join(HERE, "manifest.json"), encoding="utf-8"))
    v = m["version"]
    print(pack(m, f"norway-deals-chrome-{v}.zip"))

    ff = json.loads(json.dumps(m))
    # Firefox не має service worker для розширень: той самий файл іде як фоновий скрипт
    ff["background"] = {"scripts": ["background.js"]}
    ff["browser_specific_settings"] = {
        "gecko": {
            "id": "ext@norwaydeals.no",
            "strict_min_version": "128.0",
            # AMO вимагає чесно сказати, що збираємо: бренд і назва товару зі сторінки йдуть у пошук на norwaydeals.no
            "data_collection_permissions": {"required": ["websiteContent"]},
        },
        "gecko_android": {"strict_min_version": "128.0"},
    }
    print(pack(ff, f"norway-deals-firefox-{v}.zip"))


if __name__ == "__main__":
    main()
