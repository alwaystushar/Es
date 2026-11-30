import fs from "fs";

const dictSrc = fs.readFileSync("src/i18n/dictionary.ts", "utf8");
const existing = new Set();
for (const m of dictSrc.matchAll(/^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w ]*))\s*:/gm)) {
  existing.add((m[1] || m[2] || m[3] || "").trim());
}

const check = [
  "Find your perfect course.",
  "Search programs",
  "Previous program",
  "Next program",
  "Program filters",
  "Seminar filters",
  "Program sections",
  "Register for this program",
  "Breadcrumb",
  "Contact information and form",
  "Expert profile details",
  "Register to attend",
  "Rated 4.8 out of 5",
  "Page not found",
  "Privacy Policy",
  "Quality Policy",
  "Terms & Condition",
  "4 Pm",
  "Find your next program",
  "Let's start learning something together",
  "All",
  "Resources",
  "News",
  "4 min",
  "12 November 2026",
  "Introduction",
  "All Subject Areas",
  "Select Enquiry Type",
  "That page is not part of the ES Learning site.",
  "out of 5 stars",
];

for (const k of check) {
  console.log(`${existing.has(k) ? "OK" : "MISS"}\t${k}`);
}
