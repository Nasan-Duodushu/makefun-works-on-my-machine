// The excuse after "it works on my machine", confessed in one line.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const confession =
  "It works on my machine because there the payments API was just a file " +
  "called final_v2_REAL.json — and it never once said no.";

const words = confession.split(/\s+/).filter(Boolean);
if (words.length < 8) throw new Error("confession is too thin to believe");
if (confession.length > 200) {
  throw new Error(`confession runs ${confession.length} chars, cap is 200`);
}

const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
await mkdir(dirname(target), { recursive: true });
await writeFile(target, confession + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`${confession.length} chars, ${words.length} words: ${confession}`);
