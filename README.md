# Lumen: educational search

Static site for GitHub Pages. All files sit in one folder.

- index.html, teachers.html: pages
- style.css: light and dark themes
- app.js: search logic. config.js: paste your search engine ID here
- sites.json: curated results, topic overviews, daily facts
- sites.txt and make_annotations.py: bulk whitelist tools

## Publish
Upload every file to a GitHub repo, then Settings > Pages > deploy from main, root folder.

## Add thousands of sites
1. Create a Programmable Search Engine set to specific sites.
2. Edit sites.txt, then run: python3 make_annotations.py
3. Upload the new annotations.xml in Advanced > Annotations.
4. Turn SafeSearch on and paste the engine ID into config.js.
