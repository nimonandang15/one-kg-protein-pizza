import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Why it lands: concrete protein math a cook can check (250g flour + 200g
// Greek yogurt dough, 180g chicken breast, 120g mozzarella ≈ 120g protein
// in a 1 kg pizza), a five-minute no-yeast base, and the eating itself —
// blistered, golden, heavy in the hand — sold as a cheat meal that fuels
// like a gym meal. All shop-bought ingredients, one home oven, 30 minutes.
const line =
  "One kilo of pizza, 120 grams of protein, zero sad diet food. The base is Greek-yogurt dough — 250g flour, 200g yogurt, kneaded in five minutes, no yeast, no waiting. Then 180g of garlicky grilled chicken breast, 120g of proper mozzarella that actually pulls, and a quick tomato sauce with oregano and chilli. Thirty minutes in a home oven at 220°C and it comes out blistered, golden, and heavy in the hand — a whole kilo that eats like a cheat meal and fuels like a gym meal. Bake it tonight; your macros will thank you.";

// Gate: 1–600 chars, UTF-8, single non-blank text.
if (line.length !== 520) {
  throw new Error(`expected 520 chars, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Hardening: read the file back and verify it round-trips byte-identical
// to the line, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
