// Santal-inspired beginner perfume entry, rebuilt for make.fun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;
const recipe = [
  "Santal-inspired beginner perfume, 100 g batch (inspired by, not a copy)",
  "Weigh: sandalwood accord 26 g, cedarwood 13 g, papyrus accord 9 g, iris accord 8 g, violet leaf accord 4 g, cardamom 3 g, leather accord 5 g, ambroxan solution 8 g, perfumer's alcohol 24 g. Total 100 g.",
  "Stir the accords in clean glass, pour the alcohol in last as a slow thin stream, cap the bottle and shake gently. Macerate 14 days somewhere cool and dark, shaking daily through the first week. Rest 48 hours, then decant to a spray; if it turns cloudy, chill overnight and coffee-filter.",
  "Safety: patch-test on the inner elbow and wait 24 hours. Keep away from broken skin, eyes and flames; stop if irritation appears. Check each material's IFRA fine-fragrance limit before scaling up.",
].join("\n");

function check(text: string): string {
  if (text.trim().length === 0) throw new Error("blank recipe");
  if (text.length > LIMIT) throw new Error(`too long: ${text.length}/${LIMIT}`);
  if (!text.includes("Total 100 g")) throw new Error("batch total must be explicit");
  if (!/patch-test/.test(text)) throw new Error("safety step required");
  return text;
}

const entry = check(recipe);
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`length ${entry.length} of ${LIMIT}`);
