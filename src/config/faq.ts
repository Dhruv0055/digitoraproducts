export interface FAQItem {
  number: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    number: "01",
    question: "What services does DIGITORA provide?",
    answer:
      "DIGITORA provides end-to-end digital solutions across AI Automation (AI agents, chatbots, workflow automation), Website & Web Application Development, Web Design & UI/UX, SEO & Digital Growth, Custom Software & CRM Development, Creative & Branding (including video editing and motion graphics), and ongoing Website Maintenance.",
  },
  {
    number: "02",
    question: "How much does website development cost?",
    answer:
      "Pricing depends on project scope, page count, custom design requirements, backend functionality, and third-party integrations. After a brief discovery call, we provide a clear, itemized proposal tailored to your requirements.",
  },
  {
    number: "03",
    question: "Can you automate my business workflows?",
    answer:
      "Yes. If your team spends time on repetitive inquiry replies, manual lead entry, CRM updates, or moving data between tools, we build reliable automations using n8n, Make, Zapier, and custom APIs alongside OpenAI or Gemini.",
  },
  {
    number: "04",
    question: "Do you build custom CRM systems?",
    answer:
      "Yes. We design and engineer focused custom CRMs, internal dashboards, booking platforms, and QR-based ordering systems tailored to your exact operational rules without unnecessary SaaS bloat.",
  },
  {
    number: "05",
    question: "Can you redesign an existing website?",
    answer:
      "Yes. We audit your current site's design, structure, speed, and technical SEO, then craft a modern, responsive redesign that strengthens your brand identity and improves usability.",
  },
  {
    number: "06",
    question: "How long does a project take?",
    answer:
      "Timelines depend on complexity, scope, and feedback turnaround. A focused website or automation pipeline moves faster than a multi-module custom web application. We establish clear milestone schedules before starting.",
  },
  {
    number: "07",
    question: "Do you work with international clients?",
    answer:
      "Yes. We collaborate remotely with businesses worldwide, adapting to your time zone for scheduled check-ins and supporting both INR and USD project scoping.",
  },
  {
    number: "08",
    question: "Do you offer ongoing support?",
    answer:
      "Yes. We provide ongoing website maintenance, hosting support, bug fixes, performance improvements, and feature updates as agreed after launch.",
  },
];
