# linked.archi

The source of [linked.archi](https://linked.archi/): the home page, and the guides and cases for architects at
[linked.archi/learn](https://linked.archi/learn/).

| Folder | On the site | What it holds |
|---|---|---|
| `home/` | `/` | the home page with its pictures, and the style sheet and the fonts that every page shares |
| `learn/guides/` | `/learn/` | the guides, one Markdown file each |
| `learn/architects/` | `/learn/architects/` | the cases and the review sheets, as finished HTML pages |
| `learn/assets/` | `/learn/assets/` | pictures, downloads and the card for link previews |
| `learn/_data/`, `learn/_includes/` | | the lists of topics, links and saved answers, and the templates |
| `scripts/` | | the checks, and the packing of a release |

[Eleventy](https://www.11ty.dev/) builds the guides. `discovery.js` adds what search engines and AI agents read.

## Build and read the site

You need Node.js 22 or later, and a clone with its whole history: the dates of the pages come from it.

```sh
npm ci
npm test
python3 -m http.server 8000 -d out/public
```

`npm test` builds the site into `out/public` and checks it. The last command serves it at <http://localhost:8000/>.
For a wrong address that server shows a page of its own. To see the page that linked.archi shows, open
<http://localhost:8000/404.html>.

- `npm run links` checks the addresses outside the site: whether each one answers, whether its anchor exists, and
  whether the label "Contains code." is right. Run it before a release.
- `npm run served` compares every file of your build with what linked.archi delivers.

## Change or add a guide

[AGENTS.md](AGENTS.md) has the rules for the text. A guide is a file in `learn/guides/`. Its name becomes its
address: `archimate.md` is `/learn/archimate.html`. The top of the file sets:

| Field | What it is for |
|---|---|
| `title`, `summary` | the heading, and the paragraph below it that search engines show too |
| `teaser` | one line for the overview |
| `action` | what the reader does in the exercise, for the list "On this page" |
| `next` | the guide to read next, by its file name without `.md` |
| `audience` | whom the guide is for. Without it, the page shows the text of its topic |
| `deeper` | the closing section "Go deeper": a `text` of two to four sentences and the `links` |
| `example`, `question` | a saved answer from `_data/vio.json` and its caption. It appears at `<!-- results -->` in the text |
| `company` | `ferries` for a guide on NordFreight Ferries. It sets the credit line |

To add a guide:

1. Write the file. Start each section with `##`. One section is called `## Try it in Linked.Archi`.
2. Add its name to a topic in `learn/_data/topics.json`. The overview follows that order.
3. Take the links for "Go deeper" from `learn/_data/references.json`, or add one there.
4. Run `npm test` and `npm run links`.

The buttons that open a model lead to la-gram with the address of a published model. The models are in
[sample-models](https://github.com/linked-archi/sample-models) and on
[meta.linked.archi](https://meta.linked.archi/). The pictures of views are drawn by la-gram from the same models:
open the model, choose the view and export it as SVG.

`scripts/evidence.py` writes the saved answers in `learn/_data/vio.json`. It asks its questions of the public model of
VIO Group and needs [pyoxigraph](https://pypi.org/project/pyoxigraph/):

```sh
python3 scripts/evidence.py <sample-models>/integrated/vio/vio.trig
```

`learn/card.svg` is the source of `learn/assets/card.png`, the picture in link previews. Render it at 1200 by 630 pixels
with the fonts Sora and IBM Plex.

## Change the look

`home/site.css` holds what every page shares: the fonts, the colours, the header with the menu, and the footer. A
page loads it before its own styles. Those are `learn/learn.css` for the guides, `learn/architects/assets/guide.css`
for the cases and the review sheets, and the `<style>` in the head of the home page and of `404.html`.

No template makes the finished pages, so the header is written out in 16 files: `home/index.html`, `home/404.html`,
`learn/_includes/page.njk` and the 13 pages of `learn/architects/`. Change it in all of them. `npm test` fails when
one differs. Two things may differ: only the home page has the menu "Technical" in it, and a page for architects
marks the entry "For architects". The links at the top of the footer of a guide or a case are written out in the
same way, in 14 files, and `npm test` compares them too.

The site serves its fonts itself, from `home/fonts/`, so that no page asks another site for them. IBM Plex Sans and
IBM Plex Mono are files that IBM publishes on npm, in the folder `fonts/split/woff2/` of `@ibm/plex-sans-variable`
1.0.0, `@ibm/plex-sans` 2.0.0 and `@ibm/plex-mono` 2.5.0. Only their names are changed. Keep them as they are: under
their licence a changed copy may not carry the name Plex. Sora is the Latin part that Google Fonts serves.

## Search engines and AI agents

The build takes what they read from the pages, so nobody has to write or update it.

| On the site | Source | What it is |
|---|---|---|
| the head of a guide or case | `discovery.js` | its address, the text and picture of a link preview, and [structured data](https://schema.org/) |
| the date at the end of a page, `/sitemap.xml` | `discovery.js` | the day of the last commit that changed the page |
| `/llms.txt` | `learn/llms.njk` | a [short map of the site](https://llmstxt.org/) for AI agents |

Three things in `home/` are written by hand: the head of the home page, `robots.txt`, and `404.html`, which the server
shows for an address it does not know. `npm test` checks that all of this agrees with the pages.

`404.html` names every file from the root, such as `/site.css`, because the server shows it at any address.

A case shows the day of its publication under its heading. Write that day by hand, once: the structured data takes it
from there. Don't write the day of a later change in that line, because the build adds it at the end of the page.

## Release

1. Check that the workflow **Site** has passed for the commit on `main`.
2. Create the tag on that commit and push it. The tag is the version, such as `v1.2.0`.
3. The workflow builds and checks the site again. Then it waits for approval in the environment `production`.
4. After the approval it publishes the release, with a checksum and a build record. The server of linked.archi installs
   the latest release within about five minutes.

<https://linked.archi/release.json> names the release that is served.

## Licence

The code is licensed under the [Apache License 2.0](LICENSE). The guides, the cases and their pictures are licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Those that use VIO Group are adapted from a sample model with
another licence, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), and keep it. The last lines of a page
say which one applies.

The fonts in `home/fonts/` are Sora and IBM Plex. Both are licensed under the SIL Open Font License 1.1, and each
has the text of its licence in that folder.

ArchiMate and TOGAF are registered trademarks of The Open Group, which has not reviewed or endorsed this site.
