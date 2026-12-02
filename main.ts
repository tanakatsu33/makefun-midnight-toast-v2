import * as fs from "node:fs";
import * as path from "node:path";

const TITLE = "Miso Honey Butter Toast";
const BODY =
  "One thick slice of milk bread. Mash 1 Tbsp soft butter with 1 tsp white miso until smooth, and spread it edge to edge. Toast until the rim turns deep amber and the top bubbles like caramel. Drizzle 1 tsp honey over the bubbles and watch it pool, then finish with a pinch of flaky salt. Eat it standing at the counter, still warm: crisp edges, soft centre, salty-sweet, buttery, faintly smoky. Midnight, solved.";

const LINES = [TITLE, BODY];
const TEXT = LINES.join("\n");

const MIN_CHARS = 1;
const MAX_CHARS = 600;

function validate(lines: string[], text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Text must not be blank.");
  }
  // Count Unicode code points, not UTF-16 units.
  const chars = Array.from(text).length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`Text must be between ${MIN_CHARS} and ${MAX_CHARS} characters (got ${chars}).`);
  }
  // Guarantee the output shape: exactly two lines, one trailing newline.
  if (lines.length !== 2 || lines.some((line) => /[\r\n]/.test(line))) {
    throw new Error("Text must be exactly two lines with no embedded newlines.");
  }
}

function main(): void {
  validate(LINES, TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, TEXT + "\n", "utf8");
}

main();
