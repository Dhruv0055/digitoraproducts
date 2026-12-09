export interface WorkflowNodeItem {
  id: string;
  name: string;
  subLabel: string;
  type: "trigger" | "ai" | "logic" | "custom" | "action";
  packageLabel: string;
  durationMs: number;
  xPercent: number;
  yPercent: number;
  parameters: Record<string, string>;
  outputJson: Record<string, unknown>;
}

export interface WorkflowEdge {
  id: string;
  from: string;
  to: string;
}

export interface N8nWorkflowPreset {
  id: string;
  title: string;
  tag: string;
  summary: string;
  executionId: string;
  nodes: WorkflowNodeItem[];
  edges: WorkflowEdge[];
}

export interface CustomN8nNodeSpec {
  id: string;
  packageName: string;
  displayName: string;
  category: string;
  version: string;
  latency: string;
  description: string;
  operations: string[];
  credentials: string;
  sampleOutput: Record<string, unknown>;
}

export const n8nWorkflowPresets: N8nWorkflowPreset[] = [
  {
    id: "ai-lead-pipeline",
    title: "AI Lead Capture & CRM Sync",
    tag: "Production Workflow",
    summary:
      "Captures website enquiries via Webhook, qualifies intent with Gemini AI, routes high-value leads, and syncs Supabase CRM + WhatsApp.",
    executionId: "#4821",
    nodes: [
      {
        id: "webhook",
        name: "Webhook Trigger",
        subLabel: "POST /api/inquiry",
        type: "trigger",
        packageLabel: "n8n-nodes-base.webhook",
        durationMs: 12,
        xPercent: 8,
        yPercent: 50,
        parameters: {
          httpMethod: "POST",
          path: "digitora-lead-capture",
          responseMode: "onReceived",
        },
        outputJson: {
          leadName: "Aarav Patel",
          service: "AI Automation",
          budget: "₹60,000+",
          source: "digitoraproducts.vercel.app",
        },
      },
      {
        id: "ai-qualifier",
        name: "Digitora Lead Scorer",
        subLabel: "Custom AI Node",
        type: "custom",
        packageLabel: "@digitora/n8n-nodes-lead-scorer",
        durationMs: 240,
        xPercent: 34,
        yPercent: 50,
        parameters: {
          model: "gemini-2.5-flash",
          scoringRubric: "B2B Automation Intent",
          extractEntities: "true",
        },
        outputJson: {
          score: 94,
          tier: "Priority",
          recommendedStack: ["n8n", "WhatsApp Cloud API", "Supabase"],
        },
      },
      {
        id: "switch-router",
        name: "Switch Router",
        subLabel: "Score >= 80",
        type: "logic",
        packageLabel: "n8n-nodes-base.switch",
        durationMs: 8,
        xPercent: 60,
        yPercent: 50,
        parameters: {
          rule0: "{{ $json.score >= 80 }} -> Priority",
          rule1: "{{ $json.score < 80 }} -> Standard",
        },
        outputJson: {
          branch: "Priority",
          routedAt: "2026-12-09T10:32:14Z",
        },
      },
      {
        id: "whatsapp-node",
        name: "Digitora WhatsApp AI",
        subLabel: "Instant Reply",
        type: "custom",
        packageLabel: "@digitora/n8n-nodes-whatsapp-ai",
        durationMs: 185,
        xPercent: 86,
        yPercent: 25,
        parameters: {
          template: "priority_welcome_v2",
          recipient: "{{ $json.phone }}",
          autoAssignOwner: "true",
        },
        outputJson: {
          messageId: "wamid.HBgMOTE4MTYwOTI1NjM2",
          status: "delivered",
        },
      },
      {
        id: "crm-sync",
        name: "Digitora CRM Sync",
        subLabel: "Supabase + Slack",
        type: "action",
        packageLabel: "@digitora/n8n-nodes-crm-sync",
        durationMs: 64,
        xPercent: 86,
        yPercent: 75,
        parameters: {
          table: "leads_pipeline",
          upsertBy: "email",
          notifyChannel: "#new-projects",
        },
        outputJson: {
          recordId: "lead_9042",
          slackNotified: true,
        },
      },
    ],
    edges: [
      { id: "e1", from: "webhook", to: "ai-qualifier" },
      { id: "e2", from: "ai-qualifier", to: "switch-router" },
      { id: "e3", from: "switch-router", to: "whatsapp-node" },
      { id: "e4", from: "switch-router", to: "crm-sync" },
    ],
  },
  {
    id: "clinic-booking-flow",
    title: "Clinic Appointment & Follow-Up",
    tag: "Healthcare Automation",
    summary:
      "Validates patient consultation slots, syncs Google Calendar, and dispatches bilingual WhatsApp reminders automatically.",
    executionId: "#4822",
    nodes: [
      {
        id: "booking-hook",
        name: "Booking Webhook",
        subLabel: "POST /book-visit",
        type: "trigger",
        packageLabel: "n8n-nodes-base.webhook",
        durationMs: 11,
        xPercent: 10,
        yPercent: 50,
        parameters: {
          httpMethod: "POST",
          path: "clinic-consultation",
        },
        outputJson: {
          patient: "Meera Shah",
          treatment: "Skin Consultation",
          slot: "Tomorrow 11:30 AM",
        },
      },
      {
        id: "clinic-node",
        name: "Digitora Clinic Booking",
        subLabel: "Custom Slot Engine",
        type: "custom",
        packageLabel: "@digitora/n8n-nodes-clinic-booking",
        durationMs: 95,
        xPercent: 39,
        yPercent: 50,
        parameters: {
          doctorId: "dr-ruchi-goti",
          bufferMinutes: "15",
          language: "en/gu",
        },
        outputJson: {
          confirmed: true,
          slotToken: "JVN-2049",
        },
      },
      {
        id: "calendar-sync",
        name: "Google Calendar",
        subLabel: "Create Event",
        type: "action",
        packageLabel: "n8n-nodes-base.googleCalendar",
        durationMs: 130,
        xPercent: 68,
        yPercent: 28,
        parameters: {
          calendar: "Clinic Primary",
          sendUpdates: "all",
        },
        outputJson: {
          eventId: "cal_88219a",
          status: "confirmed",
        },
      },
      {
        id: "patient-wa",
        name: "Digitora WhatsApp AI",
        subLabel: "Bilingual Reminder",
        type: "custom",
        packageLabel: "@digitora/n8n-nodes-whatsapp-ai",
        durationMs: 142,
        xPercent: 68,
        yPercent: 72,
        parameters: {
          reminderOffset: "-2h",
          language: "Gujarati + English",
        },
        outputJson: {
          scheduled: true,
          channel: "WhatsApp",
        },
      },
    ],
    edges: [
      { id: "c1", from: "booking-hook", to: "clinic-node" },
      { id: "c2", from: "clinic-node", to: "calendar-sync" },
      { id: "c3", from: "clinic-node", to: "patient-wa" },
    ],
  },
  {
    id: "gst-invoice-flow",
    title: "GST Invoice & Payment Reconciliation",
    tag: "Finance Automation",
    summary:
      "Triggers on payment capture, generates compliant GST PDFs with our custom node, and updates accounting sheets in real time.",
    executionId: "#4823",
    nodes: [
      {
        id: "payment-trigger",
        name: "Payment Trigger",
        subLabel: "payment.captured",
        type: "trigger",
        packageLabel: "n8n-nodes-base.webhook",
        durationMs: 14,
        xPercent: 10,
        yPercent: 50,
        parameters: {
          provider: "Razorpay / Stripe",
          verifySignature: "true",
        },
        outputJson: {
          invoiceAmount: 45000,
          currency: "INR",
          gstRate: "18%",
        },
      },
      {
        id: "gst-node",
        name: "Digitora GST Invoice",
        subLabel: "Custom Tax Node",
        type: "custom",
        packageLabel: "@digitora/n8n-nodes-gst-invoice",
        durationMs: 112,
        xPercent: 46,
        yPercent: 50,
        parameters: {
          hsnCode: "998314",
          taxMode: "CGST + SGST",
          generatePdf: "true",
        },
        outputJson: {
          invoiceNo: "DIG-2026-089",
          taxTotal: 8100,
          pdfReady: true,
        },
      },
      {
        id: "ledger-sync",
        name: "Digitora CRM Sync",
        subLabel: "Email + Ledger",
        type: "action",
        packageLabel: "@digitora/n8n-nodes-crm-sync",
        durationMs: 78,
        xPercent: 82,
        yPercent: 50,
        parameters: {
          sendReceiptEmail: "true",
          appendSheet: "FY26-Invoices",
        },
        outputJson: {
          emailed: true,
          ledgerRow: 412,
        },
      },
    ],
    edges: [
      { id: "g1", from: "payment-trigger", to: "gst-node" },
      { id: "g2", from: "gst-node", to: "ledger-sync" },
    ],
  },
];

