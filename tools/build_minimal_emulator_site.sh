#!/bin/sh
# SPDX-License-Identifier: GPL-3.0-only
# Build a GitHub Pages-ready MINIMAL-1 browser emulator site.
set -eu
cd "$(dirname "$0")/.."
VERSION="${MINIMAL_VERSION:-0.1.0}"
SITE="${MINIMAL_SITE_OUT:-build/minimal-site}"
rm -rf "$SITE"
mkdir -p "$SITE/emu" "$SITE/words" "$SITE/prototype"
EN_VERSION="$VERSION" EMU_OUT="$SITE/emu" sh web/emu/build.sh
# The emulator asks for the firmware's spoken-word table at ../words/<fingerprint>.json.
cp web/words/*.json "$SITE/words/"
cp docs/img/minimal1-performance.png "$SITE/minimal1-performance.png"
cp web/prototype/index.html web/prototype/style.css web/prototype/engine.js web/prototype/app.js web/prototype/README.md web/prototype/minimal-1-concrete-pulse-preview.wav "$SITE/prototype/"
cat > "$SITE/index.html" <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#101113">
<title>MINIMAL-1 · FM-1</title>
<style>body{margin:0;background:#101113;color:#eceeea;font:15px system-ui,sans-serif;min-height:100vh;display:grid;place-items:center}.wrap{max-width:760px;padding:36px}.eyebrow{font:10px monospace;letter-spacing:2px;color:#d8ff3e}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:28px}.card{display:block;padding:24px;border:1px solid #343a40;border-radius:8px;background:#191c20;color:inherit;text-decoration:none}.card:hover{border-color:#d8ff3e}.card strong{display:block;font-size:22px;margin-bottom:8px}.card span{color:#a7afb3;line-height:1.6;font-size:13px}.tag{font:10px monospace;color:#d8ff3e;margin-bottom:18px}h1{font-size:clamp(42px,8vw,68px);line-height:.95;margin:8px 0}p{color:#a7afb3;line-height:1.7}</style>
</head>
<body><main class="wrap"><div class="eyebrow">M·1 / FM-1 EXPERIMENTAL INSTRUMENT</div><h1>MINIMAL-1</h1><p>Choose the current hardware emulator or explore the new hypnotic machine-techno sound and generation prototype.</p><div class="cards"><a class="card" href="./emu/"><div class="tag">EXISTING FIRMWARE EMULATOR</div><strong>FM-1 Emulator ↗</strong><span>Browser build of the current firmware branch and its DUB-1-derived engine.</span></a><a class="card" href="./prototype/"><div class="tag">EXPERIMENTAL ENGINE 0.2.0</div><strong>Hypnotic Machine ↗</strong><span>New procedural sound engine, independent polymetric loops, macros and slow mutation.</span></a></div></main></body></html>
HTML
printf 'MINIMAL-1 Pages site: %s\n' "$SITE"
