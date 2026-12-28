#!/usr/bin/env python3
"""Give the practice app's scripts a file name that changes with their content.

The site's cache keeps files for hours. A query string (?v=...) is not enough: during a deployment
the old file can be stored under the new address. A new file name cannot return an old file.
Sources stay in public/drums/*.js; this writes public/drums/v/NAME.HASH.js and points
index.html and sw.js at them. Run after every change in public/drums/, before committing.
"""
import hashlib, pathlib, re, shutil

D = pathlib.Path(__file__).resolve().parent.parent / "public" / "drums"
V = D / "v"
RETRY = "setTimeout(()=>fetch(this.src,{cache:'reload'}).finally(()=>location.reload()),5000)"
shutil.rmtree(V, ignore_errors=True)
V.mkdir()
page, sw, tags = (D / "index.html").read_text("utf-8"), (D / "sw.js").read_text("utf-8"), []
for name in ("exercises", "player", "score", "pages", "grooves", "units", "app"):
    data = (D / f"{name}.js").read_bytes()
    new = f"v/{name}.{hashlib.sha256(data).hexdigest()[:10]}.js"
    (D / new).write_bytes(data)
    # a file that is still on its way during a deployment: try the page again shortly
    tag = f'<script src="{new}" onerror="{RETRY}"></script>'
    page, n = re.subn(rf'<script src="(?:v/)?{name}(?:\.\w+)?\.js(?:\?v=\w+)?"[^\n]*?></script>', lambda m: tag, page)
    sw, k = re.subn(rf"'(?:v/)?{name}(?:\.\w+)?\.js'", f"'{new}'", sw)
    assert n == 1 and k == 1, name
    tags.append(new)
(D / "index.html").write_text(page, "utf-8")
core = "".join(tags) + hashlib.sha256(page.encode()).hexdigest()
sw, k = re.subn(r"const C='drums-\w+'", f"const C='drums-{hashlib.sha256(core.encode()).hexdigest()[:10]}'", sw)
assert k == 1
(D / "sw.js").write_text(sw, "utf-8")
print("\n".join(tags))
