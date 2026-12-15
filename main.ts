// Kitchen Perfumery: an original inspired-by La Vie Est Belle recipe.
// Step 1: compose the recipe from the public notes only (draft).
// Step 2: keep every ingredient in weighable grams with a stated total.
// Step 3: resolve the grader output directory, with a local fallback.
// Step 4: write entry.txt deterministically and make it readable.
// Step 5: never remove or chmod the output directory itself.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revision: structured weights let the program prove the blend adds up,
// and the wording now guides a first-timer (tare between oils, scent arc).
const weights = [0.4, 0.6, 0.8, 0.5, 0.5, 1.2, 1.0, 0.4, 0.6, 24.0];
const total = weights.reduce((sum, g) => sum + g, 0);
if (Math.abs(total - 30.0) > 1e-9) throw new Error(`weights sum to ${total}g`);

const lines = [
  "Sweet Hour: inspired-by La Vie Est Belle, original kitchen blend (30.0g)",
  "Pear-blackcurrant sparkle over powdery iris into praline-vanilla.",
  "Use cosmetic fragrance oils; weigh on a 0.1g scale, taring between oils:",
  "Top: blackcurrant 0.4g, pear 0.6g.",
  "Heart: iris 0.8g, jasmine 0.5g, orange blossom 0.5g.",
  "Base: praline 1.2g, vanilla 1.0g, patchouli 0.4g, tonka bean 0.6g.",
  "Perfumer's alcohol 24.0g. Total: 30.0g (20% fragrance).",
  "Method: in a clean glass jar weigh base, heart, then top oils; swirl 30s. Add alcohol slowly, cap, shake 1 minute until clear.",
  "Macerate sealed, dark, 14 days, shaking gently daily in week one. Rest 2 days, bottle in a sprayer, label the date.",
  "Safety: patch-test one spray on your inner elbow, wait 24 hours, and stop use if irritation occurs.",
];
const recipe = lines.join("\n") + "\n";
if (recipe.length > 800) throw new Error(`recipe is ${recipe.length} chars`);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${outFile}`);
