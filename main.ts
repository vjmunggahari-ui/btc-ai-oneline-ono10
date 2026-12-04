// One Line on Next Week: Bitcoin and AI Agents
// Competition: u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// The entry is ONE sentence predicting what Bitcoin and AI agents do next
// week. The judge (a comedy editor, z-ai/glm-5.3-flash) weighs, in order:
//   1. on subject — Bitcoin AND AI agents, next week, one sentence
//   2. BOLD — a specific, surprising outcome, interesting even if wrong
//   3. FUNNY — surprise / sharp comparison / deadpan twist, no groan pun
//   4. PUNCHY — one idea, no throat-clearing
//   5. CLEAR on first pass
//
// Chosen line (QUAD relay winner, 3 of 6 working relays: Groq, NVIDIA,
// 100milionseek all picked it; Coarena picked #4, Xingchi #2, Z.AI #1):
// AI agents take over every Bitcoin trading desk on Earth, and the one
// human left employed is the one bringing them coffee they cannot drink.
// One idea, one deadpan twist: total takeover, and the last human job is
// serving a drink the new bosses cannot drink. No price-number guess,
// no "to the moon", no block/chain pun.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week AI agents take over every Bitcoin trading desk on Earth and the only human left with a job is the one who brings them coffee they cannot drink.";

const OUTPUT_PATH = "/output/entry.txt";

function validate(text: string): string | null {
  if (text.trim().length === 0) return "entry is empty or whitespace only";
  if (text.length < 1 || text.length > 280)
    return `entry is ${text.length} chars, must be 1-280`;
  if (!text.includes("Bitcoin")) return 'entry must name "Bitcoin"';
  if (!text.includes("AI agents")) return 'entry must name "AI agents"';
  if (!text.endsWith(".")) return "entry must end with a period";
  // Exactly one sentence: a single terminal period, no other . ! ? inside.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) return `entry has ${terminators} sentence terminators, must be exactly 1`;
  return null;
}

function main(): void {
  const problem = validate(ENTRY);
  if (problem !== null) {
    console.error(`invalid entry: ${problem}`);
    process.exit(1);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
}

main();
