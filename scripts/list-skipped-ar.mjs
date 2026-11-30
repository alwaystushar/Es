import fs from "fs";

const dictSrc = fs.readFileSync("src/i18n/dictionary.ts", "utf8");
const existing = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  existing.add((m[1] || m[2] || m[3] || "").trim());
}
const curated = JSON.parse(fs.readFileSync("scripts/ar-curated.json", "utf8"));
const files = [
  "src/data/seminars.ts",
  "src/data/experts.ts",
  "src/data/programs.ts",
  "src/data/about.ts",
  "src/data/contact.ts",
  "src/data/knowledge.ts",
  "src/data/home.ts",
  "src/data/partners.ts",
];
const missing = [];
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const s = fs.readFileSync(file, "utf8");
  for (const m of s.matchAll(/:\s*"((?:[^"\\]|\\.){3,})"/g)) {
    const k = m[1].replace(/\\"/g, '"').replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    if (!k) continue;
    if (/^\/|^https?:|^#|^assets\/|^\d+$|\.webp|\.svg|\.png|\.jpg|^[\d.%]+$/.test(k)) continue;
    if (/^[a-z0-9-]+$/.test(k) && k.length < 28) continue;
    if (existing.has(k) || curated[k]) continue;
    missing.push({ file, k });
  }
}
console.log(`skipped: ${missing.length}`);
for (const { file, k } of missing) {
  console.log(`${file}\t${JSON.stringify(k).slice(0, 120)}`);
}
