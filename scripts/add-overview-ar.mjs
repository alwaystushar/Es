import fs from "fs";

const path = "src/i18n/dictionary.ts";
let src = fs.readFileSync(path, "utf8");

const add = {
  "Understand the current process and identify gaps.": "افهم العملية الحالية وحدد الفجوات.",
  "Redesign processes and create an implementable To-Be model.":
    "أعد تصميم العمليات وأنشئ نموذجًا مستقبليًا قابلًا للتنفيذ.",
  "Build recommendations and an actionable implementation plan.": "ابنِ توصيات وخطة تنفيذ قابلة للتطبيق.",
  "Complete an applied project and prepare for the BPT-PS exam.":
    "أكمل مشروعًا تطبيقيًا واستعد لامتحان BPT-PS.",
};

const existing = new Set();
for (const m of src.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  existing.add((m[1] || m[2] || m[3] || "").trim());
}

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

const lines = Object.entries(add)
  .filter(([k]) => !existing.has(k))
  .map(([k, v]) => `  "${esc(k)}": "${esc(v)}",`);

if (!lines.length) {
  console.log("nothing");
  process.exit(0);
}

src = src.replace(/\n\};\s*$/, `\n  /* —— overview bullets —— */\n${lines.join("\n")}\n};\n`);
fs.writeFileSync(path, src);
console.log(`added ${lines.length}`);
