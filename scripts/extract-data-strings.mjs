import fs from "fs";
import path from "path";

const dictSrc = fs.readFileSync("src/i18n/dictionary.ts", "utf8");
const keys = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  keys.add((m[1] || m[2] || m[3] || "").trim());
}

const files = [
  "src/data/seminars.ts",
  "src/data/experts.ts",
  "src/data/programs.ts",
  "src/data/about.ts",
  "src/data/contact.ts",
  "src/data/knowledge.ts",
  "src/data/partners.ts",
  "src/data/home.ts",
];

const missing = new Set();
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const s = fs.readFileSync(file, "utf8");
  for (const m of s.matchAll(/:\s*"((?:[^"\\]|\\.){3,})"/g)) {
    const k = m[1].replace(/\\"/g, '"').replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    if (!k) continue;
    if (/^\/|^https?:|^#|^assets\/|^\d+$|\.webp|\.svg|\.png|\.jpg/.test(k)) continue;
    if (/^[a-z0-9-]+$/.test(k) && k.length < 24) continue; // slugs
    if (keys.has(k)) continue;
    missing.add(k);
  }
}

console.log(`missing data strings: ${missing.size}`);
for (const k of [...missing].sort((a, b) => a.length - b.length)) {
  console.log(JSON.stringify(k));
}
