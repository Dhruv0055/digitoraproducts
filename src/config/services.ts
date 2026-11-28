export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceCategory {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  purpose: string;
  subServices: string[];
  benefits: string[];
  deliverables: string[];
  workflow: ServiceWorkflowStep[];
  faqs: ServiceFAQ[];
  ctaLabel: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    number: "01",
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "Fast, responsive websites and web applications built with clean code for reliability and long-term growth.",
    purpose:
      "Your website is often the first place potential clients evaluate your business. We build structured, maintainable websites and web applications designed for speed, mobile usability, and clear inquiry conversion.",
    subServices: [
      "Business websites",
      "Landing pages",
      "Web applications",
      "Responsive frontend engineering",
      "CMS & content configuration",
      "Third-party API integrations",
    ],
    benefits: [
      "Fast loading times across desktop and mobile devices",
      "Clean, modular code that is straightforward to maintain and extend",
      "Direct integration with contact forms, booking tools, and WhatsApp",
      "Semantic HTML and technical SEO built in from the start",
    ],
    deliverables: [
      "Production-ready Next.js or React website",
      "Structured configuration files for straightforward content updates",
      "Contact and lead capture setup with validation",
      "Deployment configuration and technical documentation",
    ],
    workflow: [
      {
        step: "01",
        title: "Scope & Structure",
        description:
          "We review your goals, page structure, and integration requirements.",
      },
      {
        step: "02",
        title: "Design & Layout",
        description:
          "We align on visual direction and responsive layouts before coding.",
      },
      {
        step: "03",
        title: "Development",
        description:
          "We build the frontend, backend routes, and third-party connections.",
      },
      {
        step: "04",
        title: "Testing & Launch",
        description:
          "We check cross-device behavior, forms, and metadata before going live.",
      },
    ],
    faqs: [
      {
        question: "What technologies do you use for website development?",
        answer:
          "We primarily build with Next.js, React, TypeScript, Tailwind CSS, Node.js, and Supabase or MySQL depending on the project requirements.",
      },
      {
        question: "Will I be able to update text and projects later?",
        answer:
          "Yes. We organize site content cleanly in structured configuration files or integrate a CMS so routine updates are simple.",
      },
    ],
    ctaLabel: "Discuss Website Development",
  },
  {
    number: "02",
    slug: "web-design-and-ui-ux",
    title: "Web Design & UI/UX",
    shortDescription:
      "Clear, distinctive interfaces and user flows designed to communicate your offering and guide visitors naturally.",
    purpose:
      "Good design makes complex offerings easy to understand. We create responsive layouts, design systems, and interactive prototypes tailored to your brand and audience.",
    subServices: [
      "Website design",
      "Website redesign",
      "User interface design",
      "User experience design",
      "Responsive mobile layouts",
      "Interactive Figma prototypes",
    ],
    benefits: [
      "Clear visual hierarchy so visitors understand what you offer right away",
      "Consistent typography, spacing, and brand colors across every page",
      "Reduced friction in inquiry, booking, and navigation flows",
      "Organized Figma files ready for development",
    ],
    deliverables: [
      "Page wireframes and user flow structure",
      "Visual design system (typography, color tokens, components)",
      "Desktop and mobile UI screens in Figma",
      "Clickable prototype for review before development",
    ],
    workflow: [
      {
        step: "01",
        title: "Content & Flow",
        description:
          "We organize your pages and key user actions into a clear structure.",
      },
      {
        step: "02",
        title: "Visual Direction",
        description:
          "We establish typography, color usage, and layout rhythm.",
      },
      {
        step: "03",
        title: "UI Design",
        description:
          "We design desktop and mobile views with attention to readability.",
      },
      {
        step: "04",
        title: "Handoff or Build",
        description:
          "We hand off clean Figma files or build the interface directly.",
      },
    ],
    faqs: [
      {
        question: "Can you redesign our existing website?",
        answer:
          "Yes. We review your current website, keep what works for your brand, and modernize the layout, typography, and mobile usability.",
      },
    ],
    ctaLabel: "Plan a Design Project",
  },
  {
    number: "03",
    slug: "ai-automation",
    title: "AI Automation",
    shortDescription:
      "Practical workflow automations that connect your forms, CRM, and messaging tools to reduce manual work.",
    purpose:
      "Manual copy-pasting between forms, spreadsheets, CRMs, and email slows down small teams. We build dependable workflow automations that handle routine handoffs automatically.",
    subServices: [
      "Business workflow automation",
      "n8n, Make and Zapier integrations",
      "Lead capture & CRM syncing",
      "Automated follow-up sequences",
      "Webhook & API pipelines",
      "Notification & reporting workflows",
    ],
    benefits: [
      "Eliminate repetitive data entry across disconnected business tools",
      "Route incoming inquiries to the right person without delay",
      "Keep CRM records and notifications consistent",
      "Maintain human oversight where decisions matter",
    ],
    deliverables: [
      "Workflow map and integration plan",
      "Configured n8n, Make, or custom API pipelines",
      "Error handling and alert notifications",
      "Documentation for your team",
    ],
    workflow: [
      {
        step: "01",
        title: "Process Review",
        description:
          "We map your current manual steps to find high-value automation points.",
      },
      {
        step: "02",
        title: "Pipeline Design",
        description:
          "We define triggers, data formatting, and fallback rules.",
      },
      {
        step: "03",
        title: "Build & Connect",
        description:
          "We connect your forms, CRM, email, and messaging tools.",
      },
      {
        step: "04",
        title: "Test & Handover",
        description:
          "We test edge cases and hand over a documented workflow.",
      },
    ],
    faqs: [
      {
        question: "Do we need to switch to new software to use automation?",
        answer:
          "No. We build automations around the tools you already use, connecting them through APIs and webhooks.",
      },
    ],
    ctaLabel: "Discuss AI Automation",
  },
  {
    number: "04",
    slug: "ai-chatbots-and-agents",
    title: "AI Chatbots & Agents",
    shortDescription:
      "Custom AI assistants trained on your business information to answer questions, qualify leads, and support customers.",
    purpose:
      "Customers often ask questions outside business hours. We build focused AI chatbots and agents that provide accurate answers from your approved information and hand off qualified leads cleanly.",
    subServices: [
      "Website AI chatbots",
      "WhatsApp & messaging assistants",
      "Lead qualification agents",
      "Customer support automation",
      "Knowledge-base grounding",
      "Human handoff workflows",
    ],
    benefits: [
      "Respond promptly to customer questions around the clock",
      "Collect structured project or booking details automatically",
      "Ground replies in your approved service and policy documents",
      "Escalate complex requests directly to your team",
    ],
    deliverables: [
      "Custom-configured AI assistant or agent",
      "Prompt rules, scope guardrails, and fallback logic",
      "CRM or email lead handoff integration",
      "Testing and usage guidelines",
    ],
    workflow: [
      {
        step: "01",
        title: "Knowledge Gathering",
        description:
          "We organize the approved FAQs, service details, and rules the assistant should use.",
      },
      {
        step: "02",
        title: "Agent Design",
        description:
          "We define conversation flows, tone, and human escalation triggers.",
      },
      {
        step: "03",
        title: "Integration",
        description:
          "We connect the assistant to your website, WhatsApp, or CRM.",
      },
      {
        step: "04",
        title: "Testing",
        description:
          "We test common questions and edge cases before deployment.",
      },
    ],
    faqs: [
      {
        question: "How do you prevent an AI chatbot from giving inaccurate answers?",
        answer:
          "We restrict responses to your approved business information and configure clear handoffs to a human team member when a question falls outside scope.",
      },
    ],
    ctaLabel: "Discuss AI Chatbots & Agents",
  },
  {
    number: "05",
    slug: "seo-services",
    title: "SEO Services",
    shortDescription:
      "Technical SEO, on-page structure, and speed optimization to help the right clients find your business.",
    purpose:
      "A well-built website should also be easy for search engines to understand. We improve site speed, metadata, semantic structure, and local search signals.",
    subServices: [
      "Technical SEO audits",
      "On-page optimization",
      "Local SEO setup",
      "Page speed & Core Web Vitals",
      "Sitemap & schema markup",
      "Search readiness improvements",
    ],
    benefits: [
      "Clean indexing, canonical URLs, sitemaps, and structured data",
      "Faster page loading across mobile and desktop",
      "Clearer local visibility for service-area businesses",
      "Practical fixes without vague marketing jargon",
    ],
    deliverables: [
      "Technical SEO and performance audit",
      "Metadata, heading hierarchy, and schema implementation",
      "Sitemap, robots.txt, and Open Graph setup",
      "Performance optimization checklist",
    ],
    workflow: [
      {
        step: "01",
        title: "Site Audit",
        description:
          "We check indexing, speed bottlenecks, metadata, and mobile usability.",
      },
      {
        step: "02",
        title: "Technical Fixes",
        description:
          "We resolve structural issues, broken links, and canonical tags.",
      },
      {
        step: "03",
        title: "On-Page Refinement",
        description:
          "We refine page titles, descriptions, and structured data.",
      },
      {
        step: "04",
        title: "Verification",
        description:
          "We verify performance and search readiness metrics.",
      },
    ],
    faqs: [
      {
        question: "Can you optimize an existing website?",
        answer:
          "Yes. We regularly audit and improve existing sites for technical SEO, metadata, and loading speed.",
      },
    ],
    ctaLabel: "Request an SEO Audit",
  },
  {
    number: "06",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "Tailored CRMs, internal dashboards, booking systems, and QR ordering platforms built around your operations.",
    purpose:
      "When spreadsheets or generic SaaS tools no longer fit how your business runs, we build focused software tailored to your exact workflows and roles.",
    subServices: [
      "Custom CRM systems",
      "Internal business dashboards",
      "Booking & scheduling platforms",
      "QR-based ordering systems",
      "Database design & management",
      "Custom API development",
    ],
    benefits: [
      "Built around your team's actual process and user roles",
      "Centralized data instead of scattered spreadsheets",
      "Clean validation and structured permissions",
      "Full ownership without per-seat software bloat",
    ],
    deliverables: [
      "Requirements and database schema design",
      "Role-based web application",
      "API layer and data export options",
      "Deployment and user documentation",
    ],
    workflow: [
      {
        step: "01",
        title: "Workflow Mapping",
        description:
          "We study how your team handles orders, leads, or records today.",
      },
      {
        step: "02",
        title: "System Design",
        description:
          "We design the database schema, user roles, and core screens.",
      },
      {
        step: "03",
        title: "Iterative Build",
        description:
          "We develop core modules in milestones for early review.",
      },
      {
        step: "04",
        title: "Deployment",
        description:
          "We deploy securely and walk your team through daily usage.",
      },
    ],
    faqs: [
      {
        question: "Can a custom CRM or internal tool start small and grow later?",
        answer:
          "Yes. We recommend launching with your core workflow first, then adding modules or automations as your needs expand.",
      },
    ],
    ctaLabel: "Scope Custom Software",
  },
  {
    number: "07",
    slug: "branding-and-creative-design",
    title: "Branding & Creative Design",
    shortDescription:
      "Consistent visual identity, social media creatives, video editing, and motion graphics for digital channels.",
    purpose:
      "A clear visual identity helps your business look cohesive across your website, social channels, and client presentations.",
    subServices: [
      "Brand identity systems",
      "Graphic design",
      "Social media creatives",
      "Video editing",
      "Motion graphics",
      "Digital content assets",
    ],
    benefits: [
      "Consistent typography, colors, and visual style across channels",
      "Clean, purposeful creative assets instead of generic templates",
      "Edited video and motion graphics tailored for web and social",
      "Reusable brand templates for your team",
    ],
    deliverables: [
      "Brand color, typography, and visual guidelines",
      "Social media creative templates",
      "Edited video and motion graphic exports",
      "Organized source files",
    ],
    workflow: [
      {
        step: "01",
        title: "Discovery",
        description:
          "We review your audience, positioning, and visual preferences.",
      },
      {
        step: "02",
        title: "Direction",
        description:
          "We define the color, typography, and graphic approach.",
      },
      {
        step: "03",
        title: "Production",
        description:
          "We design the brand assets, creatives, or video edits.",
      },
      {
        step: "04",
        title: "Delivery",
        description:
          "We deliver export-ready and source files.",
      },
    ],
    faqs: [
      {
        question: "Can branding be combined with a new website project?",
        answer:
          "Yes. Many clients align their brand identity first and carry that visual system directly into their website.",
      },
    ],
    ctaLabel: "Start a Branding Project",
  },
  {
    number: "08",
    slug: "maintenance-and-support",
    title: "Maintenance & Support",
    shortDescription:
      "Ongoing website updates, bug fixes, hosting support, and performance care to keep your systems dependable.",
    purpose:
      "Websites and integrations need regular care as dependencies evolve and business needs change. We provide reliable technical support after launch.",
    subServices: [
      "Website maintenance",
      "Hosting & deployment support",
      "Bug fixes & troubleshooting",
      "Performance improvements",
      "Content & feature updates",
    ],
    benefits: [
      "Prompt troubleshooting when issues or API changes arise",
      "Regular dependency and security checks",
      "Steady performance and responsiveness refinements",
      "A technical partner familiar with your codebase",
    ],
    deliverables: [
      "Scheduled health checks and package updates",
      "Bug fixes and regression testing",
      "Hosting, DNS, and deployment support",
      "Agreed feature and content updates",
    ],
    workflow: [
      {
        step: "01",
        title: "Review",
        description:
          "We inspect your repository, hosting setup, and integrations.",
      },
      {
        step: "02",
        title: "Stabilize",
        description:
          "We resolve immediate bugs or outdated dependencies.",
      },
      {
        step: "03",
        title: "Maintain",
        description:
          "We handle agreed updates and support requests.",
      },
      {
        step: "04",
        title: "Improve",
        description:
          "We roll out new sections or refinements as needed.",
      },
    ],
    faqs: [
      {
        question: "Do you maintain websites that DIGITORA did not originally build?",
        answer:
          "In many cases, yes. We start with a quick review of your codebase and hosting setup to confirm we can support it cleanly.",
      },
    ],
    ctaLabel: "Request Support",
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((s) => s.slug === slug);
}
