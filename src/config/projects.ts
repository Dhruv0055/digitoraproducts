export type WorkFilterCategory =
  | "All Projects"
  | "Web Development"
  | "Web Design"
  | "Custom Software"
  | "Automation";

export type ProjectKind = "website" | "n8n" | "software";

export type ProjectStatus = "Live Website" | "Architecture Preview" | "Demonstration";

export interface ProjectItem {
  id: string;
  kind: ProjectKind;
  slug: string;
  title: string;
  subtitle: string;
  ctaHeading: string;
  category: string;
  posterCategoryLabel: string;
  filterCategories: Exclude<WorkFilterCategory, "All Projects">[];
  description: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  image?: string;
  imageWidth: number;
  imageHeight: number;
  browserLabel: string;
  liveUrl?: string;
  caseStudyUrl: string;
  status: ProjectStatus;
  featured: boolean;
}

export const workFilterCategories: WorkFilterCategory[] = [
  "All Projects",
  "Web Development",
  "Web Design",
  "Custom Software",
  "Automation",
];

export const projects: ProjectItem[] = [
  {
    id: "01",
    kind: "website",
    slug: "zync-studio",
    title: "Zync Studio",
    subtitle: "CREATIVE AGENCY PORTFOLIO",
    ctaHeading: "Want to showcase your studio’s work?",
    category: "Creative Agency / Web Design",
    posterCategoryLabel: "01 / WEB DESIGN",
    filterCategories: ["Web Design", "Web Development"],
    description: "A portfolio for Zync Socials that puts the Surat agency’s campaigns and brand identities front and centre.",
    overview: "The Zync Studio concept introduces Zync Socials through a rotating selection of client work. Visitors can explore individual projects, browse the creative archive or start a project enquiry.",
    challenge: "A single portfolio needed to show how the studio works across food, fashion and entertainment while giving each brand its own visual identity.",
    solution: "An interactive shelf of campaign covers gives visitors a quick look at the range of work. Dedicated project pages make room for each brand’s story and the creative archive keeps more examples within reach.",
    features: ["Interactive campaign gallery", "Individual project pages", "Creative archive", "Project enquiries"],
    technologies: ["React", "TypeScript", "Vite", "Motion", "Vercel"],
    image: "/images/screenshots/zync-hazelwolf.webp",
    imageWidth: 2160,
    imageHeight: 1215,
    browserLabel: "zync-socials.vercel.app",
    liveUrl: "https://zync-socials.vercel.app/",
    caseStudyUrl: "/work/zync-studio",
    status: "Demonstration",
    featured: true,
  },
  {
    id: "02",
    kind: "website",
    slug: "jivani-skin-clinic",
    title: "Jivani Skin Clinic",
    subtitle: "CLINICAL WEBSITE PLATFORM",
    ctaHeading: "Need a similar website?",
    category: "Healthcare / Web Development",
    posterCategoryLabel: "02 / WEB APPLICATION",
    filterCategories: ["Web Development", "Web Design"],
    description:
      "A modern dermatology and skincare website featuring treatment information, consultation booking and a bilingual digital experience.",
    overview:
      "A high-trust clinical web platform designed for Dr. Ruchi Goti's dermatology and aesthetic practice, combining clear treatment discovery, doctor credentials, bilingual navigation, and direct appointment booking.",
    challenge:
      "Patients searching for dermatology care needed fast access to treatment details, doctor qualifications, and clinic hours in both English and Gujarati without navigating cluttered medical templates.",
    solution:
      "Engineered a clean, responsive Next.js clinical website with structured treatment pages, bilingual language switching, clear clinic timing and location details, and direct appointment and phone call triggers.",
    features: [
      "Appointment booking",
      "Treatment showcase",
      "Bilingual support",
      "Responsive website design",
      "Direct contact integration",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/screenshots/jivani-skin-clinic.png",
    imageWidth: 3840,
    imageHeight: 2160,
    browserLabel: "jivaniskinclinic.vercel.app",
    liveUrl: "https://jivaniskinclinic.vercel.app/",
    caseStudyUrl: "/work/jivani-skin-clinic",
    status: "Live Website",
    featured: true,
  },
  {
    id: "03",
    kind: "website",
    slug: "praval-jewels",
    title: "Praval Jewels",
    subtitle: "LUXURY JEWELLERY WEBSITE",
    ctaHeading: "Looking to build an online jewellery showcase?",
    category: "Luxury Retail / Web Development",
    posterCategoryLabel: "03 / WEB APPLICATION",
    filterCategories: ["Web Development", "Web Design"],
    description:
      "An elegant digital jewellery showcase designed to present collections, provide precious metal pricing information and support store appointments.",
    overview:
      "A refined digital showroom for certified and hallmarked gold, diamond, and silver jewellery—pairing editorial typography with live precious metal rate visibility, an interactive price calculator, and VIP store visit booking.",
    challenge:
      "Luxury jewellery buyers want to browse curated collections and check current gold and silver rates transparently before visiting a physical showroom.",
    solution:
      "Designed and built a warm, high-contrast retail showcase featuring a live 24K/22K/18K gold and silver rate ticker, interactive price calculator, collection explorer, order tracking, and VIP appointment booking.",
    features: [
      "Jewellery collection showcase",
      "Gold and silver rate integration",
      "Jewellery price calculator",
      "VIP appointment booking",
      "Premium responsive interface",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/screenshots/praval-jewels.png",
    imageWidth: 3840,
    imageHeight: 2160,
    browserLabel: "praval-jewels-one.vercel.app",
    liveUrl: "https://praval-jewels-one.vercel.app/",
    caseStudyUrl: "/work/praval-jewels",
    status: "Live Website",
    featured: true,
  },
  {
    id: "04",
    kind: "website",
    slug: "ryqon-digitals",
    title: "Ryqon Digitals",
    subtitle: "DIGITAL AGENCY PLATFORM",
    ctaHeading: "Need a website for your agency?",
    category: "Digital Agency / Web Development",
    posterCategoryLabel: "04 / WEB APPLICATION",
    filterCategories: ["Web Development", "Web Design"],
    description:
      "A modern digital agency platform designed to showcase development services, marketing capabilities and generate business inquiries.",
    overview:
      "A conversion-focused agency web platform presenting full-stack web development, mobile application capabilities, and performance marketing services alongside structured inquiry flows.",
    challenge:
      "Prospective clients evaluating a full-service digital partner needed to understand technical capabilities, mobile app stacks, and service expectations quickly across desktop and mobile.",
    solution:
      "Built a crisp, responsive Next.js platform featuring clear service architecture, an interactive mobile capability preview, structured FAQs, and direct project inquiry pathways.",
    features: [
      "Service showcase",
      "Lead generation interface",
      "Mobile application showcase",
      "Responsive website architecture",
      "Business inquiry integration",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/screenshots/ryqon-digitals.png",
    imageWidth: 3840,
    imageHeight: 2160,
    browserLabel: "ryqon-digitals.vercel.app",
    liveUrl: "https://ryqon-digitals.vercel.app/",
    caseStudyUrl: "/work/ryqon-digitals",
    status: "Live Website",
    featured: true,
  },
  {
    id: "05",
    kind: "website",
    slug: "mahadev-fitness-gym",
    title: "Mahadev Fitness Gym",
    subtitle: "FITNESS WEBSITE PLATFORM",
    ctaHeading: "Want a website for your fitness business?",
    category: "Fitness & Wellness / Web Development",
    posterCategoryLabel: "05 / WEB APPLICATION",
    filterCategories: ["Web Development", "Web Design"],
    description:
      "A bold fitness website designed to showcase gym facilities, training programs, memberships and simplify customer inquiries.",
    overview:
      "A high-energy local fitness platform built to highlight strength zones, Olympic free weights, certified trainers, class schedules, and direct membership inquiries via WhatsApp.",
    challenge:
      "Local gym members needed a fast mobile experience to explore training facilities, view shift timings, and inquire about memberships without friction.",
    solution:
      "Crafted a bold, dark-contrast fitness website with dedicated sections for classes, facilities, results, membership plans, location details, and one-tap WhatsApp inquiry integration.",
    features: [
      "Fitness class showcase",
      "Gym facility information",
      "Membership inquiries",
      "WhatsApp integration",
      "Responsive design",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/screenshots/mahadev-fitness-gym.png",
    imageWidth: 3840,
    imageHeight: 2160,
    browserLabel: "mahadevfitness-five.vercel.app",
    // Configurable live URL
    liveUrl: "https://mahadevfitness-five.vercel.app/",
    caseStudyUrl: "/work/mahadev-fitness-gym",
    status: "Live Website",
    featured: true,
  },
  {
    id: "06",
    kind: "software",
    slug: "qr-cafe-dine-management",
    title: "QR Cafe & Dine Management",
    subtitle: "QR ORDERING SYSTEM",
    ctaHeading: "Need an automated restaurant ordering system?",
    category: "Custom Software / Restaurant Automation",
    posterCategoryLabel: "06 / ARCHITECTURE PREVIEW",
    filterCategories: ["Custom Software", "Automation"],
    description:
      "A QR-based restaurant ordering system architecture designed to connect customer ordering, digital menus and kitchen operations.",
    overview:
      "A full-stack restaurant automation and contactless dining architecture enabling guests to scan table-specific QR codes for instant digital menus and place orders synced directly to a real-time Kitchen Display System (KDS).",
    challenge:
      "During peak dining hours, manual order taking and paper tickets create delays between table guests, floor staff, and the kitchen.",
    solution:
      "Architected a zero-install web ordering flow tied to dynamic table QR codes, paired with WebSocket-synchronized Kitchen Display System (KDS) views, automated kitchen order tickets (KOT), and a restaurant management interface.",
    features: [
      "Table-specific QR menus",
      "Contactless ordering",
      "Kitchen Display System",
      "Automated kitchen order tickets",
      "Real-time order synchronization",
      "Restaurant management interface",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "WebSockets",
    ],
    imageWidth: 1920,
    imageHeight: 1080,
    browserLabel: "architecture://qr-cafe-dine-management",
    caseStudyUrl: "/work/qr-cafe-dine-management",
    status: "Architecture Preview",
    featured: true,
  },
  {
    id: "07",
    kind: "n8n",
    slug: "ai-invoice-processing-lab",
    title: "AI Invoice Processing Lab",
    subtitle: "INTELLIGENT DOCUMENT PROCESSING",
    ctaHeading: "Need to automate invoice processing?",
    category: "n8n Workflow / Intelligent Document Processing",
    posterCategoryLabel: "07 / N8N WORKFLOW",
    filterCategories: ["Automation"],
    description:
      "An n8n workflow that transforms uploaded PDF invoices into structured, validated business data using Gemini AI or local extraction rules.",
    overview:
      "A document processing demonstration built to reduce manual invoice data entry. A PDF upload form feeds text into a dual-mode extraction workflow, returning supplier details, invoice identifiers, dates, currency, subtotal, tax and total in structured JSON and a readable results page.",
    challenge:
      "Invoices arrive in different layouts, and manually transcribing their information can introduce missing fields, incorrect dates and calculation errors. Businesses need a reviewable result without automatically treating extracted data as approved.",
    solution:
      "Built an 18-node self-hosted n8n workflow with native PDF text extraction, deterministic local rules, optional Gemini-powered structured extraction, an offline fallback for AI errors, and a validation gate that flags incomplete or inconsistent results for human review.",
    features: [
      "Text-based PDF invoice upload",
      "Gemini AI or offline extraction",
      "Structured JSON invoice data",
      "Required-field and date validation",
      "Subtotal, tax and total reconciliation",
      "Error fallback and human review",
      "Readable processing results",
    ],
    technologies: ["n8n", "Google Gemini", "JavaScript", "PDF Text Extraction", "JSON"],
    imageWidth: 1920,
    imageHeight: 1080,
    browserLabel: "n8n / Invoice Processing Lab",
    caseStudyUrl: "/work/ai-invoice-processing-lab",
    status: "Demonstration",
    featured: true,
  },

];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };

  const prev = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0];
  return { prev, next };
}
