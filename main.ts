// The Funniest Thing Your Phone Would Say — make.fun entry
// Writes one short line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output):
// the phone speaks in the first person, as the owner's most intimate
// companion — carried to the bathroom, through every dinner, into bed —
// then publicly downgraded to "just friends". The triple "I ..." builds
// the case, and the closing question is the wounded punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I go to the bathroom with you, I sit through every dinner, I sleep in your bed — and you tell people we're just friends?";
const MAX_CHARS = 200;
// Safety margin: keep the line at least 5 characters under the gate cap,
// so a recount by the sealed scorer can never push it over.
const SAFE_MAX_CHARS = MAX_CHARS - 5;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (length > SAFE_MAX_CHARS) {
  throw new Error(
    `entry is ${length} characters, over the ${SAFE_MAX_CHARS}-character safety margin (cap ${MAX_CHARS})`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${length} characters)`);
