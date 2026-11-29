#!/bin/sh
# Builds the zip to upload to the Chrome Web Store: manifest.json, src/ and
# icons/, and nothing else. It runs the tests first and stops if any fail.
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
echo "Built $out"
