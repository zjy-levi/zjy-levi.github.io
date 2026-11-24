# Jinyu Zhang — Personal Website and CV

Private source repository for the personal academic website and CV. GitHub Pages is not enabled.

## Contents

- `website/` — Jekyll website source. See [`website/README.md`](website/README.md) for the site details.
- `CV/` — LaTeX CV source and the compiled `CV.pdf`.
- `fonts/Main/` — TeX Gyre Termes font files used by the CV, with their license and manifest.

## Preview the website locally

```sh
cd website
bundle install
bundle exec jekyll serve
```

## Rebuild the CV

```sh
cd CV
xelatex CV.tex
xelatex CV.tex
```

The website source is kept under `website/`; if deployment is enabled later, use a GitHub Actions workflow that builds from that directory.
