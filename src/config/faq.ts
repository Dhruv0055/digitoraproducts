export interface FAQItem {
  number: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    number: "01",
    question: "What services do you provide?",
    answer:
      "DIGITORA offers website development, web design and UI/UX, AI automation, AI chatbots and agents, SEO services, custom software development, branding and creative design, and ongoing website maintenance.",
  },
  {
    number: "02",
    question: "How much does a website cost?",
    answer:
      "Pricing depends on the scope, number of pages, custom design requirements, and integrations needed. After a brief discussion about your goals, we share a clear, itemized proposal.",
  },
  {
    number: "03",
    question: "Can you automate my business workflows?",
    answer:
      "Yes. We connect forms, CRMs, spreadsheets, email, and WhatsApp using tools like n8n, Make, Zapier, and custom APIs to reduce manual copy-pasting and follow-up delays.",
  },
  {
    number: "04",
    question: "How long does a project take?",
    answer:
      "Timelines depend on complexity and feedback turnaround. A focused business website or automation setup moves faster than a custom web application, and we agree on realistic milestones before starting.",
  },
  {
    number: "05",
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We offer ongoing website maintenance, bug fixes, hosting support, performance improvements, and feature updates according to the agreed scope.",
  },
];
