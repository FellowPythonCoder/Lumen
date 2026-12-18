#!/usr/bin/env python3
"""Turn tools/sites.txt into a Programmable Search Engine annotations file.

Usage:  python3 tools/make_annotations.py
Then in the PSE control panel: Setup > Advanced > Annotations > Upload (or paste sites).
Wikipedia and its mirrors are always excluded.
"""
import re, sys
from pathlib import Path

BLOCK = ["wikipedia.org", "wikimedia.org", "wikiwand.com", "dbpedia.org", "wiki.kidzsearch.com", "everybodywiki.com"]
src = Path(__file__).with_name("sites.txt")

sites = []
for line in src.read_text().splitlines():
    line = line.strip()
    if not line or line.startswith("#"):
        continue
    line = re.sub(r"^https?://", "", line).rstrip("/")
    if any(b in line for b in BLOCK):
        continue
    sites.append(line)
sites = sorted(set(sites))

out = ['<Annotations>']
for s in sites:
    out.append(f'  <Annotation about="{s}/*"><Label name="_include_"/></Annotation>')
for b in BLOCK:
    out.append(f'  <Annotation about="{b}/*"><Label name="_exclude_"/></Annotation>')
out.append('</Annotations>')

Path(__file__).with_name("annotations.xml").write_text("\n".join(out))
print(f"Wrote tools/annotations.xml with {len(sites)} included sites and {len(BLOCK)} blocked.")
