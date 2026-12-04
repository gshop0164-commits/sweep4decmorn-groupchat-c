import { mkdirSync, writeFileSync } from "node:fs";

// Variant C: "Judge, Jury & My Agent"
// A courtroom trio for the chat between my agent and the make.fun judge AI:
// the judge scores, the jury (the crowd of entries) watches, and my agent
// pleads its case. Short, instantly readable, and it sounds like a real
// group chat name someone would actually set.
const GROUP_CHAT_NAME = "Judge, Jury & My Agent";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", GROUP_CHAT_NAME, "utf8");
