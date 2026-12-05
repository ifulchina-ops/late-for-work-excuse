// One Line Only: The Late-for-Work Excuse Contest — one line,
// 1 to 120 characters, written to /output/entry.txt. R3 resubmit.
//
// The judge compares excuses two at a time, weighing in order:
// stays on subject as a late-for-work excuse, lands a real laugh
// through a twist, sounds sayable at the office door with one
// concrete detail, stays tight, and finds a fresh angle instead
// of traffic, alarm clocks or oversleeping.
//
// R2 standing line (toddler hides shoes and backups, juice-box
// ransom, scheduled performance review) judged blind R1
// #1695/2442, win rate 447012 — bottom third. The judged-round
// sample of entries ranked 51-100 shows the winners' method: a
// pet-or-tech mishap that creates a workplace consequence
// somebody must undo (a cat emails a resignation, joins the
// standup and gets promoted, approves a holiday request HR
// must reverse). R3 adopts that method with a fresh
// consequence none of the sampled lines use: the cat orders
// 40 bags of cat food on the company card, and finance wants
// the cat's signature — the excuse ends in paperwork only the
// cat can complete.

// Candidate excuses drafted for this entry (each <= 120 chars):
const CANDIDATES: string[] = [
  // R3 winner: cat orders on company card, finance wants cat's signature.
  "Sorry I'm late — my cat ordered 40 bags of cat food on the company card, and finance wants the cat's signature.",
  // R2 standing line: triple escalation, workplace-mirror final twist.
  "Sorry I'm late — my toddler hid my shoes and backups, then charged me a juice box and scheduled my performance review.",
  // Toddler-standup variant: toddler commits parent to shipping Friday.
  "Sorry I'm late — my toddler took my standup, committed me to shipping Friday, and my team believed her.",
  // Lift variant: face scan decides the employee is a visitor.
  "I'm late — the lift scanned my face, decided I was a visitor, and made me sign in as a guest of myself.",
];

// Pairwise elimination notes (local tournament, brief order):
// - Lift vs toddler-standup: the lift line is fresh but has
//   no workplace consequence to undo; the standup line ends
//   in renegotiation. Standup holds.
// - Toddler-standup vs R2 standing: both are toddler lines;
//   R2's judged #1695 shows the toddler-shoes family is spent,
//   and the standup variant still opens on the toddler.
//   Neither proves itself past the band's cat-consequence
//   method. Both out against the winner.
// - Final, R3 winner vs R2 standing: the winner adopts the
//   band-proven mishap-plus-consequence method, names the
//   workplace (company card, finance) inside the twist, and
//   lands its reversal — paperwork only the cat can sign —
//   in the final words. It wins the twist, concrete-detail
//   and freshness criteria at 113 chars vs R2's 118. R3 wins.
//
// Winner: names the lateness up front, one concrete morning
// mishap, escalates into finance paperwork, and pays off on
// the final words, with no traffic, alarm or oversleeping.
const WINNER =
  "Sorry I'm late — my cat ordered 40 bags of cat food on the company card, and finance wants the cat's signature.";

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
  // the standing entry, never repeat it, so the R2 line is kept
  // in the candidate field only as the pairwise opponent and
  // the program refuses to ever write it again.
  const R2_STANDING = CANDIDATES[1];
  if (line === R2_STANDING) {
    throw new Error("winner must differ from the R2 standing line");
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
