# MINIMAL-1 browser emulator

This is the browser preview for MINIMAL-1. It is built from the same source tree as the FM-1 firmware:
`web/emu/amb_web.c` includes the host simulator, which includes the MINIMAL-1 application/UI, and the build
compiles `firmware/src/dsp/amb.c` to WebAssembly. The browser uses an AudioWorklet for real-time audio and
renders the firmware's framebuffer, buttons, keys and controls.

## Build locally

Requirements: Node.js, Python 3, Pillow, Chromium (for the optional browser test), and Emscripten 6.0.12.

```sh
# Install and activate Emscripten once (official emsdk):
git clone https://github.com/emscripten-core/emsdk.git ~/emsdk
cd ~/emsdk
./emsdk install 6.0.12
./emsdk activate 6.0.12
source ./emsdk_env.sh

# From the MINIMAL-1 repository root:
cd /path/to/MINIMAL-1
python3 -m pip install Pillow
MINIMAL_VERSION=0.1.0 sh tools/build_minimal_emulator_site.sh
node tests/host/emu_test.mjs build/minimal-site/emu/amb.wasm
python3 -m http.server --directory build/minimal-site 8000
```

Open `http://localhost:8000/` in a modern browser and select **FM-1 Emulator**. Audio starts after pressing **Start MINIMAL-1**. The separate experimental hypnotic-techno prototype is at `/prototype/` when built with the updated site script.

## GitHub Pages

`.github/workflows/pages.yml` builds the WebAssembly emulator with Emscripten 6.0.12, runs the WebAssembly
smoke test, and deploys `build/minimal-site` to GitHub Pages on pushes to `main` or a manual workflow run.
Enable GitHub Pages with **Build and deployment → GitHub Actions** in the repository settings.

## Performance controls in the browser

- Tap **SEL** to enter Performance.
- Sixteen white keys are the effect pads; the first six black keys mute the six parts; the next black key is Echo Push; the last four black keys are the sirens.
- Hold an effect pad and tap **ARP** to latch it; tap the same pad again to release it. Tap ARP with no performance trigger held to leave Performance.
- On touch screens, use two fingers. On a keyboard, hold a white-key shortcut (`Q` through `I`, or `A` through `K`) and tap `P` for ARP. With a mouse, Shift-click or right-click a white effect pad (or Echo Push) to send the same hold-plus-ARP gesture.

The emulator is a source-level WebAssembly build, not a conversion of the `.fwsc` file. The firmware and browser emulator share the MINIMAL-1 source; the browser build substitutes simulated FM-1 hardware for the physical device.
