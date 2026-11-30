import fs from "fs";

const path = "src/i18n/dictionary.ts";
let src = fs.readFileSync(path, "utf8");
const key =
  "If you bring practical and training experience in one of our specialist areas, we'd be pleased to hear from you.";
const ar =
  "إذا كانت لديك خبرة عملية وتدريبية في أحد مجالاتنا المتخصصة، يسعدنا التواصل معك.";

if (src.includes(key.slice(0, 40))) {
  console.log("already present");
  process.exit(0);
}

const line = `  "${key.replace(/"/g, '\\"')}": "${ar}",\n`;
src = src.replace(/\n\};\s*$/, `\n${line}};\n`);
fs.writeFileSync(path, src);
console.log("added");
