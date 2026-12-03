# pjox.co

Pedro Ortiz Suarez’s personal website brings together his research, publications, CV, and occasional blog posts. Readers can search papers, filter by year, and copy or download a BibTeX citation. The site follows the visitor’s system theme by default and remembers a manual light or dark selection. [Visit pjox.co](https://pjox.co/).

## Preview locally

The HTML, CSS, and JavaScript are served directly. From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/) and refresh after editing. Stop the server with Ctrl+C.

## Update the publications

Edit [publications.bib](publications.bib), the source for the publication list. Give each work a unique citation key and include its authors, title, year, and venue where applicable. Existing entries show how to attach links to PDFs, publisher pages, arXiv, code, and project sites.

To set up the generator once, create a Python environment outside the checkout and install the parser it uses.

```sh
python3 -m venv ../pjox-bib-venv
../pjox-bib-venv/bin/python -m pip install 'bibtexparser>=1.4,<2'
```

After editing the bibliography, run the generator from the repository root.

```sh
../pjox-bib-venv/bin/python scripts/bib_to_html.py
```

The [generator](scripts/bib_to_html.py) replaces the section between the publication markers in [index.html](index.html). Review and commit the bibliography and regenerated homepage together.

## Add a blog post

1. Copy [blog/_template.html](blog/_template.html) to a descriptive filename in the same directory.
2. Fill in the article, title, date, tags, reading time, and page metadata. The [existing post](blog/hello-world.html) includes a canonical URL and social-sharing metadata to use as a reference.
3. Add the post link and a short excerpt to the Blog section of [index.html](index.html).
4. Add the post’s public URL to [sitemap.xml](sitemap.xml).

## Change the appearance

| File | What it controls |
| --- | --- |
| [assets/site.css](assets/site.css) | Shared typography, colors, navigation, focus indicators, and controls |
| [assets/home.css](assets/home.css) | Homepage layout, portrait, publication filters, and citation dialog |
| [assets/post.css](assets/post.css) | Blog typography and article layout |
| [assets/theme.js](assets/theme.js) | System theme detection and saved theme preferences |
| [assets/fonts/](assets/fonts/) | Self-hosted Albert Sans typeface (SIL Open Font License) |
| [scripts/og-card.html](scripts/og-card.html) | Artwork for the [social preview image](assets/og-image.png) |

The portrait, CV, public PGP key, and favicon files live in [assets/](assets/).

## Publish

Serve `index.html`, `assets/`, the published HTML posts under `blog/`, `robots.txt`, and `sitemap.xml` from the domain root, preserving their paths. The checked-in homepage already contains the rendered bibliography, so deployment needs only a static web host.
