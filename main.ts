import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: it works now. i changed 14 things at once and i refuse to learn which one fixed it";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
