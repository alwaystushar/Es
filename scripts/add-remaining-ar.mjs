import fs from "fs";

const path = "src/i18n/dictionary.ts";
let src = fs.readFileSync(path, "utf8");

const add = {
  "Previous program": "البرنامج السابق",
  "Next program": "البرنامج التالي",
  "Program filters": "عوامل تصفية البرامج",
  "Seminar filters": "عوامل تصفية الندوات",
  "Program sections": "أقسام البرنامج",
  "Register for this program": "سجّل في هذا البرنامج",
  Breadcrumb: "مسار التنقل",
  "Contact information and form": "معلومات التواصل والنموذج",
  "Expert profile details": "تفاصيل ملف الخبير",
  "Register to attend": "سجّل للحضور",
  "Rated 4.8 out of 5": "تقييم ٤٫٨ من ٥",
  "out of 5 stars": "من ٥ نجوم",
  "Select program date": "اختر تاريخ البرنامج",
  "Select program location": "اختر موقع البرنامج",
  Article: "المقال",
  Audience: "الجمهور",
  Primary: "رئيسي",
  Mobile: "الجوال",
  "Identify waste and improve outcomes through structured application of Lean Six Sigma tools.":
    "حدد الهدر وحسّن النتائج عبر تطبيق منظم لأدوات لين ستة سيغما.",
  "Facilitate strategic planning workshops with visual tools that structure discussions and accelerate progress.":
    "يسّر ورش التخطيط الاستراتيجي بأدوات بصرية تنظّم النقاش وتسرّع التقدّم.",
  "Two professionals reviewing documents at a desk": "مهنيان يراجعان وثائق على مكتب",
  "Professionals collaborating around a laptop in a modern office":
    "مهنيون يتعاونون حول حاسوب محمول في مكتب حديث",
  "Facilitator presenting to a team in a bright workshop space":
    "ميسّر يقدّم لفريق في مساحة ورشة مضيئة",
  "Professionals collaborating at a table during a workshop":
    "مهنيون يتعاونون حول طاولة خلال ورشة عمل",
  "Team reviewing plans on a wall during a strategy session":
    "فريق يراجع خططًا على جدار خلال جلسة استراتيجية",
  "Professionals reviewing process documentation together": "مهنيون يراجعون توثيق العمليات معًا",
  "Participants in traditional attire seated in a workshop amphitheatre":
    "مشاركون بزي تقليدي جالسون في مدرّج ورشة عمل",
  "Jan 15–19, 2025": "١٥–١٩ يناير ٢٠٢٥",
  "Mar 10–14, 2025": "١٠–١٤ مارس ٢٠٢٥",
  "May 5–9, 2025": "٥–٩ مايو ٢٠٢٥",
  Jeddah: "جدة",
  "Imran Al-Mikhlafi": "عمران المخلافي",
  username: "اسم المستخدم",
  "Meeting & Workshop Facilitation": "تيسير الاجتماعات وورش العمل",
  "Strategic Planning": "التخطيط الاستراتيجي",
  "Process Management": "إدارة العمليات",
  "Presenter speaking into a microphone at a seminar": "مقدّم يتحدث في ميكروفون خلال ندوة",
  "Professional working on a laptop during a seminar session":
    "مهني يعمل على حاسوب محمول خلال جلسة ندوة",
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
  console.log("nothing to add");
  process.exit(0);
}

src = src.replace(/\n\};\s*$/, `\n  /* —— remaining UI / alts —— */\n${lines.join("\n")}\n};\n`);
fs.writeFileSync(path, src);
console.log(`added ${lines.length}`);
