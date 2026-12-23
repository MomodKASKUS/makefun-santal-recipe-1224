// Entry for make.fun bounty u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce, entered as @0xzan.
// Rebuilt 24 Dec 2026 with a revised entry and stricter validation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Santal-inspired beginner perfume, 100 g batch (inspired by, not a copy)\nWeigh: sandalwood accord 26 g, cedarwood 13 g, papyrus accord 9 g, iris accord 8 g, violet leaf accord 4 g, cardamom 3 g, leather accord 5 g, ambroxan solution 8 g, perfumer's alcohol 24 g. Total 100 g.\nStir accords in clean glass, add alcohol last in a thin stream, cap, shake gently. Macerate 14 days cool and dark, shaking daily the first week. Rest 48 hours, decant to spray; if cloudy, chill overnight and coffee-filter.\nSafety: patch-test inner elbow, wait 24 hours. Avoid broken skin, eyes and flames; stop if irritation. Check each material's IFRA fine-fragrance limit before scaling.";
const MAX = 1000;
function validate(s: string): string {
  if (!s.trim()) throw new Error("empty entry");
  if (s.length > MAX) throw new Error(`entry is ${s.length} chars, limit ${MAX}`);
  if (!s.includes("Total 100 g")) throw new Error("batch total must stay explicit");
  return s;
}
const entry = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${MAX} chars)`);
