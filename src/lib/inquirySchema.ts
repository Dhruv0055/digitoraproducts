import { z } from "zod";

export const INQUIRY_SERVICE_OPTIONS = [
  "Website Development",
  "Web Design & UI/UX",
  "AI Automation",
  "AI Chatbots & Agents",
  "SEO Services",
  "Custom Software Development",
  "Branding & Creative Design",
  "Maintenance & Support",
] as const;

export const BUDGET_OPTIONS_INR = [
  "Under ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000+",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS_USD = [
  "Under $150",
  "$150–$350",
  "$350–$750",
  "$750–$1,500",
  "$1,500+",
  "Not sure yet",
] as const;

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .refine(
      (val) => val.length === 0 || /^[+\d\s().-]{6,40}$/.test(val),
      "Please enter a valid phone number."
    )
    .optional()
    .default(""),
  companyName: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .optional()
    .default(""),
  services: z
    .array(z.string())
    .min(1, "Please select at least one service."),
  currency: z.enum(["INR", "USD"]).default("INR"),
  budget: z.string().trim().optional().default("Not sure yet"),
  description: z
    .string()
    .trim()
    .min(10, "Please share a brief description of your project.")
    .max(4000, "Description must be under 4000 characters."),
  websiteUrl: z.string().max(0, "Invalid submission.").optional().default(""),
});

export type InquiryPayload = z.infer<typeof inquirySchema>;
