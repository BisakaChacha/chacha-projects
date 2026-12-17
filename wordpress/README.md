# The Chacha Project in WordPress

## Open and save the demo

[Launch the complete WordPress Playground](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fraw.githubusercontent.com%2FBisakaChacha%2Fchacha-projects%2Ffeature%2Fv3-wordpress-prototype%2Fwordpress%2Fchacha-playground.zip)

Let Playground finish installing, then use the website as you would any WordPress site. The **Dashboard** link in the main navigation opens the demonstration WordPress admin in the same session. The black WordPress toolbar also connects the dashboard and the front of the site.

If the hosted Playground stops at **Preparing WordPress**, download [the installation bundle](https://raw.githubusercontent.com/BisakaChacha/chacha-projects/feature/v3-wordpress-prototype/wordpress/chacha-playground.zip). Use the Studio instructions below or, with Node.js available, run `npx @wp-playground/cli server --blueprint=chacha-playground.zip --port=9418` from the download directory. Open `http://127.0.0.1:9418/` once the local server reports that WordPress is ready.

The launch link opens a new copy in the current browser. Inside Playground, use the site panel to store that copy permanently in browser storage. For a portable backup, export it as a ZIP. An exported WordPress site contains your database and all edits. The installation bundle on GitHub starts from the original review catalog. [Playground storage and export](https://developer.wordpress.org/playground/handbook/web-instance/)

## Publishing guide

| If you want to | Open |
| --- | --- |
| Create an article, Journal essay, worksheet or workbook | **Resources → Add New**. Use the block editor for the main text. Set an excerpt, featured image and author as needed. Use the **Resource formats** panel to choose the format and the **Concerns**, **Editorial themes**, **Audience perspectives** and **Editorial series** panels to decide where it belongs. |
| Add a podcast conversation | **Conversations → Add New**. Write an excerpt and the introduction. Below the editor, enter the YouTube address or ID, optional details, and any chapters you have verified. Add a transcript only when it is approved for public use. |
| Edit a question or concern | **Concern hubs**. Edit the introduction and decision panel in the content editor. In **Editorial curation and materials**, choose the recommended starting resource, arrange sections, add optional headings, or hide the automatic sections. |
| Feature a post | Open the concern or the **Home** page and use **Featured cards in display order**. Choose an existing item by title. Changing that item updates all cards that link to it. |
| Edit an audience | **Resources → Audience perspectives**. Open the audience term to edit its description, starting resource and ordered question groups. |
| Add a printable or editable file | Upload it in **Media → Add Media File**, then select it under **Download files from the Media Library** on the relevant resource. A4 PDFs and editable plain text work in the demo. |
| Reorder the navigation | **Appearance → Menus**. Edit **Chacha main navigation** and save. |
| Review work privately | Save as **Draft** or submit for review. Use the native **Preview** button as a signed-in editor. Publishing status controls discovery and curated recommendations. |

The stable reference shown at the bottom of imported records is for migration. Everyday publishing uses titles, selections, and standard WordPress controls.

## Move a saved copy into WordPress Studio on Windows

1. Use Playground’s **Export → Download ZIP** on your saved site.
2. Open WordPress Studio and choose to add a site from a backup. Select the exported site ZIP.
3. Open the new site and its WP Admin from Studio. It uses a separate local address.

To start from the review catalog instead, create a blank Studio site. Extract **chacha-playground.zip** on your computer. In WordPress, upload **chacha-core.zip** under **Plugins → Add Plugin → Upload Plugin** and activate it. Upload **chacha-project.zip** under **Appearance → Themes → Add New → Upload Theme** and activate it. Open **Tools → Chacha content import**, select the publication option on this new test site, and run the import. The importer installs the catalog, media, home page, and menu.

Studio supports importing a Playground *site export*. The Blueprint installation bundle contains the installable packages and is used with Playground, or extracted for the manual Studio setup above. [WordPress Studio import formats](https://wordpress.studio/docs/import-export/)

## Rebuild and repeat the migration

The source catalog uses Phase Two commit [13fab619](https://github.com/BisakaChacha/chacha-projects/commit/13fab61943dc4a2eb97cc6e2e0809557ffdf9cd8). With that version available in a nearby checkout, run `python wordpress/package.py PATH_TO_PHASE_TWO`. It emits the installable theme, plugin, and bundled Blueprint in `wordpress/dist`. To rebuild the additional printable exercises, first run `python wordpress/priority-workbooks/build.py PATH_TO_PHASE_TWO` with ReportLab and pypdf installed.

The packaged importer keys records by stable identifiers and creates relationships in a second pass. Re-running the import preserves edited records, curated lists and menu changes. A partial install can resume unfinished records. Existing draft or trashed records stay in their current status. If new approved material needs to replace an existing record, use the editor. Manual imports default to drafts. Playground explicitly publishes review copies inside its test environment.

See [the editorial inventory and audit](EDITORIAL.md) and [the verification results](TESTING.md). The Blueprint follows the [bundled resource format](https://developer.wordpress.org/playground/blueprints/bundles/).
