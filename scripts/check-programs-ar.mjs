import fs from "fs";

const dictSrc = fs.readFileSync("src/i18n/dictionary.ts", "utf8");
const existing = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  existing.add((m[1] || m[2] || m[3] || "").trim());
}

for (const file of ["src/data/programs.ts", "src/data/about.ts", "src/data/home.ts", "src/data/contact.ts", "src/data/partners.ts"]) {
  const src = fs.readFileSync(file, "utf8");
  const missing = new Set();
  for (const m of src.matchAll(/:\s*"((?:[^"\\]|\\.){3,})"/g)) {
    const k = m[1].replace(/\\"/g, '"').replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    if (!k) continue;
    if (/^\/|^https?:|^#|^assets\/|^\d+$|\.webp|\.svg|\.png|\.jpg|^[\d.%+-]+$|rem$/.test(k)) continue;
    if (/^[a-z0-9-]+$/.test(k) && k.length < 40) continue;
    if (/^\d/.test(k) && k.length < 12) continue; // prices like 8,400
    if (!existing.has(k)) missing.add(k);
  }
  console.log(`\n=== ${file} missing ${missing.size} ===`);
  for (const k of [...missing].slice(0, 30)) console.log("-", k.slice(0, 110));
}
