# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/godnikas/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/rank.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/godnikas/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/reward.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

Entry for the [Scene-Locked: The Milo Animation Formula](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
competition on [make.fun](https://make.fun): a program that writes the
production-ready animation formula for "Milo the Orange Cat and the Rain
Lantern" to `/output/entry.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node 22, stdlib only — no dependencies, no network.

## The formula

A fixed CHARACTER BLOCK (Milo's design, proportions and markings, pasted
verbatim into every scene prompt) and SOUND BLOCK (piano waltz, rain patter,
the lantern's 120 Hz hum) lock the cat and the soundscape scene to scene.
Four numbered scenes run the story from the first rainy street to the
lantern's glow, each with its camera, lighting and palette, followed by a
concrete workflow: Midjourney stills on a locked seed, Runway Gen-4
image-to-video settings, DaVinci grade, mix levels, negative prompt and a
frame-rejection rule — everything a stranger needs to run it without asking
a question.
