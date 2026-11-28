# MINIMAL-1 performance controls

MINIMAL-1 is a performance-oriented fork of DUB-1 1.5.0. The sound engine and generative arrangement remain DUB-1's; the performance key layout is reorganized and adds a latch gesture.

## Entering Performance

Tap **SEL** to enter the Performance page. This preserves DUB-1's original page navigation: **ARP** remains available as the latch modifier and, when no performance trigger is held, returns to the Pings page.

The Performance screen shows the sixteen effect pads. The key LEDs show the six part mutes, Echo Push and the four sirens.

## Six part keys

The first six black keys are the part controls, in this order:

| Black key | Part | Tap | Hold |
|---|---|---|---|
| b0 | Chord | Mute / unmute | Open Chord channel strip |
| b1 | Pings | Mute / unmute | Open Pings channel strip |
| b2 | Bass | Mute / unmute | Open Bass channel strip |
| b3 | Kick | Mute / unmute | Open Kick channel strip |
| b4 | Hats | Mute / unmute | Open Hats channel strip |
| b5 | Noise | Mute / unmute | Open Noise channel strip |

The part's level and channel-strip settings are preserved when muted.

## Sixteen white effect pads

The white keys map to DUB-1's existing effects, in keyboard order:

| White key | Effect |
|---|---|
| w0 | Throw |
| w1 | Time x2 |
| w2 | Tape stop |
| w3 | Swell |
| w4 | Low-pass |
| w5 | High-pass |
| w6 | Wah |
| w7 | Phone |
| w8 | Verb |
| w9 | Crash |
| w10 | Freeze |
| w11 | Wash |
| w12 | Stutter |
| w13 | Gate |
| w14 | Siren |
| w15 | Riser |

A normal press is momentary: the effect is active while the key is held.

## Latching an effect

This is the main MINIMAL-1 addition:

1. Enter Performance with **SEL**.
2. Hold a white effect pad (for example, w0 **Throw**).
3. While still holding the pad, tap **ARP** once.
4. Release the white key. The effect remains active.
5. Tap the same white pad to turn the latched effect off.

The key LED blinks while a pad effect is latched. The Performance screen highlights active effects.

The gesture also works for **Echo Push**, the first black key to the right of the six part keys (b6):

1. Hold b6.
2. Tap ARP while still holding it.
3. Release b6; Echo Push remains active.
4. Tap b6 again to turn it off.

If more than one supported trigger is held when ARP is tapped, all currently held supported triggers have their latch state toggled together.

**ARP without a supported trigger held** exits Performance and returns to the Pings page. It does not latch anything.

Latches are live performance states, not saved scenes. Leaving Performance clears them, so an effect cannot remain latched accidentally after exiting the page.

## Echo Push and sirens

- **b6**: global Echo Push, momentary or latched.
- **b7**: Wail.
- **b8**: Whoop.
- **b9**: Hi-Lo.
- **b10**: Laser.

The four sirens retain DUB-1's original behaviour: a tap plays a short one-shot; holding for approximately 300 ms changes it to a looping/held siren and opens its siren page until released. These siren keys are not part of the latch gesture.

## Relationship to SIX MACHINES

The layout borrows the performance-oriented idea of six part mutes, sixteen white-key pads and a row of black-key live controls. It is adapted to DUB-1 rather than copying SIX MACHINES' sound engines or effect algorithms:

- the sixteen white pads are DUB-1's existing effects;
- b6 is DUB-1's global Echo Push;
- b7–b10 retain DUB-1's four dub sirens.

The SIX MACHINES-specific Gate / Half-Time / Lo-Fi / Pitch-Down / Sweep algorithms are not added in this first pass.

## Test

From the source root:

```sh
sh host/build_host.sh
mkdir -p build/scenarios/perform
build/host/amb_host tests/scenarios/perform.amb build/scenarios/perform
```

This runs the host-side scenario for momentary and latched effect pads, the ARP latch gesture, Echo Push, mutes and latch cleanup. The host simulator is not a substitute for testing the actual FM-1 hardware.
