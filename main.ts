// Product review of being human: one sentence, star rating at the end.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const verdict =
  "Requires eight hours of charging daily, leaks feelings at " +
  "inconvenient moments, and still calls this the premium " +
  "experience. ★★☆☆☆";

const words = verdict.trim().split(/\s+/).length;
const chars = [...verdict].length;
if (words > 25) {
  throw new Error(`review is ${words} words; brief caps it at 25`);
}
if (chars > 180) {
  throw new Error(`review is ${chars} chars; gate caps it at 180`);
}
if (!verdict.endsWith("★★☆☆☆")) {
  throw new Error("star rating must close the review");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict, "utf8");

const stored = readFileSync("/output/entry.txt", "utf8");
if (stored !== verdict) {
  throw new Error("stored review differs from the verdict above");
}
console.log(`two stars for humanity (${words} words, ${chars} chars)`);
