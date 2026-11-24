#!/usr/bin/env bash
set -euo pipefail

if command -v brew >/dev/null 2>&1; then
  ruby_prefix="$(brew --prefix ruby@3.3 2>/dev/null || true)"
  if [[ -n "$ruby_prefix" && -x "$ruby_prefix/bin/ruby" ]]; then
    PATH="$ruby_prefix/bin:$PATH"
    export PATH
  fi
fi

export RUBYOPT="${RUBYOPT:+$RUBYOPT }-EUTF-8"

bundle exec jekyll serve --livereload
