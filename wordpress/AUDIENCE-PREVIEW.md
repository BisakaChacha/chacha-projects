# Review the audience-informed WordPress edition

## Open the review copy

This is a separate review site made from the V3 catalog. Its 126 records include the revised resources and two new readings. The same theme, plugin, layout, settings and content architecture are used. On this computer, the local review runs at `http://127.0.0.1:9422/` and the previous version runs at `http://127.0.0.1:9418/`.

To recreate the review, use the [bundled Blueprint](chacha-playground.zip) with the WordPress Playground CLI or extract the bundle and install its plugin and theme on a fresh local Studio site. Use **Tools → Chacha content import** to seed the fresh Studio site. [Installation and saving instructions](README.md) · [WordPress Playground Blueprint bundles](https://developer.wordpress.org/playground/blueprints/bundles/)

## Bring selected edits into an existing copy

1. Open your current site in WordPress Playground and use **Export → Download ZIP**. WordPress Studio also supports adding a separate site from that backup. Keep a copy to return to.
2. Use the [item-by-item audit](audience-audit.csv) to identify the few records you want to change first. Open the old and new editor side by side, using the **Migration reference** at the bottom to match the canonical record even if the title has changed.
3. In the review copy, select **Copy all blocks** from the editor menu for a proposed article. On the existing copy, compare the blocks and excerpt against your current words. Combine the portions you approve. Use the draft or private rehearsal copy first so revisions are available.
4. Review the relational fields in **Editorial curation and materials**. Choose resources by title. For the seven revised downloads, upload the chosen PDF and editable text to Media and attach them to the existing record. Compare the new audience description and curation before saving the term.
5. The grief reflection and the essay about honour are the only new canonical records. Create those individually if approved. Their titles, format, associated concerns and audiences are in the inventory. The importer on an existing site preserves records already present, including drafts. The fresh review package is for making a separate copy.

Before building the review, the local original’s SQLite database was backed up and checked for integrity. Comparing the locally available original with the V3 seed found the same title, excerpt, body and publication status for all 124 imported records. That comparison covers the local review database. An export from any browser-only copy is the way to retain edits unique to that copy. The previous local copy and the original V3 branch are preserved.

## Start reviewing in the editor

Choose a page with a clear decision point, such as **How to listen when your child says you hurt them**. Add one ordinary moment you can describe from experience. Establish what happened, what you understood at the time, and what you understand differently today. Keep what another person felt in their own voice and seek their approval before using identifying details. Then read the guide as someone whose family responded differently. Check that the next step still fits them, even if they choose to wait or to stop.

The new copy is marked as editorial review material. Have the hosts check the language and examples. The safety and bereavement passages need qualified review before wider publication. The [audience review](AUDIENCE-REVIEW.md) includes anonymised evidence, sources and recommendations for future conversations.

## Verification

- A fresh WordPress 6.9 Playground instance imported the bundled catalog and opened the site and dashboard. The test checked 14 public and admin routes. It validated 126 distinct canonical records, six audience paths, seven podcast embeds in the catalog and 25 PDFs. [Repeatable preview checks](verify-audience.cjs)
- The browser followed the parent, mother and adult-child paths. It confirmed a video embed and checked that the **Enter** key focused and highlighted the exact destination. The wording tool changed when the reader selected an accusation of ingratitude.
- The adult-child workbook displayed both downloads and fit a 375-pixel content viewport without horizontal overflow. Tested PDF and editable text downloads matched the packaged files. All 25 PDFs had readable page text and A4 dimensions. All 18 pages of the revised downloads were rendered and checked visually.
- The bereavement reflection had no submitting form. A synthetic test entry cleared on navigation and did not return when the browser went back. The new Journal essay was discoverable from the Journal collection. Site accessibility checks covered navigation, labels, focus and phone width within these journeys.
- The live site tests used local WordPress Playground. YouTube playback and the hosted Playground start are separate browser-dependent steps. The assembled bundle is provided for either environment.
