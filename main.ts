// Scene-Locked: The Milo Animation Formula
// Writes the production-ready formula to /output/entry.txt (1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = `MILO FORMULA: Milo the Orange Cat and the Rain Lantern

CHARACTER BLOCK (verbatim, every scene): Milo, orange tabby, big amber eyes, white chest patch, ringed tail; 3D Pixar-style fur; head:body 1:1.5. Never change colour, size, markings.

SOUND BLOCK (every scene): piano waltz in C, 72 BPM; rain patter; lantern hum 120 Hz, constant; soft meows only.

S1 RAINY STREET: Milo shelters under awning. Wide eye-level, blue-grey, neon on wet stone; dolly-in.
S2 THE LANTERN: Milo finds an amber paper lantern in a puddle. Close-up, low angle, warm glow in blue rain.
S3 THE GLOW SPREADS: Milo carries the lantern home; windows light one by one. Tracking shot behind Milo.
S4 HOME: Milo curls beside the lantern; rain softens. Static wide, warm interior, rain blurred on glass.

WORKFLOW: Midjourney v6 stills, seed 4242, 16:9 → Runway Gen-4 image-to-video, 24fps, 720p, motion 5 → DaVinci grade, teal/amber; mix -18dB. Negative: extra limbs, morphing fur, text. Reject frames if the chest patch moves.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath}: ${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
