# MINIMAL-1 — Hypnotic Machine Prototype 0.2.0

This is an **audible browser prototype** for the proposed new MINIMAL-1 musical direction. It is intentionally separate from the existing DUB-1-derived firmware engine.

## What this prototype demonstrates

- Six independent sound roles: kick, sub/bass, FM machine voice, industrial percussion, hi-hats and atmosphere.
- Polymetric loops with lengths 16 / 15 / 13 / 7 / 11 / 29 steps.
- A stable kick foundation with independent bass and percussion cycles.
- Probability-based ghost events, swing and per-trigger timing drift.
- Slow pattern mutation every eight bars, with a manual mutation control.
- Five performance macros: Pressure, Density, Mutation, Drift and Space.
- Eight original starting scenes with different tempos, roots, loop patterns and timbral balances.
- A click-editable step grid, lane mutes and JSON scene export.
- Procedural Web Audio synthesis; no samples or third-party audio libraries are required.

## Run it

Open `index.html` in a modern desktop browser, or serve this folder locally:

```sh
python3 -m http.server 8000 --directory web/prototype
```

Then visit `http://localhost:8000/` and press **START MACHINE**. The browser requires a user gesture before audio can start.

Run the lightweight engine smoke test from the repository root with `node tests/prototype_engine_test.cjs`.

## Controls

- **Start Machine**: start/stop audio.
- **Scenes**: load a different rhythmic/timbral starting state.
- **Pressure**: kick weight, bass drive and overall intensity.
- **Density**: sparse-to-busy probability for extra events.
- **Mutation**: rate/amount of automatic pattern evolution.
- **Drift**: timing displacement and looseness.
- **Space**: delay/reverb sends and atmosphere level.
- **Swing**: offbeat displacement.
- **Mutate**: apply a small manual pattern change.
- **New Pattern**: generate a fresh sparse rhythmic structure.
- **Step grid**: click cells to enable/disable events.
- **Export Scene**: download current patterns and macro settings as JSON.

## Musical intent

This prototype explores hypnotic minimal/industrial techno through repetition, polyrhythm, sparse synthesis, micro-variation and slow evolution. The sound-design references are broad genre references, not reproductions of any particular recording or artist's sound.

## Important limitations

This is a **browser/Web Audio proof of concept**, not firmware and not an FM-1 flash package. It does not yet use the FM-1's PI32V2 target toolchain, audio callback, memory limits, control scanning, storage or LCD interface. It is not safe to flash to the device.

The next engineering step is to port the proven musical model into a new C DSP module and host simulator, then benchmark it against the FM-1's actual audio callback and RAM/CPU constraints. Keep the existing DUB-1-derived firmware and recovery package unchanged until that work is validated.

## Licensing

The browser prototype files are original project additions. The surrounding MINIMAL-1 repository retains its existing GPL-3.0 licensing and upstream attribution requirements. Review the root `LICENSE` and `LICENSING.md` before redistribution.
