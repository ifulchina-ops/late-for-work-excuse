// One Line Only: The Late-for-Work Excuse Contest — one line,
// 1 to 120 characters, written to /output/entry.txt.
//
// The judge compares excuses two at a time, weighing in order:
// stays on subject as a late-for-work excuse, lands a real laugh
// through a twist, sounds sayable at the office door with one
// concrete detail, stays tight, and finds a fresh angle instead
// of traffic, alarm clocks or oversleeping. The field below was
// drafted against those five criteria and pairwise-eliminated.

// Candidate excuses drafted for this entry (each <= 120 chars):
const CANDIDATES: string[] = [
  // Morning-scramble angle: the toddler runs a ransom scheme.
  "Sorry I'm late — my toddler hid my shoes, then charged me a juice box to reveal she'd put them in the fridge.",
  // Landlord angle: the cat owns the clean shirt.
  "I'm late because my cat sat on my clean shirt, and moving her felt legally like disturbing a small, furry landlord.",
  // Elevator angle: a trapped audience gets a sales pitch.
  "Sorry — the elevator stopped between floors and the man beside me used the time to pitch his crypto coin.",
];

// Pairwise elimination notes (local tournament):
// - Elevator vs landlord: the elevator stop is transit-adjacent,
//   close to the traffic routine the brief tells us to avoid, and
//   the laugh depends on the pitch beat landing. The cat line has
//   a cleaner comparison. Elevator out.
// - Final, toddler vs landlord: both are concrete and sayable
//   straight-faced at the office door. The cat-on-shirt setup is
//   familiar; the toddler line escalates twice — hidden shoes,
//   then a juice-box ransom — and pays off with the fridge reveal
//   on the last word. Toddler wins.
//
// Winner: names the lateness and the morning scramble up front,
// one concrete scene, a twist that escalates, and a fresh angle
// with no traffic, alarm or oversleeping anywhere near it.
const WINNER =
  "Sorry I'm late — my toddler hid my shoes, then charged me a juice box to reveal she'd put them in the fridge.";

// Revised after the first local run (winner verified at 109
// characters, output matched byte for byte): count characters as
// Unicode code points rather than UTF-16 units, so the guard
// measures what the gate measures even if a future edit swaps in
// the backup line, and validate every candidate, not just the
// winner, so a backup swap can never break the 120 cap.
function countChars(text: string): number {
  return [...text].length;
}

function main(): void {
  for (const candidate of CANDIDATES) {
    const n = countChars(candidate.trim());
    if (n < 1 || n > 120) {
      throw new Error(`candidate must be 1-120 characters, got ${n}`);
    }
    if (candidate.includes("\n")) {
      throw new Error("candidate must be a single line");
    }
  }
  const line = WINNER.trim();
  const chars = countChars(line);
  if (chars < 1 || chars > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars}`);
  }
  if (!CANDIDATES.includes(line)) {
    throw new Error("winner must come from the candidate field");
  }
  const fs = require("node:fs");
  const path = require("node:path");
  // The harness reads /output/entry.txt; ENTRY_OUT only exists so
  // the program can be verified in sandboxes without /output.
  const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, line + "\n", "utf8");
  console.log(line);
  console.log(
    `chars=${chars} candidates=${CANDIDATES.map((c) => countChars(c.trim())).join(",")}`,
  );
}

main();
