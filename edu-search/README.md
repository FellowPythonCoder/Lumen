# Lumen: educational search

Static site for GitHub Pages. No backend, no tracking.

## Folder
- `index.html`, `teachers.html`: pages
- `css/style.css`: styles, light and dark
- `js/app.js`: search logic. `js/config.js`: paste your search engine ID here
- `data/sites.json`: curated results, topic overviews, daily facts
- `tools/sites.txt`: bulk whitelist. `tools/make_annotations.py`: builds the upload file

## Publish
1. Create a GitHub repo and upload this folder's contents.
2. Settings > Pages > deploy from the main branch, root folder.

## Add thousands of sites
1. Create a Programmable Search Engine at programmablesearchengine.google.com, set to search only specific sites.
2. Edit `tools/sites.txt` and run `python3 tools/make_annotations.py`.
3. Upload `tools/annotations.xml` in the engine's Advanced > Annotations settings.
4. Turn SafeSearch on, copy the Search engine ID, and paste it into `js/config.js`.
