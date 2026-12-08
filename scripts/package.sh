#!/bin/bash
# Builds dist/amazoom.zip: just the extension (manifest.json and src/), with
# the files at the top level so unzipping gives one "amazoom" folder on both
# Mac and Windows. Publish it as a GitHub release asset named amazoom.zip;
# the landing page downloads releases/latest/download/amazoom.zip.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
zip -qrX dist/amazoom.zip manifest.json src -x '*.DS_Store'
version=$(node -p "require('./manifest.json').version")
echo "dist/amazoom.zip (version $version):"
unzip -l dist/amazoom.zip | tail -n +4 | sed '$d' | sed '$d'
