const { mkdirSync, writeFileSync } = require("node:fs");

const sentence = "I survived a hundred drizzles, but one gust flipped me inside out while you hopped a puddle and called me dramatic before your nine o'clock meeting, so per union rules I filed for divorce.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
console.log(sentence);
console.log(`Character count: ${sentence.length}`);
