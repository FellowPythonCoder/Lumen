# Lumen: educational search

Static site for GitHub Pages. All files sit in one folder.

- index.html, teachers.html: pages
- style.css: light and dark themes
- app.js: search logic. config.js: paste your search engine ID here
- sites.json: curated results, topic overviews, daily facts
- sites.txt: the 50 umbrella domains. make_annotations.py: prepares the paste files

## Publish
Upload every file to a GitHub repo, then Settings > Pages > deploy from main, root folder.

## Set up the wider search (free tier: up to 50 domains)
1. Go to programmablesearchengine.google.com and create a new engine using "Sites to search".
2. Run: python3 make_annotations.py
3. Paste sites_to_paste.txt into "Sites to search" and exclude_to_paste.txt into "Sites to exclude".
4. Turn SafeSearch on, copy the Search engine ID, and paste it into config.js.
