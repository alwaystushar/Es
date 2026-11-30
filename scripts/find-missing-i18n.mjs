import fs from "fs";
import path from "path";

const dictSrc = fs.readFileSync("src/i18n/dictionary.ts", "utf8");
const keys = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  keys.add((m[1] || m[2] || m[3] || "").trim());
}

function walk(dir, acc = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p, acc);
    else if (/\.(tsx|ts)$/.test(f.name)) acc.push(p);
  }
  return acc;
}

const files = walk("src").filter((p) => !p.includes("dictionary.ts"));
const missing = new Map();

function add(raw) {
  const k = String(raw || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!k || k.length < 2) return;
  if (keys.has(k)) return;
  missing.set(k, (missing.get(k) || 0) + 1);
}

for (const file of files) {
  const s = fs.readFileSync(file, "utf8");
  for (const m of s.matchAll(/<T>([^<]+)<\/T>/g)) add(m[1]);
  for (const m of s.matchAll(/tr\(\s*locale\s*,\s*["']([^"']+)["']\s*\)/g)) add(m[1]);
  for (const m of s.matchAll(/<Eyebrow>([^<]+)<\/Eyebrow>/g)) add(m[1]);
  for (const m of s.matchAll(/RevealLines[^>]*>\s*\n?\s*([^<{]+?)\s*\n?\s*<\/RevealLines>/g)) add(m[1]);
}

const sorted = [...missing.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
console.log(`dict keys: ${keys.size}`);
console.log(`missing T/tr/Eyebrow/RevealLines: ${sorted.length}`);
for (const [k, c] of sorted) console.log(`${c}\t${JSON.stringify(k)}`);
