"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Loader2,
  Sparkles,
} from "lucide-react";
import {
  BUDGET_OPTIONS_INR,
  BUDGET_OPTIONS_USD,
  INQUIRY_SERVICE_OPTIONS,
  inquirySchema,
} from "@/lib/inquirySchema";

interface InquiryFormProps {
  defaultServices?: string[];
}

export function InquiryForm({ defaultServices = [] }: InquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedServices, setSelectedServices] =
    useState<string[]>(defaultServices);
  const [description, setDescription] = useState("");
  const [showOptional, setShowOptional] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [budget, setBudget] = useState("Not sure yet");
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const budgetOptions =
    currency === "INR" ? BUDGET_OPTIONS_INR : BUDGET_OPTIONS_USD;

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
    if (fieldErrors.services) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
  };

  const handleCurrencyChange = (nextCurrency: "INR" | "USD") => {
    setCurrency(nextCurrency);
    setBudget("Not sure yet");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setServerMessage("");

    const payload = {
      fullName,
      email,
      phone,
      companyName,
      services: selectedServices,
      currency,
      budget,
      description,
      websiteUrl,
    };

    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      setStatus("error");
      setServerMessage(
        "Please review the highlighted fields before submitting."
      );
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.success) {
        setStatus("error");
        setServerMessage(
          data?.message ||
            "We could not submit your inquiry right now. Please email digitoraproducts@gmail.com or message us on WhatsApp."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you. Your inquiry has been sent to DIGITORA and we will reply shortly."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setSelectedServices([]);
      setBudget("Not sure yet");
      setDescription("");
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred. Please email digitoraproducts@gmail.com or reach out on WhatsApp."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-mint/40 bg-surface p-8 sm:p-10 text-studio-text shadow-[0_20px_60px_rgba(152,249,159,0.1)]"
      >
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-mint/15 border border-mint/30 text-mint">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-2">
          Project inquiry received.
        </h3>
        <p className="text-base leading-relaxed text-studio-muted mb-6">
          {serverMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-mint/40 bg-mint/10 px-5 py-2.5 text-sm font-semibold text-mint hover:bg-mint hover:text-obsidian transition-colors"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-studio-line bg-surface/95 p-6 sm:p-8 lg:p-10 space-y-7 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between border-b border-studio-line pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-mint">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Project Brief
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-studio-text mt-1">
            Tell us what you&apos;re building
          </h2>
        </div>
        <span className="hidden sm:inline-block rounded-full border border-studio-line bg-obsidian px-3 py-1 font-mono text-[11px] text-studio-muted">
          Reply within 24h
        </span>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteUrl">Leave this field empty</label>
        <input
          id="websiteUrl"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted mb-2"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full min-h-[46px] rounded-xl border border-studio-line bg-obsidian/80 px-4 py-2.5 text-sm sm:text-base text-studio-text placeholder:text-studio-muted/50 focus:border-mint focus:outline-none transition-colors"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-rose-300">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full min-h-[46px] rounded-xl border border-studio-line bg-obsidian/80 px-4 py-2.5 text-sm sm:text-base text-studio-text placeholder:text-studio-muted/50 focus:border-mint focus:outline-none transition-colors"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.email}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="phone"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted mb-2"
          >
            Phone / WhatsApp (Optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 81609 25636 or international number"
            className="w-full min-h-[46px] rounded-xl border border-studio-line bg-obsidian/80 px-4 py-2.5 text-sm sm:text-base text-studio-text placeholder:text-studio-muted/50 focus:border-mint focus:outline-none transition-colors"
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      {/* Multi-select Services */}
      <div>
        <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted mb-3">
          What do you need? *
        </span>
        <div className="flex flex-wrap gap-2.5">
          {INQUIRY_SERVICE_OPTIONS.map((service) => {
            const isSelected = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                aria-pressed={isSelected}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all ${
                  isSelected
                    ? "border-mint bg-mint text-obsidian shadow-[0_0_20px_rgba(152,249,159,0.2)]"
                    : "border-studio-line bg-obsidian/60 text-studio-text hover:border-mint/50"
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{service}</span>
              </button>
            );
          })}
        </div>
        {fieldErrors.services && (
          <p className="mt-2 text-xs text-rose-300">{fieldErrors.services}</p>
        )}
      </div>

      {/* Project Details */}
      <div>
        <label
          htmlFor="description"
          className="block font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted mb-2"
        >
          Project Details *
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your website, n8n workflow, or custom software goals..."
          className="w-full rounded-xl border border-studio-line bg-obsidian/80 px-4 py-3 text-sm sm:text-base text-studio-text placeholder:text-studio-muted/50 focus:border-mint focus:outline-none transition-colors"
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-xs text-rose-300">
            {fieldErrors.description}
          </p>
        )}
      </div>

      {/* Collapsible Optional Details */}
      <div className="border-t border-studio-line pt-4">
        <button
          type="button"
          onClick={() => setShowOptional((prev) => !prev)}
          aria-expanded={showOptional}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-studio-muted hover:text-mint transition-colors"
        >
          <span>Company &amp; Budget (optional)</span>
          {showOptional ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {showOptional && (
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="companyName"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted mb-2"
              >
                Company Name
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                autoComplete="organization"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Your business name"
                className="w-full min-h-[46px] rounded-xl border border-studio-line bg-obsidian/80 px-4 py-2.5 text-sm text-studio-text placeholder:text-studio-muted/50 focus:border-mint focus:outline-none transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="budget"
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted"
                >
                  Estimated Budget
                </label>
                <div className="inline-flex rounded-lg border border-studio-line bg-obsidian p-0.5">
                  {(["INR", "USD"] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => handleCurrencyChange(curr)}
                      className={`rounded-md px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                        currency === curr
                          ? "bg-mint text-obsidian font-semibold"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              <select
                id="budget"
                name="budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full min-h-[46px] rounded-xl border border-studio-line bg-obsidian px-4 py-2.5 text-sm text-studio-text focus:border-mint focus:outline-none transition-colors"
              >
                {budgetOptions.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-obsidian text-studio-text"
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-400/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
        >
          {serverMessage}
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-mint px-8 py-3.5 text-sm sm:text-base font-semibold text-obsidian transition-all hover:bg-mint-bright hover:shadow-[0_0_25px_rgba(152,249,159,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Start Project Inquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
