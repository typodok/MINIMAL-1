#!/bin/sh
# SPDX-License-Identifier: GPL-3.0-only
# Build a GitHub Pages-ready MINIMAL-1 browser emulator site.
set -eu
cd "$(dirname "$0")/.."
VERSION="${MINIMAL_VERSION:-0.1.0}"
SITE="${MINIMAL_SITE_OUT:-build/minimal-site}"
rm -rf "$SITE"
mkdir -p "$SITE/emu" "$SITE/words"
EN_VERSION="$VERSION" EMU_OUT="$SITE/emu" sh web/emu/build.sh
# The emulator asks for the firmware's spoken-word table at ../words/<fingerprint>.json.
cp web/words/*.json "$SITE/words/"
cat > "$SITE/index.html" <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=./emu/">
<title>MINIMAL-1 · FM-1 browser emulator</title>
</head>
<body>
<p><a href="./emu/">Open the MINIMAL-1 browser emulator</a></p>
<script>location.replace("./emu/");</script>
</body>
</html>
HTML
cp docs/img/minimal1-performance.png "$SITE/minimal1-performance.png"
printf 'MINIMAL-1 Pages site: %s\n' "$SITE"
