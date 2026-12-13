// The Coco Mademoiselle Copycat Perfume Recipe Contest.
// One short DIY recipe, inspired by the public notes -- sparkling
// citrus and orange blossom over rose-jasmine, on a patchouli,
// white musk and vanilla base. Original proportions, measurable
// in grams, with maceration, dilution and safety steps.

import { mkdirSync, writeFileSync } from "node:fs";

interface Material {
  name: string;
  grams: number;
  layer: "top" | "heart" | "base";
}

// Concentrate formula, 10.00 g total. Citrus leads but is dosed
// under IFRA-style restraint; patchouli and musks carry the drydown
// that makes this scent recognisable hours later.
const formula: Material[] = [
  { name: "bergamot oil (FCF)", grams: 1.4, layer: "top" },
  { name: "sweet orange oil", grams: 1.0, layer: "top" },
  { name: "mandarin oil", grams: 0.5, layer: "top" },
  { name: "orange blossom absolute 10% in DPG", grams: 0.6, layer: "top" },
  { name: "rose absolute 10% in DPG", grams: 0.9, layer: "heart" },
  { name: "jasmine absolute 10% in DPG", grams: 0.8, layer: "heart" },
  { name: "ylang ylang oil", grams: 0.3, layer: "heart" },
  { name: "mimosa absolute 10% in DPG", grams: 0.3, layer: "heart" },
  { name: "patchouli oil (light)", grams: 1.2, layer: "base" },
  { name: "white musk accord (galaxolide/ethylene brassylate 50/50)", grams: 1.4, layer: "base" },
  { name: "vanilla absolute 10% in DPG", grams: 0.5, layer: "base" },
  { name: "vetiver oil", grams: 0.3, layer: "base" },
  { name: "tonka absolute 10% in DPG", grams: 0.4, layer: "base" },
  { name: "opoponax resinoid 10% in DPG", grams: 0.4, layer: "base" },
];

const total = formula.reduce((a, m) => a + m.grams, 0);
if (Math.abs(total - 10) > 0.001) throw new Error(`formula sums to ${total}g`);

function layerText(layer: Material["layer"]): string {
  return formula
    .filter((m) => m.layer === layer)
    .map((m) => `${m.name} ${m.grams.toFixed(2)}g`)
    .join(", ");
}

const recipe = [
  "Coco-style citrus-rose perfume (inspired by, not the original).",
  `Concentrate 10g — Top: ${layerText("top")}.`,
  `Heart: ${layerText("heart")}.`,
  `Base: ${layerText("base")}.`,
  "Mix base, then heart, then top in a glass vial; swirl, seal, macerate 14 days dark, shaking daily.",
  "Dilute 1.8g concentrate into 8.2g perfumer's alcohol (18% parfum, 10ml); rest 7 more days, chill 2h, filter if cloudy.",
  "Safety: patch-test 24h, keep alcohol from flame/heat, ventilate while mixing, store dark and cool, stop if irritation.",
].join("\n");

// Gate self-check: one short recipe text, well under 1,000 chars,
// with proportions, maceration, dilution and safety all present.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} chars`);
}
for (const beat of ["Top:", "Heart:", "Base:", "macerate 14 days", "18% parfum", "patch-test"]) {
  if (!recipe.includes(beat)) throw new Error(`missing ${beat}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
