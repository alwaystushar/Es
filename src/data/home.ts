export const navigation = [
  { label: "About Us", href: "/about" },
  { label: "Training Programs", href: "/programs" },
  { label: "Webinars", href: "/seminars" },
  { label: "Services", href: "/#areas" },
  { label: "Partners", href: "/partners" },
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const mobileNavigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Webinars", href: "/seminars" },
  { label: "Trainee", href: "/experts" },
  { label: "Services", href: "/#areas" },
  { label: "Partners", href: "/partners" },
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const stats = [
  { value: "10,000+", label: "Participants trained" },
  { value: "86+", label: "Public & private organizations" },
  { value: "300+", label: "Training program" },
  { value: "4,100", label: "Hours of applied learning" },
  { value: "95%", label: "Participant satisfaction" },
] as const;

export const whyItems = [
  {
    title: "Rooted in the Local Context",
    description:
      "We bring global knowledge into the context of the Saudi workplace, addressing the needs of professionals and organizations.",
    icon: "/assets/icons/why-frame.svg",
    iconWidth: 40,
    iconHeight: 40,
  },
  {
    title: "Established Global Methodologies",
    description: "Our programs draw on internationally recognized methodologies relevant to each field.",
    icon: "/assets/icons/why-group-a.svg",
    iconWidth: 36,
    iconHeight: 36,
  },
  {
    title: "Expertise Shaped by Practice",
    description:
      "Our programs are led by experienced practitioners who connect specialist knowledge with the realities of the workplace.",
    icon: "/assets/icons/why-group-c.svg",
    iconWidth: 34,
    iconHeight: 32,
  },
  {
    title: "Knowledge Made Practical",
    description: "We turn ideas into practical tools and exercises you can use directly in your role.",
    icon: "/assets/icons/why-group-b.svg",
    iconWidth: 35,
    iconHeight: 35,
  },
] as const;

export const programAreas = [
  {
    slug: "training-consulting",
    title: "Training Consulting",
    description:
      "Lead productive discussions, encourage participation, and turn meetings and workshops into meaningful outcomes.",
    image: "/assets/images/area-facilitation-v2.webp",
    alt: "Professionals collaborating around a laptop during a workshop",
    crop: { left: "-6.84%", top: "-5.37%", width: "113.69%", height: "110.72%" },
  },
  {
    slug: "executive-education-leadership",
    title: "Executive Education & Leadership Development",
    description:
      "Set clear objectives and develop meaningful indicators to track performance and guide decisions.",
    image: "/assets/images/area-strategy-v2.webp",
    alt: "Professional working on a laptop in a bright office",
    crop: { left: "-46.94%", top: "-13.61%", width: "161.11%", height: "156.90%" },
  },
  {
    slug: "coaching",
    title: "Coaching",
    description:
      "Understand how work gets done, document and improve processes, and develop clearer, more effective policies.",
    image: "/assets/images/area-process-v2.webp",
    alt: "Two colleagues reviewing work together",
    crop: { left: "-5.04%", top: "0%", width: "110.08%", height: "107.11%" },
  },
  {
    slug: "professional-soft-skills",
    title: "Professional & Soft Skills",
    description:
      "Develop expertise in governance, risk, information security, and specialized technology disciplines.",
    image: "/assets/images/area-technology.webp",
    alt: "Team reviewing technology governance materials",
    crop: { left: "-7.74%", top: "-15.39%", width: "123.20%", height: "119.98%" },
  },
  {
    slug: "organizational-academies",
    title: "Organizational Academies: Establishment & Operation",
    description:
      "Understand user needs, develop new ideas, and design better services and solutions.",
    image: "/assets/images/area-innovation-v2.webp",
    alt: "Two professionals reviewing a laptop outdoors at night",
    crop: { left: "-28.80%", top: "-9.65%", width: "152.93%", height: "148.93%" },
  },
  {
    slug: "signature-offers-process-excellence",
    title: "Signature offers: Process Excellence · Facilitation",
    description:
      "Improve performance and efficiency through practical quality and excellence tools.",
    image: "/assets/images/area-excellence.webp",
    alt: "Professional using a tablet with a coastal view behind him",
    crop: { left: "-9.11%", top: "-6.14%", width: "109.11%", height: "106.26%" },
  },
] as const;

export const homeFeaturedPrograms = [
  {
    slug: "bpm-professional",
    badge: "Exclusive to ES Learning",
    category: "Process & Policy Management",
    title: "Business Process Management Professional",
    description:
      "From process management fundamentals to analysis, future-state design and actionable recommendations.",
    image: "/assets/images/programs/home-card-bpm-v2.webp",
    alt: "Two professionals reviewing documents together",
    rating: "4.8",
    reviews: "(61)",
    duration: "5 days",
    price: "8,400",
    compareAt: "10,000",
  },
  {
    slug: "advanced-bpm",
    badge: "Exclusive to ES Learning",
    category: "Process & Policy Management",
    title: "Advanced Business Process Management",
    description:
      "Advanced tools for process analysis, complex problem-solving and consulting project management.",
    image: "/assets/images/programs/home-card-advanced-bpm-v2.webp",
    alt: "Professional presenting against a digital analytics backdrop",
    rating: "4.8",
    reviews: "(61)",
    duration: "5 days",
    price: "8,400",
    compareAt: "10,000",
  },
  {
    slug: "service-innovation-design",
    badge: "Public Program",
    category: "Innovation & Entrepreneurship",
    title: "Service Innovation & Design",
    description: "Understand market needs and develop stronger services through prototyping and testing.",
    image: "/assets/images/programs/home-card-innovation-v2.webp",
    alt: "Professionals collaborating around a table in a bright office",
    rating: "4.8",
    reviews: "(61)",
    duration: "5 days",
    price: "1,500",
    compareAt: "2,000",
  },
  {
    slug: "process-documentation-pdxel",
    badge: "Public Program",
    category: "Process & Policy Management",
    title: "Professional Process Documentation (PDxel)",
    description:
      "A practical approach to capturing, documenting and modeling processes using BPMN 2.0 and EPC.",
    image: "/assets/images/programs/home-card-pdxel-v2.webp",
    alt: "Three colleagues talking and laughing in an office",
    rating: "4.8",
    reviews: "(61)",
    duration: "5 days",
    price: "1,500",
    compareAt: "2,000",
  },
] as const;

export const featuredPrograms = [
  {
    slug: "developing-internal-policies",
    title: "Developing internal policies for organizations",
    image: "/assets/images/program-policies.webp",
    alt: "Two professionals reviewing documents together",
    crop: { left: "-64.17%", top: "-43.92%", width: "276.82%", height: "138.17%" },
    rating: "4.8",
    reviews: "61 Reviews",
    duration: "15 days",
    hours: "64h",
    price: "2,000",
    compareAt: "2,500",
  },
  {
    slug: "project-governance",
    title: "Project Governance",
    image: "/assets/images/program-governance.webp",
    alt: "Presenter speaking in front of a highway analytics display",
    crop: { left: "-15.16%", top: "-2.99%", width: "126.26%", height: "71.21%" },
    rating: "4.8",
    reviews: "61 Reviews",
    duration: "15 days",
    hours: "64h",
    price: "2,000",
    compareAt: "2,500",
  },
  {
    slug: "data-analysis-power-bi",
    title: "Data analysis using Power BI software",
    image: "/assets/images/program-powerbi.webp",
    alt: "Colleagues discussing a report in a modern office",
    crop: { left: "-5.56%", top: "-17.65%", width: "186.58%", height: "105.23%" },
    rating: "4.8",
    reviews: "61 Reviews",
    duration: "15 days",
    hours: "64h",
    price: "2,000",
    compareAt: "2,500",
  },
  {
    slug: "rapid-business-process-improvement",
    title: "Rapid Improvement of Business Processes...",
    image: "/assets/images/program-improvement.webp",
    alt: "Professional reviewing work at a desk",
    crop: { left: "-56.22%", top: "-42.36%", width: "212.59%", height: "119.9%" },
    rating: "4.8",
    reviews: "61 Reviews",
    duration: "15 days",
    hours: "64h",
    price: "2,000",
    compareAt: "2,500",
  },
] as const;

export const articles = [
  {
    slug: "choose-your-career-path",
    category: "Career Development",
    title: "Choose Your Career Path",
    excerpt: "Identify skill gaps and find the right learning for your next step.",
    image: "/assets/images/article-career.webp",
    alt: "Learners seated in a training room",
  },
  {
    slug: "turn-strategy-into-results",
    category: "Strategic Planning",
    title: "Turn Strategy into Results",
    excerpt: "Align goals, track progress, and improve performance.",
    image: "/assets/images/article-strategy.webp",
    alt: "Professional working on a laptop in a blue-lit workspace",
  },
  {
    slug: "make-work-more-efficient",
    category: "Process Management",
    title: "Make Work More Efficient",
    excerpt: "Improve processes, reduce complexity, and work smarter.",
    image: "/assets/images/article-process.webp",
    alt: "Two professionals shaking hands in an office",
  },
] as const;

export const partners = [
  { name: "INIFAC", src: "/assets/logos/partner-inifac.webp", width: 1630, height: 614, logoWidth: "7.2737rem", logoHeight: "3.4278rem" },
  { name: "IAF", src: "/assets/logos/partner-iaf.webp", width: 853, height: 228, logoWidth: "11.0263rem", logoHeight: "4.0682rem" },
  { name: "TregearBPM", src: "/assets/logos/partner-tregear.webp", width: 288, height: 174, logoWidth: "5.6253rem", logoHeight: "3.3751rem" },
  { name: "Leadership Strategies", src: "/assets/logos/partner-leadership.webp", width: 360, height: 140, logoWidth: "7.1439rem", logoHeight: "2.7782rem" },
  { name: "The Grove", src: "/assets/logos/partner-grove.webp", width: 1000, height: 230, logoWidth: "8.4609rem", logoHeight: "1.946rem" },
  { name: "DETECON Consulting", src: "/assets/logos/partner-detecon.webp", width: 685, height: 211, logoWidth: "9.2867rem", logoHeight: "5.2191rem" },
] as const;

/** Footer nav — Figma 3129:65148 (two untitled columns, no section headings) */
export const footerNavPrimary = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Webinars", href: "/seminars" },
  { label: "Services", href: "/#areas" },
] as const;

export const footerNavSecondary = [
  { label: "For Organization", href: "/organization" },
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Partners", href: "/partners" },
  { label: "Contact Us", href: "/contact" },
] as const;

/** @deprecated Prefer footerNavPrimary / footerNavSecondary */
export const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Training Programs", href: "/programs" },
  { label: "Webinars", href: "/seminars" },
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const legalLinks = [
  { label: "Terms & Condition", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Quality Policy", href: "/quality" },
] as const;
