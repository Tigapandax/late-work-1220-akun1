// thinking: The prompt wants the funniest one-line excuse for being late to work, at most 160 characters.
// thinking: Avoid traffic/alarm clichés; a specific, believable-but-absurd animal hostage situation lands in one read.
// thinking: The tuna negotiation is the punchline, so end on it without extra explanation.
// thinking_revised: Kept the cat-on-the-horn detail because it explains the delay publicly, making the absurd excuse feel oddly verifiable.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — my neighbor's cat locked itself in my car, sat on the horn, and I had to negotiate its release with a can of tuna.";

const limit = 160;
if (entry.length > limit) throw new Error(`entry too long: ${entry.length}/${limit}`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
console.log(`chars: ${entry.length}/${limit}`);
