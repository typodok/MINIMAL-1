# MINIMAL-1 for the M-VAVE FM-1

**MINIMAL-1** is a performance-focused personal fork of [DUB-1 1.5.0](https://github.com/sbegueria/fm1-dub), adapted for a two-FM-1 setup where FRASIL handles the ambient textures and the second FM-1 provides a low-attention rhythm section.

The aim is simple: establish a groove, keep the kick dependable, add or remove percussion and latch effects without programming every bar during a performance.

## What changed in this fork

- A SIX MACHINES-inspired performance layout, adapted to DUB-1's six parts and existing DSP effects.
- Six black keys mute/unmute Chord, Pings, Bass, Kick, Hats and Noise. Holding one opens its channel strip.
- Sixteen white keys trigger DUB-1's sixteen existing effects.
- Hold a white effect pad and tap **ARP** to latch it. Release the pad and the effect continues. Tap the same pad to turn it off.
- The first black key to the right of the six mutes is **Echo Push**; it supports the same hold-ARP latch gesture.
- The four remaining black keys retain DUB-1's Wail, Whoop, Hi-Lo and Laser sirens.
- Leaving the performance page clears active latches, preventing effects from being left on accidentally.
- DUB-1's generative engine, pieces, patterns, project format, set/cue formats and sound engine are retained.

The full control mapping and latch behaviour are in [MINIMAL-1 performance notes](docs/MINIMAL-1.md).

## Browser emulator preview

The project includes a browser emulator built from the same MINIMAL-1 application/UI and DSP source as the hardware firmware. It compiles the host-simulated FM-1 to WebAssembly and runs its audio through an AudioWorklet; it is not a recording or a JavaScript sound approximation.

- Browser emulator build and publishing instructions: [web/emu/README_MINIMAL.md](web/emu/README_MINIMAL.md)
- GitHub Pages workflow: [.github/workflows/pages.yml](.github/workflows/pages.yml)
- Performance screen reference: [minimal1-performance.png](docs/img/minimal1-performance.png)

The browser preview uses the same **SEL → Performance**, white-key effects, black-key part mutes, Echo Push, sirens, and **hold pad + tap ARP to latch** gesture as the firmware. For mouse-only use, Shift-click/right-click a white pad; for keyboard use, hold a white-key shortcut and tap P.


## Experimental new musical direction — Hypnotic Machine prototype 0.2.0

A separate browser prototype now explores a more radical MINIMAL-1 identity: hypnotic minimal/industrial techno built around six independent sound roles, polymetric loops, microtiming, probability and slow pattern mutation. It deliberately does **not** replace the existing DUB-1-derived firmware or its DSP source.

- Local preview: serve `web/prototype/` with `python3 -m http.server 8000 --directory web/prototype` and open `http://localhost:8000/`.
- GitHub Pages preview after the updated site workflow is deployed: `/prototype/`.
- Prototype details and limitations: [web/prototype/README.md](web/prototype/README.md).
- The existing firmware emulator remains at `/emu/`.

**Important:** the new prototype is browser/Web Audio only. It is not a flashable firmware image and has not been ported to the FM-1's PI32V2 DSP runtime. The current `.fwsc` candidate remains the earlier DUB-1-derived performance fork. Keep that firmware and the verified recovery path unchanged while the new engine is developed and validated separately.

## Build and test

The supplied source is a development fork. A hardware-target candidate package has been built, but it has not yet been installed or validated on a physical FM-1. The browser WebAssembly package is a separate build and requires Emscripten 6.0.12.

Build the desktop simulator:

```sh
sh host/build_host.sh
```

Run the performance/latch scenario:

```sh
mkdir -p build/scenarios/perform
build/host/amb_host tests/scenarios/perform.amb build/scenarios/perform
```

The scenario checks momentary pads, latched pads, unlatching, part mutes, Echo Push latching, and cleanup when leaving Performance.

For the build requirements and device toolchain setup, see [BUILDING.md](BUILDING.md). The current candidate was built with JieLi PI32V2 Clang 4.0.1 (toolchain archive `jieli-linux-toolchains-20260730.1`) and the three package files from AC79NN SDK V1.2.1 (2023-12-13); their SHA-256 hashes match the project's pinned reference. The hardware-target compile, performance/latch simulator scenario, OTA package test, and installer protocol tests passed. **The package has not been tested on a physical FM-1. Back up the existing firmware and verify device compatibility before installing.**

## Upstream and licence

MINIMAL-1 is based on [DUB-1 by sbegueria](https://github.com/sbegueria/fm1-dub), itself a fork of [AMB-1 by Charles Vestal](https://github.com/charlesvestal/fm1-amb). The upstream project is licensed under GPL-3.0; this fork retains the upstream licence and attribution. See [LICENSE](LICENSE) and [LICENSING.md](LICENSING.md).

The original upstream README is preserved as [README_DUB1.md](README_DUB1.md).
