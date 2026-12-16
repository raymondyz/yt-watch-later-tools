#!/bin/sh
# Builds the zip to upload to both the Chrome Web Store and Firefox Add-ons
# (addons.mozilla.org): manifest.json, src/ and icons/, and nothing else. One
# manifest serves both browsers. It runs the tests first and stops if any
# fail. If Mozilla's web-ext tool is installed, it also checks the zip the way
# Firefox Add-ons will, and stops on any error or warning.
# The zip's name carries the manifest's version, so raise that first for an
# update.
#
#   scripts/pack.sh
set -eu
cd "$(dirname "$0")/.."

node --test --test-reporter=dot test/

version=$(node -p "require('./manifest.json').version")
out="watch-later-tools-$version.zip"

rm -f "$out"
zip -r -X -q "$out" manifest.json src icons -x '*.DS_Store'
unzip -l "$out"

if command -v web-ext >/dev/null 2>&1; then
  unpacked=$(mktemp -d)
  trap 'rm -rf "$unpacked"' EXIT
  unzip -q "$out" -d "$unpacked"
  if ! web-ext lint --source-dir "$unpacked" --warnings-as-errors; then
    rm -f "$out"
    echo "web-ext lint found problems, so $out was not kept." >&2
    exit 1
  fi
else
  echo "Skipped Mozilla's check: web-ext is not installed (npm install --global web-ext)."
fi

echo "Built $out"
