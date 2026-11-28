# Jinyu Zhang — Academic Homepage

Personal academic website for Jinyu Zhang, a Ph.D. student in Quantitative Marketing at HKU Business School.

This site uses Jekyll and the Minimal Mistakes theme. Its layout and custom theme features are adapted from [black-yt/black-yt.github.io](https://github.com/black-yt/black-yt.github.io); the original MIT license and copyright notice are retained in `LICENSE`.

## Content

- `_pages/about.md` — third-person biography, education, and selected honors
- `_pages/research.md` — working papers and ongoing projects
- `_pages/blogs.md` — blog index
- `_blogs/*.md` — English blog posts dated from the source record or its Notion last-edited date; the current five posts form a reading series on behavioral prediction, causal inference, and social simulation, in chronological order
- `_config.yml` — site identity and profile links

The profile photo is `images/jinyu-photo.png`.

## Bilingual content

Every page and post exists in English and Chinese. A reader switches languages
with the `中文` / `English` control in the top navigation, which always jumps to
the *same document* in the other language.

| | English | Chinese |
|---|---|---|
| About | `/` | `/zh/` |
| Research | `/research/` | `/zh/research/` |
| Blog index | `/blogs/` | `/zh/blogs/` |
| A post | `/blogs/<slug>/` | `/blogs/zh/<slug>/` |

Chinese blog posts live in `_blogs/zh/`, so the collection permalink
(`/blogs/:path/`) produces the Chinese URL without any per-file override.

Documents are paired by a shared `translation_key` in the front matter:

- site pages — `about`, `research`, `blogs`
- posts — the post's own slug (`centaur-human-cognition`, …)

Every document also carries `lang` (`en` / `zh`) and `nav_key`, which marks
which navigation entry is active. `_includes/language-toggle.html` looks the
sibling up in `site.pages` first, then in `site.blogs`, and falls back to the
other language's homepage when a document has no translation.

**When adding content, add the Chinese version too.** A new post needs both
`_blogs/<slug>.md` and `_blogs/zh/<slug>.md` with the same `translation_key`;
a new page needs `_pages/<name>.md` and `_pages/<name>-zh.md`. The Chinese
version keeps paper titles, author names, and figure credits in English, and
translates headings and prose. Chinese posts use the same assertion-heading
voice as the English ones.

## Local development

Ruby 3.3 is recommended for the locked Jekyll toolchain. With Ruby and Bundler installed, run:

```sh
./run_server.sh
```

The launcher prefers Homebrew Ruby 3.3 when available and sets UTF-8 for the legacy Sass converter. Then open `http://localhost:4000`.

## Appearance

- The Google Fonts import is in `_includes/head/custom.html`. Change the family name and requested weights there.
- The global font stack is `$sans-serif` in `_sass/_variables.scss`; custom page typography is in `assets/css/main.scss` and follows that stack.
- Body and page-title weights are configured with `$content-font-weight` and `$h1-font-weight` in `_sass/_config.scss`.
- The dark theme is the default in `_layouts/default.html`; the theme choices are applied by `assets/js/custom-scripts.js`.
