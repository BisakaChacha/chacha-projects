# The Chacha Project · Phase Two

This branch is the editorial development version. Preview it by serving this directory over HTTP and opening `index.html` in a browser. No build or API key is required. Embedded conversations need an internet connection.

The site has 19 topic worlds, five written resource formats, an independent Journal and seven embedded podcast conversations. Topic pages start with a decision that fits the visitor’s circumstances.

## Editing content

- `editorial-data.js` defines the worlds, their ordered sections, related worlds, and resource entries. Each resource needs an ID unique within its world. A world can omit a format or arrange its sections to suit the question.
- `editorial.js` renders the routes and holds the existing video IDs. A podcast episode has a single primary world. Use `#topic/<world>`, `#resource/<world>/<resource>` and `#item/<episode>` to share individual pages.
- Research resources link to the studies they discuss and describe what those studies can establish. Perspective examples are illustrative. Reflection entries stay in the current page and are never transmitted or stored.

The original GitHub Pages deployment is managed on `main`. Review this branch through a separate development preview.

- Serve the site with `python -m http.server 8080 --bind 127.0.0.1` and open `http://127.0.0.1:8080/`.
- Run `node editorial.test.cjs` to verify topic routes, audience filters, video placement and downloads.
- Edit the Markdown in `workbooks/` and run `python generate-workbooks.py` to rebuild the longer PDFs. Run `python generate-worksheets.py` to rebuild the one-page exercises. The generators use ReportLab and pypdf. The worksheet generator also uses Node.js.
- `visitor-data.js` holds topic choices, next steps and evidence notes as plain data keyed by stable IDs for future import into a CMS. See `EDITORIAL-AUDIT.md` for the review and source decisions.
