import fs from "fs";

const dictSrc = fs.readFileSync("src/i18n/dictionary.ts", "utf8");
const existing = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  existing.add((m[1] || m[2] || m[3] || "").trim());
}

const src = fs.readFileSync("src/data/knowledge.ts", "utf8");
const fields = ["title", "excerpt", "body", "intro", "lead", "takeaway", "caption", "alt", "heading"];
const missing = [];
for (const m of src.matchAll(/:\s*"((?:[^"\\]|\\.){8,})"/g)) {
  let k = m[1].replace(/\\"/g, '"').replace(/\\n/g, "\n");
  // T() normalizes whitespace
  const normalized = k.replace(/\s+/g, " ").trim();
  if (/^\/|\.webp|slug/.test(k)) continue;
  if (/^[a-z0-9-]+$/.test(k)) continue;
  if (!existing.has(normalized) && !existing.has(k)) {
    missing.push(normalized.slice(0, 100));
  }
}
console.log("knowledge-ish missing:", missing.length);
for (const k of [...new Set(missing)].slice(0, 40)) console.log("-", k);
