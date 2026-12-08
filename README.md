# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/toirant/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d-repo/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/toirant/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d-repo/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

Entry for the [make.fun bounty "Scene-Locked: The Milo Animation Formula"](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) ($2, deadline Dec 9 2026 05:25 UTC).

## What it does

`main.ts` writes the formula a studio could hand to a model — a prompt
template, a workflow, the tool chain and its settings, and a scene-by-scene
application to Milo the Orange Cat and the Rain Lantern, from the first rainy
street to the lantern's glow — to `/output/entry.txt`.

The formula locks three things across every scene:

- **Character:** the same cat every time — small ginger tabby, amber eyes,
  cream belly, red scarf — same proportions, seed 42, same reference still.
- **Sound:** rain at -18dB, the lantern's hum at 220Hz / -24dB, soft piano at
  60bpm, mixed once and reused so the bed never drifts.
- **Look:** warm amber lantern light against cool blue rain, 35mm, shallow
  depth, grain 0.15, graded with one LUT ("Lantern Warm").

Six scenes run from Milo finding the lantern on a rainy street to dawn, when
the rain stops, the lantern dims, and the hum fades — with a reject-and-redo
check on any frame where the scarf or eyes drift.

## Run

```sh
node main.ts   # writes /output/entry.txt (976 chars, 978 UTF-8 bytes)
```

The program self-checks the sealed gate (1–1000 UTF-8 characters, not only
whitespace) before writing.
