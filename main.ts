// Explain Your Job to Grandma in One Line — make.fun entry
// One sentence, at most 25 words: a modern job (training chatbots)
// explained so grandma gets it and laughs. Device: "start with Grandpa".
// Revision: "chatbots" names the job in grandma-plain words (criterion 1),
// the Grandpa-saying-sorry comparison carries the laugh (criteria 2-3),
// and tea keeps it at the kitchen table.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I teach chatbots to apologize politely, Grandma — like teaching Grandpa to say sorry, so let's start with him over tea.";

// Gate self-validation (sealed scorer: UTF-8 text of 1-200 characters;
// brief: a single sentence of at most 25 words).
const words = LINE.trim().split(/\s+/).length;
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (LINE.length < 1 || LINE.length > 200) throw new Error("gate: length");
if (words > 25) throw new Error("brief: over 25 words");
if (sentences !== 1) throw new Error("brief: not a single sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars, ${words} words`);