export const customDigitoraNodes: CustomN8nNodeSpec[] = [
  {
    id: "whatsapp-ai",
    packageName: "@digitora/n8n-nodes-whatsapp-ai",
    displayName: "Digitora WhatsApp AI",
    category: "Messaging & AI",
    version: "v2.4.0",
    latency: "~180ms",
    description:
      "Connects WhatsApp Cloud API with Gemini/OpenAI context memory, interactive quick-reply buttons, and instant human handoff.",
    operations: ["Send AI Reply", "Template Dispatch", "Media Upload", "Agent Handoff"],
    credentials: "WhatsApp Cloud OAuth2 + Gemini Key",
    sampleOutput: {
      node: "Digitora WhatsApp AI",
      intent: "project_quote",
      confidence: 0.96,
      handoffRequired: false,
    },
  },
  {
    id: "lead-scorer",
    packageName: "@digitora/n8n-nodes-lead-scorer",
    displayName: "Digitora Lead Scorer",
    category: "AI Qualification",
    version: "v1.9.2",
    latency: "~220ms",
    description:
      "Evaluates incoming form submissions, enriches company domain signals, and outputs a structured 0–100 priority score.",
    operations: ["Score Lead", "Extract Budget", "Detect Spam", "Route Tier"],
    credentials: "Digitora AI Gateway",
    sampleOutput: {
      score: 94,
      tier: "Priority",
      suggestedOwner: "Dhruv — Studio Lead",
    },
  },
  {
    id: "clinic-booking",
    packageName: "@digitora/n8n-nodes-clinic-booking",
    displayName: "Digitora Clinic Booking",
    category: "Healthcare Ops",
    version: "v1.5.0",
    latency: "~95ms",
    description:
      "Prevents double-bookings across doctors, enforces buffer times, and triggers bilingual English/Gujarati patient confirmations.",
    operations: ["Check Slot", "Reserve Visit", "Reschedule", "Send Reminder"],
    credentials: "Clinic Calendar API",
    sampleOutput: {
      slotAvailable: true,
      bookingToken: "JVN-2049",
      doctor: "Dr. Ruchi Goti",
    },
  },
  {
    id: "gst-invoice",
    packageName: "@digitora/n8n-nodes-gst-invoice",
    displayName: "Digitora GST Invoice",
    category: "Finance & Billing",
    version: "v2.1.0",
    latency: "~110ms",
    description:
      "Computes CGST/SGST/IGST splits automatically from state codes and renders branded PDF invoices ready for client delivery.",
    operations: ["Calculate Tax", "Generate PDF", "Verify GSTIN", "Credit Note"],
    credentials: "Digitora Billing Vault",
    sampleOutput: {
      invoiceNo: "DIG-2026-089",
      cgst: 4050,
      sgst: 4050,
      pdfUrl: "https://cdn.digitora.in/inv/089.pdf",
    },
  },
  {
    id: "seo-auditor",
    packageName: "@digitora/n8n-nodes-seo-auditor",
    displayName: "Digitora SEO Auditor",
    category: "Growth & Crawl",
    version: "v1.3.4",
    latency: "~310ms",
    description:
      "Crawls target URLs on schedule, checks Core Web Vitals, canonical tags, schema JSON-LD, and alerts Slack on regressions.",
    operations: ["Audit Page", "Check Schema", "Speed Snapshot", "Diff Report"],
    credentials: "PageSpeed & Crawl Token",
    sampleOutput: {
      performance: 99,
      seoScore: 100,
      missingCanonicals: 0,
    },
  },
  {
    id: "crm-sync",
    packageName: "@digitora/n8n-nodes-crm-sync",
    displayName: "Digitora CRM Sync",
    category: "Data & Pipelines",
    version: "v2.0.1",
    latency: "~65ms",
    description:
      "Idempotent upsert engine for Supabase, PostgreSQL, HubSpot, and Google Sheets with automatic retry and dead-letter alerts.",
    operations: ["Upsert Record", "Merge Duplicate", "Log Activity", "Slack Alert"],
    credentials: "Supabase / Postgres DSN",
    sampleOutput: {
      table: "leads_pipeline",
      action: "upserted",
      recordId: "lead_9042",
    },
  },
];
