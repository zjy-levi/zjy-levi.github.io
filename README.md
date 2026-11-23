# Jinyu Zhang — Academic Homepage

Personal academic website for Jinyu Zhang, a Ph.D. student in Quantitative Marketing at HKU Business School.

This site uses Jekyll and the Minimal Mistakes theme. Its layout and custom theme features are adapted from [black-yt/black-yt.github.io](https://github.com/black-yt/black-yt.github.io); the original MIT license and copyright notice are retained in `LICENSE`.

## Content

- `_pages/includes/intro.md` — biography and research interests
- `_pages/includes/news.md` — research and conference updates
- `_pages/includes/pub.md` — research projects and their current status
- `_pages/includes/honors.md` — education and awards
- `_pages/includes/talks.md` — conference presentations
- `_pages/includes/others.md` — contact links
- `_config.yml` — site identity and profile links

The profile image is a temporary initials mark and can be replaced with a portrait in `images/jinyu-avatar.svg` and `_config.yml`.

## Local development

Ruby 3.3 is recommended for the locked Jekyll toolchain. With Ruby and Bundler installed, run:

```sh
./run_server.sh
```

The launcher prefers Homebrew Ruby 3.3 when available and sets UTF-8 for the legacy Sass converter. Then open `http://localhost:4000`.
