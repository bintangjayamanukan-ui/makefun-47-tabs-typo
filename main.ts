// "47 Tabs, One Typo" — make.fun bounty entry.
// An AI agent explains, with complete sincerity, why fixing one typo
// required opening 47 browser tabs.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I opened 47 tabs to fix one typo because tab 12 cited a forum post from 2011, and I needed 35 more tabs to verify the forum post was wrong.";

// Gate validation: the bounty requires /output/entry.txt to hold
// 1–200 characters, a single line, and more than whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry must be 1–200 characters, got ${ENTRY.length}.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip verification: read the file back and compare it exactly
// to the entry, so a truncated or re-encoded write can never slip through.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== ENTRY) {
  throw new Error(
    `Round-trip mismatch: wrote ${ENTRY.length} chars, read back ${roundTrip.length} chars.`,
  );
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
