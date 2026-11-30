import fs from "fs";

const path = "src/i18n/dictionary.ts";
let src = fs.readFileSync(path, "utf8");

const add = {
  "BPM Foundations": "أساسيات إدارة عمليات الأعمال",
  "Core BPM concepts, process types and how processes contribute to organizational performance.":
    "مفاهيم إدارة العمليات الأساسية وأنواع العمليات وكيف تسهم في أداء المؤسسة.",
  "Understanding the Current Process": "فهم العملية الحالية",
  "Assess the current state, collect information and identify gaps and opportunities.":
    "قيّم الوضع الحالي، واجمع المعلومات، وحدد الفجوات والفرص.",
  "Process Analysis": "تحليل العمليات",
  "Use data and structured techniques to find root causes and opportunities for improvement.":
    "استخدم البيانات والأساليب المنظمة لإيجاد الأسباب الجذرية وفرص التحسين.",
  "Process Redesign": "إعادة تصميم العمليات",
  "Design future-state processes and develop a roadmap for implementation.":
    "صمّم عمليات الحالة المستقبلية وضع خارطة طريق للتنفيذ.",
  "Recommendations & Implementation": "التوصيات والتنفيذ",
  "Prepare recommendations and an implementation plan, applying the learning through the final project.":
    "أعد التوصيات وخطة التنفيذ، وطبّق ما تعلمته عبر المشروع النهائي.",
  "Highly practical program. I applied the frameworks directly in my next project.":
    "برنامج عملي جدًا. طبّقت الأطر مباشرة في مشروعي التالي.",
  "Imran brings the content to life with real-world examples. Excellent trainer.":
    "يُحيي عمران المحتوى بأمثلة من الواقع. مدرب ممتاز.",
  "Solid content and well-structured delivery. I would recommend this to any process professional.":
    "محتوى قوي وتقديم منظم. أنصح به أي محترف في العمليات.",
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

src = src.replace(/\n\};\s*$/, `\n  /* —— program outline / reviews —— */\n${lines.join("\n")}\n};\n`);
fs.writeFileSync(path, src);
console.log(`added ${lines.length}`);
