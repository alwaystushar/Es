import fs from "fs";

const path = "src/i18n/dictionary.ts";
let src = fs.readFileSync(path, "utf8");

const add = {
  "Keep building your knowledge": "واصل بناء معرفتك",
  "Explore our training programs or stay informed about upcoming seminars and professional events.":
    "استكشف برامجنا التدريبية أو ابقَ على اطلاع بالندوات والفعاليات المهنية القادمة.",
  "View Upcoming Seminars": "عرض الندوات القادمة",
  "View All": "عرض الكل",
  "Please select how you are contacting us.": "يرجى اختيار صفة التواصل معنا.",
  "Please describe how we can help (at least 10 characters).":
    "يرجى وصف كيف يمكننا مساعدتك (١٠ أحرف على الأقل).",
  Company: "الشركة",
  "For Organization": "للمؤسسات",
  Legal: "الشؤون القانونية",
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

src = src.replace(/\n\};\s*$/, `\n  /* —— seminar / contact leftovers —— */\n${lines.join("\n")}\n};\n`);
fs.writeFileSync(path, src);
console.log(`added ${lines.length}`);
