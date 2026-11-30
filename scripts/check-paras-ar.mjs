import fs from "fs";

const dictSrc = fs.readFileSync("src/i18n/dictionary.ts", "utf8");
const existing = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  existing.add((m[1] || m[2] || m[3] || "").trim());
}

const src = fs.readFileSync("src/data/knowledge.ts", "utf8");
const bodies = [...src.matchAll(/body:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) =>
  m[1].replace(/\\n/g, "\n").replace(/\\"/g, '"'),
);
const missing = [];
for (const body of bodies) {
  for (const para of body.split("\n\n").filter(Boolean)) {
    const k = para.replace(/\s+/g, " ").trim();
    if (!existing.has(k)) missing.push(k);
  }
}
console.log("paragraph missing:", missing.length);
for (const k of missing) console.log("-", k.slice(0, 120));
