#!/usr/bin/env bash
# Builds a flat, relative-link copy of the site (dist-preview/) that opens
# from any folder or static host without a base path.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist-preview
BUILD_FORMAT=file npx astro build --outDir dist-preview >/dev/null
mv dist-preview/_astro dist-preview/assets
sed -i "s#=\"/_astro/#=\"assets/#g" dist-preview/*.html
sed -i "s#url(/_astro/#url(#g" dist-preview/assets/*.css
echo "Preview built in dist-preview/"
