#!/bin/bash
# Builds the two release ZIPs, each with manifest.json, src/ and icons/ at the
# top level (so unzipping gives one "starweight" folder on Mac and Windows):
#
#   dist/starweight.zip          Chrome Web Store, and the GitHub release asset
#                                the landing page downloads for manual installs
#   dist/starweight-firefox.zip  Firefox Add-ons (addons.mozilla.org)
#
# The Firefox build adds browser_specific_settings (its add-on ID and the
# "collects no data" declaration Mozilla requires). It isn't in manifest.json
# itself because Chrome lists unknown keys as errors on its extensions page.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
zip -qrX dist/starweight.zip manifest.json src icons -x '*.DS_Store'

ff=$(mktemp -d)
cp -R src icons "$ff/"
node -e '
  const m = require("./manifest.json");
  m.browser_specific_settings = {
    gecko: {
      id: "starweight@mco.dev",
      strict_min_version: "140.0",
      data_collection_permissions: { required: ["none"] },
    },
    // No gecko_android key: it would mark the add-on Android-compatible, and
    // Amazon's phone layout is untested.
  };
  process.stdout.write(JSON.stringify(m, null, 2) + "\n");
' > "$ff/manifest.json"
(cd "$ff" && zip -qrX - manifest.json src icons -x '*.DS_Store') > dist/starweight-firefox.zip
rm -rf "$ff"

version=$(node -p "require('./manifest.json').version")
echo "Built version $version:"
ls -l dist/*.zip | awk '{print "  " $NF " (" $5 " bytes)"}'
