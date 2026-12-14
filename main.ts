// Sparkling Lychee Rose: a beginner DIY perfume inspired by the
// public Coco Mademoiselle notes, with my own proportions. The
// twist is lychee used as a bridge between the sparkling citrus
// top and the rose heart, over a light, clean patchouli base.
// One afternoon of mixing, an overnight rest, no long maceration.

import { mkdirSync, writeFileSync } from "node:fs";

interface Material {
  name: string;
  grams: number;
  layer: "top" | "heart" | "base";
}

// Scent oils, 3.0g total, in the brief's exact layers. Citrus and
// patchouli/vetiver are essential oils; the floral, fruit, vanilla
// and musk notes are easy-to-find fragrance oils.
const formula: Material[] = [
  { name: "Sicilian orange oil", grams: 0.6, layer: "top" },
  { name: "bergamot oil", grams: 0.5, layer: "top" },
  { name: "May rose", grams: 0.4, layer: "heart" },
  { name: "jasmine", grams: 0.3, layer: "heart" },
  { name: "lychee", grams: 0.3, layer: "heart" },
  { name: "patchouli oil", grams: 0.3, layer: "base" },
  { name: "vetiver oil", grams: 0.1, layer: "base" },
  { name: "vanilla", grams: 0.2, layer: "base" },
  { name: "white musk", grams: 0.3, layer: "base" },
];

const scentGrams = formula.reduce((a, m) => a + m.grams, 0);
const alcoholGrams = 17;
const totalGrams = scentGrams + alcoholGrams;
if (Math.abs(scentGrams - 3) > 0.001) throw new Error(`scent oils sum to ${scentGrams}g`);
if (Math.abs(scentGrams / totalGrams - 0.15) > 0.001) throw new Error("not 15% scent");

function grams(name: string): string {
  const m = formula.find((x) => x.name === name);
  if (!m) throw new Error(`unknown material ${name}`);
  return `${m.grams.toFixed(1)}g`;
}

const recipe = [
  "Sparkling Lychee Rose, inspired by Coco Mademoiselle (my own blend).",
  "Need: kitchen scale, 30ml glass spray bottle, dropper; zero the scale each time.",
  `1) In the bottle, base: patchouli oil ${grams("patchouli oil")}, vetiver oil ${grams("vetiver oil")}, vanilla ${grams("vanilla")} and white musk ${grams("white musk")} fragrance oils. Swirl.`,
  `2) Heart: May rose ${grams("May rose")}, jasmine ${grams("jasmine")}, lychee ${grams("lychee")} fragrance oils. Swirl; lychee bridges rose to citrus.`,
  `3) Top last for sparkle: Sicilian orange oil ${grams("Sicilian orange oil")}, bergamot oil ${grams("bergamot oil")}.`,
  `4) Add perfumer's alcohol ${alcoholGrams}g (20g total, 15% scent). Cap, shake 1 minute, rest overnight in the dark. No long maceration.`,
  "5) Next day, shake and test on paper: bright orange, then rosy lychee, then clean patchouli-musk; light patchouli keeps it clean, not earthy.",
  "Safety: patch-test first; keep alcohol from flames; stop if irritated.",
].join("\n");

// Gate self-check: /output/entry.txt must be 1-800 characters.
// Count the file content exactly, trailing newline included.
const fileText = recipe + "\n";
if (fileText.length < 1 || fileText.length > 800) {
  throw new Error(`entry.txt is ${fileText.length} chars, gate is 1-800`);
}
for (const note of [
  "Sicilian orange", "bergamot", "May rose", "jasmine", "lychee",
  "patchouli", "vetiver", "vanilla", "white musk",
  "overnight", "patch-test",
]) {
  if (!recipe.includes(note)) throw new Error(`missing ${note}`);
}
for (const wrong of ["orange blossom", "mandarin", "ylang", "mimosa", "tonka", "opoponax", "14 days"]) {
  if (recipe.toLowerCase().includes(wrong)) throw new Error(`wrong note present: ${wrong}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fileText, "utf8");
console.log(recipe);
console.error(`chars: recipe=${recipe.length} file=${fileText.length}`);
