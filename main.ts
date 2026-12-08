// Scene-Locked: The Milo Animation Formula
// Writes the studio formula for AI animation video of Milo the Orange Cat
// and the Rain Lantern to /output/entry.txt (1-1000 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "MILO FORMULA \u2014 prompt template: [LOCK] Milo: small ginger tabby, amber eyes, cream belly, red scarf; same proportions, seed 42, same reference still in every scene. [SCENE] <beat>. [LOOK] warm amber lantern light vs cool blue rain, 35mm, shallow depth, grain 0.15. [SOUND] rain -18dB, lantern hum 220Hz -24dB, soft piano 60bpm.",
  "WORKFLOW: 1) lock ref still + character sheet; 2) storyboard 6 scenes; 3) generate each scene with the locked prefix; 4) reject any frame where scarf or eyes drift; 5) grade with LUT 'Lantern Warm'; 6) mix one sound bed, reuse it.",
  "TOOLS: Runway Gen-4 (seed 42, motion 5), Midjourney --style raw --chaos 5 for stills, Topaz upscale, DaVinci Resolve, Reaper.",
  "SCENES: 1 rainy street, Milo finds the lantern; 2 lantern lights, hum starts; 3 alley chase, rain louder; 4 rooftop, lantern glows gold; 5 Milo shares light with a stray kitten; 6 dawn, rain stops, lantern dims, hum fades.",
  "CHECK before export: same cat, same hum, same palette in every shot.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-check the sealed gate before writing: 1-1000 UTF-8 chars, not only whitespace.
const byteLen = Buffer.byteLength(ENTRY, "utf8");
if (byteLen < 1 || byteLen > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${byteLen} bytes`);
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${byteLen} bytes)`);
