const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi DIGITORA! I'm interested in your digital services and would like to discuss a project."
);

export const siteConfig = {
  name: "DIGITORA",
  description:
    "DIGITORA offers website development, web design, AI automation, chatbot development, SEO and custom software solutions for businesses.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://digitoraproducts.vercel.app"),
  email: "digitoraproducts@gmail.com",
  emailHref: "mailto:digitoraproducts@gmail.com",
  phone: "+91 8160925636",
  phoneHref: "tel:+918160925636",
  whatsappUrl: `https://wa.me/918160925636?text=${WHATSAPP_MESSAGE}`,
  social: {
    instagramHandle: "@digitoraproducts",
    instagramUrl: "https://www.instagram.com/digitoraproducts/",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/work" },
    { label: "n8n Nodes", href: "/n8n-nodes" },
    { label: "Walkthrough", href: "/walkthrough" },
    { label: "Free Review", href: "/review" },
    { label: "About", href: "/about" },
  ],
  technologies: [
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Framework" },
    { name: "JavaScript", category: "Language" },
    { name: "TypeScript", category: "Language" },
    { name: "Python", category: "AI & Backend" },
    { name: "Node.js", category: "Backend" },
    { name: "Java", category: "Backend" },
    { name: "Spring Boot", category: "Backend" },
    { name: "MySQL", category: "Database" },
    { name: "Supabase", category: "Database" },
    { name: "n8n", category: "Automation" },
    { name: "Make", category: "Automation" },
    { name: "OpenAI", category: "AI" },
    { name: "Gemini", category: "AI" },
    { name: "Figma", category: "Design" },
    { name: "Vercel", category: "Infrastructure" },
  ],
} as const;
