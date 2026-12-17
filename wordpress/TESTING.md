# WordPress prototype verification

## Runtime

The packaged theme, plugin, and migration ran in WordPress 6.9 through the WordPress Playground CLI on Windows. The public theme and the WordPress administration dashboard both rendered in the browser.

The GitHub bundle returned the exact bytes of the packaged release. The official Playground web app stayed on **Preparing WordPress** during tests of a fresh autosaved site and a temporary site in the in-app browser. The verified fallback is the local Playground runtime. WordPress Studio compatibility is provided through the installable ZIPs and [documented import procedure](README.md). A Studio installation was outside this browser test.

## Publishing results

The disposable copy passed 17 checks from [verify.php](verify.php):

- A repeated catalog import created zero extra editorial records and media files.
- **Learning to Listen Without Defending Yourself** began as a draft. A Contributor could neither publish nor edit another author’s resource.
- The published resource appeared under the intended concern, audience, and format. It also appeared in WordPress search.
- A concern edit changed its introduction and selected the resource as its first step, featured card, and related item. The homepage selected the same canonical record.
- Editing the resource updated both places. Unpublishing removed it from the curated recommendations and the automatic concern collection.
- A new episode accepted a YouTube URL and metadata and produced an embed for the right video. A test essay appeared in the Journal collection.
- A PDF went through the native upload API and was selected by an editorial record. The primary WordPress menu accepted a new label.

These checks use a local disposable copy. The downloadable review catalog contains none of the test posts.

## Visitor and download checks

- The comparison used the pre-transcript and updated Phase Two browser versions. The WordPress flagship retains the question, the three contact situations, research links, a video fallback, and suggested resources.
- The flagship fit the browser at a 375-pixel content width without horizontal overflow. Its in-page link focused the exact resource section and displayed the temporary destination highlight.
- The workbook page showed its HTML exercises and links for both the printable PDF and the editable text.
- The running site returned HTTP 200 for the homepage, four established perspective routes, the priority concern routes, the Journal and an essay, resource and question directories, an episode, search, the information pages, the series directory, and the admin resource list.
- The clean review site returned the contact workbook as a valid PDF and the editable source as text. The packaged library contains 25 readable A4 PDFs.
- The four additional A4 workbooks were rendered and visually inspected across all 12 pages. The generators validate page counts, visible text, and reference annotations. The two retained workbooks were validated in the Phase Two revision.
- Video iframe generation was verified. Playback depends on YouTube in the reviewer’s browser.
