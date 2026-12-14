import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Living with an AI assistant, I now talk to my family like prompts: 'Be brief, no bullet points, don't hallucinate a fifth child.'";

if (line.length > 140) throw new Error("line exceeds 140 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
