#!/usr/bin/env python3
"""Reads sites.txt and prepares your Programmable Search Engine setup.

Run:  python3 make_annotations.py
Creates:
  sites_to_paste.txt  -> paste into "Sites to search" (free tier, max 50 domains)
  exclude_to_paste.txt -> paste into "Sites to exclude" (Wikipedia and mirrors)
  annotations.xml     -> optional, for engines that support annotation uploads
"""
import re
from pathlib import Path

LIMIT = 50
BLOCK = ["wikipedia.org", "wikimedia.org", "wikiwand.com", "dbpedia.org", "everybodywiki.com", "wikidata.org"]
here = Path(__file__).parent

sites = []
for line in (here / "sites.txt").read_text().splitlines():
    line = re.sub(r"^https?://", "", line.strip()).rstrip("/")
    if line and not line.startswith("#") and not any(b in line for b in BLOCK):
        sites.append(line)
sites = sorted(set(sites))

(here / "sites_to_paste.txt").write_text("\n".join(s + "/*" for s in sites))
(here / "exclude_to_paste.txt").write_text("\n".join(b + "/*" for b in BLOCK))
xml = ["<Annotations>"]
xml += [f'  <Annotation about="{s}/*"><Label name="_include_"/></Annotation>' for s in sites]
xml += [f'  <Annotation about="{b}/*"><Label name="_exclude_"/></Annotation>' for b in BLOCK]
xml.append("</Annotations>")
(here / "annotations.xml").write_text("\n".join(xml))

print(f"{len(sites)} domains ready.")
if len(sites) > LIMIT:
    print(f"WARNING: free tier allows {LIMIT}. Remove {len(sites) - LIMIT} domain(s) from sites.txt.")
