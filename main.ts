// One Line Only: The Late-for-Work Excuse Contest — one line,
// 1 to 120 characters, written to /output/entry.txt. R2 resubmit.
//
// The judge compares excuses two at a time, weighing in order:
// stays on subject as a late-for-work excuse, lands a real laugh
// through a twist, sounds sayable at the office door with one
// concrete detail, stays tight, and finds a fresh angle instead
// of traffic, alarm clocks or oversleeping.
//
// R1 standing line (toddler hides shoes, juice-box ransom,
// fridge reveal) was strong, but the field audit showed its
// setup is crowded: shoes-in-the-fridge and fridge-negotiation
// titles fill the board. This R2 keeps the toddler, the shoes
// and the juice box, adds the hidden backups as a second
// escalation, and swaps the fridge reveal for a workplace
// mirror twist: the toddler schedules the parent's performance
// review. Said straight-faced to a manager holding the door,
// the excuse ends in the manager's own language.

// Candidate excuses drafted for this entry (each <= 120 chars):
const CANDIDATES: string[] = [
  // R2 winner: triple escalation, workplace-mirror final twist.
  "Sorry I'm late — my toddler hid my shoes and backups, then charged me a juice box and scheduled my performance review.",
  // Same escalation, demanded-review ending (flatter final verb).
  "Sorry I'm late — my toddler hid my shoes, then the backups, then demanded a juice box and a performance review.",
  // R1 standing line: ransom plus fridge reveal on the last word.
  "Sorry I'm late — my toddler hid my shoes, then charged me a juice box to reveal she'd put them in the fridge.",
  // Landlord angle: the cat owns the clean shirt.
  "I'm late because my cat sat on my clean shirt, and moving her felt legally like disturbing a small, furry landlord.",
];

// Pairwise elimination notes (local tournament, brief order):
// - Landlord vs R1 standing: the cat-on-shirt setup is familiar
//   and cat lines crowd the field; the toddler ransom escalates
//   further. Landlord out.
// - Demanded-review vs scheduled-review: both stack shoes,
//   backups and juice box. "Demanded a performance review"
//   leaves the review floating; "scheduled my performance
//   review" casts the toddler as the manager, which is the
//   sharper final-clause twist at the office door. Scheduled wins.
// - Final, scheduled-review vs R1 standing: R1 is tighter (109
//   vs 118 chars) and its fridge reveal is visual. The R2 line
//   wins the brief's first two criteria — it names the
//   workplace in its twist and lands two escalations plus the
//   manager-mirror turn — and its angle is fresher against the
//   board's fridge-shoe cluster. R2 wins.
//
// Winner: names the lateness up front, one concrete morning
// scramble, escalates twice, and pays off in workplace language
// on the final words, with no traffic, alarm or oversleeping.
const WINNER =
  "Sorry I'm late — my toddler hid my shoes and backups, then charged me a juice box and scheduled my performance review.";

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
  // Revised after the first draft: a resubmit must improve on
  // the standing entry, never repeat it, so the R1 line is kept
  // in the candidate field only as the pairwise opponent and
  // the program refuses to ever write it again.
  const R1_STANDING = CANDIDATES[2];
  if (line === R1_STANDING) {
    throw new Error("winner must differ from the R1 standing line");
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
