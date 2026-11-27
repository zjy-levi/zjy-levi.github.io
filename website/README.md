# Jinyu Zhang — Academic Homepage

Personal academic website for Jinyu Zhang, a Ph.D. student in Quantitative Marketing at HKU Business School.

This site uses Jekyll and the Minimal Mistakes theme. Its layout and custom theme features are adapted from [black-yt/black-yt.github.io](https://github.com/black-yt/black-yt.github.io); the original MIT license and copyright notice are retained in `LICENSE`.

## Content

- `_pages/about.md` — third-person biography, education, and selected honors
- `_pages/research.md` — working papers and ongoing projects
- `_pages/blogs.md` — blog index
- `_blogs/*.md` — English blog posts dated from the source record or its Notion last-edited date
- `_config.yml` — site identity and profile links

The profile photo is `images/jinyu-photo.png`.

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
