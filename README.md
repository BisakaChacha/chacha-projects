# The Chacha Project · Phase Two

This branch is the editorial development version. Preview it by serving this directory over HTTP and opening `index.html` in a browser. No build or API key is required. Embedded conversations need an internet connection.

The site keeps the question-led navigation and brings together eleven editorial worlds, five written resource formats and seven Family Therapy Podcast conversations. Each episode belongs to one world. The other four worlds begin with written material.

## Editing content

- `editorial-data.js` defines the worlds, their ordered sections, related worlds, and resource entries. Each resource needs an ID unique within its world. A world can omit a format or arrange its sections to suit the question.
- `editorial.js` renders the routes and holds the existing video IDs. A podcast episode has a single primary world. Use `#topic/<world>`, `#resource/<world>/<resource>` and `#item/<episode>` to share individual pages.
- Research resources link to the studies they discuss and describe what those studies can establish. Perspective examples are illustrative. Reflection entries stay in the current page and are never transmitted or stored.

The original GitHub Pages deployment is managed on `main`. Review this branch through a separate development preview.
