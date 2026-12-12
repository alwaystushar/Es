export const aboutHero = {
  title: "Building capabilities for better performance",
  body: "A Saudi training and capability\u2011development company that builds and runs in\u2011house capability systems.",
  image: "/assets/images/about/hero-classroom.png",
  imageAlt: "Learners in a classroom workshop",
  field: "/assets/images/about/hero-field.svg",
  mask: "/assets/images/about/hero-mask.svg",
} as const;

export const aboutFoundations = [
  {
    title: "Built for Saudi Entities",
    description:
      "Serving government, semi-government, and private-sector entities across the Kingdom, with tailored programs aligned with client needs and TVTC, HRDF, and procurement requirements.",
    image: "/assets/images/about/foundations/foundation-1.png",
    alt: "Kingdom Centre tower illuminated over Riyadh at night",
  },
  {
    title: "Exclusive process excellence",
    description:
      "ES Learning exclusively delivers BPTrends, PDXel, and SprintPiP programs across the GCC, adapting internationally recognized methodologies to each client’s processes and language through five exclusive partnerships.",
    image: "/assets/images/about/foundations/foundation-2.png",
    alt: "Two professionals reviewing training materials in an amphitheatre",
  },
  {
    title: "Measured on the job",
    description:
      "We track all four Kirkpatrick levels, verify workplace application at 30, 60, and 90 days, and report outcomes through a unified impact dashboard.",
    image: "/assets/images/about/foundations/foundation-3.png",
    alt: "Two professionals reviewing a document together",
  },
  {
    title: "We build and run academies.",
    description:
      "We don’t stop at the design. We establish corporate academies, run their programs, faculty and platforms day to day, and hand them over to a ready in-house team when the client wants.",
    image: "/assets/images/about/foundations/foundation-4.png",
    alt: "Facilitator presenting to participants seated in an amphitheatre",
  },
] as const;

export const aboutMission = {
  globe: "/assets/images/about/mission-globe-v2.svg",
  mission: {
    title: "Our Mission",
    body: "To deliver programs that combine knowledge, application and experience building skills with lasting workplace value.",
  },
  vision: {
    title: "Our Vision",
    body: "To help build the skills and capabilities that enable professionals and organizations to perform better.",
  },
} as const;

export const aboutValues = [
  {
    title: "Practical application",
    description: "We turn ideas into practical tools and exercises you can use directly in your role.",
    icon: "/assets/images/about/values/icon-innovation.svg",
  },
  {
    title: "Sustainable development",
    description: "We build lasting capabilities that support continuous growth.",
    icon: "/assets/images/about/values/icon-integrity.svg",
  },
  {
    title: "Quality",
    description: "We hold every experience to a high standard of quality.",
    icon: "/assets/images/about/values/icon-excellence.svg",
  },
  {
    title: "Innovation",
    description: "We adapt our programs to evolving workplace needs.",
    icon: "/assets/images/about/values/icon-collaboration.svg",
  },
] as const;

/**
 * imagePosition — tweak framing here only.
 *   x / y     → object-position (left/right, top/bottom)
 *   offsetX / offsetY → extra nudge in px/rem (use when x/y alone don’t move enough)
 * Examples: { x: "50%", y: "20%" }  |  { x: "center", y: "top", offsetY: "1rem" }
 */
export const aboutExperts = [
  {
    name: "Imran Al-Mikhlafi",
    role: "Certified business process management expert",
    image: "/assets/images/experts/card-1.webp",
    imagePosition: { x: "50%", y: "18%", offsetX: "0px", offsetY: "0px" },
  },
  {
    name: "Imran Al-Mikhlafi",
    role: "Certified business process management expert",
    image: "/assets/images/experts/expert-2.webp",
    imagePosition: { x: "50%", y: "12%", offsetX: "0px", offsetY: "0px" },
  },
  {
    name: "Imran Al-Mikhlafi",
    role: "Certified business process management expert",
    image: "/assets/images/experts/expert-3.webp",
    imagePosition: { x: "50%", y: "10%", offsetX: "0px", offsetY: "0px" },
  },
  {
    name: "Imran Al-Mikhlafi",
    role: "Certified business process management expert",
    image: "/assets/images/experts/card-4.webp",
    imagePosition: { x: "48%", y: "22%", offsetX: "0px", offsetY: "0px" },
  },
] as const;

export const aboutJourney = {
  title: "Two Development Paths. One Goal: Stronger Performance.",
  body: "Choose the path that fits—whether you're developing your own skills or seeking training for your organization.",
} as const;
