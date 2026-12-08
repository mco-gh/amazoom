#!/bin/bash
# Builds dist/starweight.zip: just the extension (manifest.json, src/ and icons/), with
# the files at the top level so unzipping gives one "starweight" folder on both
# Mac and Windows. Publish it as a GitHub release asset named starweight.zip;
# the landing page downloads releases/latest/download/starweight.zip.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
zip -qrX dist/starweight.zip manifest.json src icons -x '*.DS_Store'
version=$(node -p "require('./manifest.json').version")
echo "dist/starweight.zip (version $version):"
unzip -l dist/starweight.zip | tail -n +4 | sed '$d' | sed '$d'
