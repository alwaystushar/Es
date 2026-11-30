/**
 * Builds Arabic dictionary additions for missing UI + data strings,
 * then patches src/i18n/dictionary.ts.
 */
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const dictPath = "src/i18n/dictionary.ts";
const dictSrc = fs.readFileSync(dictPath, "utf8");
const existing = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  existing.add((m[1] || m[2] || m[3] || "").trim());
}

/** Hand-authored UI + high-priority strings */
const ui = {
  Menu: "القائمة",
  Close: "إغلاق",
  Overview: "نظرة عامة",
  "Learning Outcomes": "مخرجات التعلم",
  "Course Outline": "مخطط الدورة",
  Trainer: "المدرب",
  FAQs: "الأسئلة الشائعة",
  Reviews: "المراجعات",
  "Register Now": "سجّل الآن",
  "Program Fee": "رسوم البرنامج",
  "Choose Your Session": "اختر جلستك",
  "Select Date": "اختر التاريخ",
  "Select Location": "اختر الموقع",
  "Coming soon": "قريبًا",
  Online: "عن بُعد",
  Riyadh: "الرياض",
  "What will you learn?": "ماذا ستتعلم؟",
  Previous: "السابق",
  Next: "التالي",
  "Previous seminar": "الندوة السابقة",
  "Next seminar": "الندوة التالية",
  "Previous reason": "السبب السابق",
  "Next reason": "السبب التالي",
  "Frequently Asked Questions": "الأسئلة الشائعة",
  "Get in touch": "تواصل معنا",
  "Full name": "الاسم الكامل",
  "Mobile number": "رقم الجوال",
  "How can we help?": "كيف يمكننا مساعدتك؟",
  "I am contacting you as": "أتواصل معكم بصفتي",
  "Organization (Optional)": "المؤسسة (اختياري)",
  "Enter your full name": "أدخل اسمك الكامل",
  "Enter your email address": "أدخل بريدك الإلكتروني",
  "Enter your mobile number": "أدخل رقم جوالك",
  "Enter your organization": "أدخل اسم مؤسستك",
  "Describe your enquiry or requirements": "صف استفسارك أو متطلباتك",
  "Select: Individual / Professional or Organization": "اختر: فرد / مهني أو مؤسسة",
  "Individual / Professional": "فرد / مهني",
  Organization: "مؤسسة",
  "Submit Request": "إرسال الطلب",
  "Get in touch form": "نموذج التواصل",
  "Riyadh, Saudi Arabia": "الرياض، المملكة العربية السعودية",
  "Let's start learning something together": "لنبدأ التعلّم معًا",
  "Let's begin with one conversation": "لنبدأ بمحادثة واحدة",
  "About the Expert": "عن الخبير",
  "Qualifications & Credentials": "المؤهلات والاعتمادات",
  "Areas of Expertise": "مجالات الخبرة",
  "Programs Delivered": "البرامج المقدَّمة",
  "About the Seminar": "عن الندوة",
  "After the Seminar": "بعد الندوة",
  "Register to Attend": "سجّل للحضور",
  "View Profile": "عرض الملف",
  "Meet our experts": "تعرّف على خبرائنا",
  "Meet your trainer": "تعرّف على مدربك",
  "ES Learning Experts": "خبراء إي إس ليرنينغ",
  "Upcoming Seminars": "الندوات القادمة",
  "No seminars match your search. Try adjusting the filters.":
    "لا توجد ندوات تطابق بحثك. جرّب تعديل عوامل التصفية.",
  "Thank you. Your registration request is ready for the ES Learning team.":
    "شكرًا لك. طلب تسجيلك جاهز لفريق إي إس ليرنينغ.",
  "Professional Program": "برنامج مهني",
  "Participant Reviews": "مراجعات المشاركين",
  "Program modules": "وحدات البرنامج",
  "HRDF Fee Refund Request.": "طلب استرداد رسوم هدف.",
  "Dec 2nd, 2026": "٢ ديسمبر ٢٠٢٦",
  "Our principles shape every learning experience": "مبادئنا تشكّل كل تجربة تعلّم",
  "Practitioner expertise at the heart of learning": "خبرة الممارسين في قلب التعلّم",
  "Explore programs led by our experts": "استكشف البرامج التي يقدّمها خبراؤنا",
  "Explore experts by discipline, discover their professional backgrounds and see the programs they deliver.":
    "استكشف الخبراء حسب التخصص، واكتشف خلفياتهم المهنية والبرامج التي يقدّمونها.",
  "Our experts combine specialist knowledge with professional practice to create learning experiences grounded in real workplace challenges.":
    "يجمع خبراؤنا بين المعرفة المتخصصة والممارسة المهنية لصنع تجارب تعلّم مبنية على تحديات العمل الحقيقية.",
  "Discover professional training programs designed to strengthen your expertise and support your career development.":
    "اكتشف برامج تدريب مهنية صُممت لتقوية خبرتك ودعم تطور مسارك المهني.",
  "What Is the BPM Professional Program?": "ما هو برنامج محترف إدارة عمليات الأعمال؟",
  "Learn the fundamentals of BPM, then apply them to an end-to-end process improvement journey—from current-state analysis and gap assessment to future-state design and actionable recommendations.":
    "تعلّم أساسيات إدارة العمليات ثم طبّقها في رحلة تحسين شاملة—من تحليل الوضع الحالي وتقييم الفجوات إلى تصميم الحالة المستقبلية والتوصيات القابلة للتنفيذ.",
  "Program modules follow the process improvement journey from understanding through implementation.":
    "تتبع وحدات البرنامج رحلة تحسين العمليات من الفهم إلى التنفيذ.",
  "Programs are delivered by experienced practitioners who connect specialist knowledge with workplace realities.":
    "تُقدَّم البرامج عبر ممارسين ذوي خبرة يربطون المعرفة المتخصصة بواقع بيئة العمل.",
  "Common questions about enrollment, schedules and certification will appear here.":
    "ستظهر هنا الأسئلة الشائعة حول التسجيل والجداول والشهادات.",
  "Session topics, workshops and applied project milestones will appear here.":
    "ستظهر هنا موضوعات الجلسات وورش العمل ومعالم المشروع التطبيقي.",
  "Understand BPM fundamentals and identify gaps between the current and desired states.":
    "افهم أساسيات إدارة العمليات وحدد الفجوات بين الوضع الحالي والمطلوب.",
  "Model processes and use data to identify problems and their root causes.":
    "نمذج العمليات واستخدم البيانات لتحديد المشكلات وأسبابها الجذرية.",
  "Redesign processes and build a practical To-Be model.": "أعد تصميم العمليات وابنِ نموذجًا عمليًا للحالة المستقبلية.",
  "Develop recommendations and an implementation plan, complete an applied project and prepare for the BPT-PS exam.":
    "طوّر توصيات وخطة تنفيذ، وأكمل مشروعًا تطبيقيًا واستعد لامتحان BPT-PS.",
  "Practical Tools": "أدوات عملية",
  "Practitioner-Led Expertise": "خبرة يقودها الممارسون",
  "Local Understanding": "فهم محلي",
  "Interested in Training with ES Learning?": "مهتم بالتدريب مع إي إس ليرنينغ؟",
  "Explore Training Programs": "استكشف البرامج التدريبية",
  "Join Our Expert Network": "انضم إلى شبكة خبرائنا",
  Upcoming: "القادمة",
  "Past Seminars": "الندوات السابقة",
  "Please enter your full name.": "يرجى إدخال اسمك الكامل.",
  "Please enter a valid email address.": "يرجى إدخال بريد إلكتروني صالح.",
  "Please enter a valid mobile number.": "يرجى إدخال رقم جوال صالح.",
  "Add your name, a valid email, mobile number, and a message of at least 12 characters.":
    "أضف اسمك وبريدًا صالحًا ورقم جوال ورسالة لا تقل عن ١٢ حرفًا.",
  "Email address": "البريد الإلكتروني",
  Name: "الاسم",
  "Email Address": "البريد الإلكتروني",
  Contact: "تواصل",
  Other: "أخرى",
};

function walkDataStrings() {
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
      if (existing.has(k) || ui[k]) continue;
      missing.push(k);
    }
  }
  return [...new Set(missing)];
}

const curatedPath = "scripts/ar-curated.json";
const curated = fs.existsSync(curatedPath) ? JSON.parse(fs.readFileSync(curatedPath, "utf8")) : {};

const dataMissing = walkDataStrings();
const additions = { ...ui, ...curated };
let skipped = 0;
for (const k of dataMissing) {
  if (additions[k] || existing.has(k)) continue;
  skipped++;
}

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

const lines = Object.entries(additions)
  .filter(([k]) => !existing.has(k))
  .map(([k, v]) => `  "${esc(k)}": "${esc(v)}",`);

if (!lines.length) {
  console.log("No new dictionary keys to add.");
  process.exit(0);
}

const insert = `\n  /* —— Arabic coverage expansion —— */\n${lines.join("\n")}\n`;
const next = dictSrc.replace(/\n\};\s*$/, `${insert}};\n`);
fs.writeFileSync(dictPath, next);
console.log(`Added ${lines.length} keys. Skipped untranslated data: ${skipped}.`);
