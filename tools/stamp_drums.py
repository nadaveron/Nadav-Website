#!/usr/bin/env python3
"""Stamps the practice app's scripts with a content hash (app.js?v=...).

The site's files are cached by browsers for a few hours, so without this an update could
mix old and new scripts. Run after changing anything in public/drums/, before committing.
"""
import hashlib, pathlib, re

D = pathlib.Path(__file__).parent.parent / "public" / "drums"
page = D / "index.html"
html = re.sub(r'<script src="(\w+\.js)(?:\?v=\w+)?">',
              lambda m: f'<script src="{m[1]}?v={hashlib.md5((D / m[1]).read_bytes()).hexdigest()[:8]}">', page.read_text())
page.write_text(html)
print(re.findall(r'<script src="([^"]+)">', html))
