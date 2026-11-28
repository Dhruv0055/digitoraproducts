"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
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
  const [selectedServices, setSelectedServices] = useState<string[]>(defaultServices);
  const [description, setDescription] = useState("");
  const [showOptional, setShowOptional] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [budget, setBudget] = useState("Not sure yet");
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const budgetOptions = currency === "INR" ? BUDGET_OPTIONS_INR : BUDGET_OPTIONS_USD;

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
      setServerMessage("Please review the highlighted fields before submitting.");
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
        className="border border-cream bg-burgundy/50 p-6 sm:p-10 text-cream"
      >
        <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight mb-3">
          INQUIRY SENT
        </h3>
        <p className="text-base leading-relaxed text-cream/90 mb-6">
          {serverMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="min-h-[44px] border border-cream px-5 py-2.5 text-sm font-medium text-cream hover:bg-cream hover:text-crimson transition-colors"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6 text-cream">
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

      {/* Primary Required & Phone Fields */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs uppercase tracking-[0.12em] text-cream/90 mb-1.5"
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
            className="w-full min-h-[44px] border-b border-cream/55 bg-transparent py-2.5 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-cream bg-burgundy/70 px-2 py-1">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs uppercase tracking-[0.12em] text-cream/90 mb-1.5"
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
            className="w-full min-h-[44px] border-b border-cream/55 bg-transparent py-2.5 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-cream bg-burgundy/70 px-2 py-1">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="phone"
            className="block text-xs uppercase tracking-[0.12em] text-cream/90 mb-1.5"
          >
            Phone Number (Optional)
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
            className="w-full min-h-[44px] border-b border-cream/55 bg-transparent py-2.5 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-cream bg-burgundy/70 px-2 py-1">
              {fieldErrors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Multi-select Service Required */}
      <div>
        <span className="block text-xs uppercase tracking-[0.12em] text-cream/90 mb-3">
          Service Required *
        </span>
        <div className="flex flex-wrap gap-2">
          {INQUIRY_SERVICE_OPTIONS.map((service) => {
            const isSelected = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                aria-pressed={isSelected}
                className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
                  isSelected
                    ? "border-cream bg-cream text-crimson"
                    : "border-cream/45 bg-transparent text-cream hover:border-cream"
                }`}
              >
                {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
                <span>{service}</span>
              </button>
            );
          })}
        </div>
        {fieldErrors.services && (
          <p className="mt-2 text-xs text-cream bg-burgundy/70 px-2 py-1 inline-block">
            {fieldErrors.services}
          </p>
        )}
      </div>

      {/* Project Details */}
      <div>
        <label
          htmlFor="description"
          className="block text-xs uppercase tracking-[0.12em] text-cream/90 mb-1.5"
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
          placeholder="Tell us about your project, goals, or requirements..."
          className="w-full border-b border-cream/55 bg-transparent py-2.5 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-xs text-cream bg-burgundy/70 px-2 py-1">
            {fieldErrors.description}
          </p>
        )}
      </div>

      {/* Collapsible Additional Details (Optional) */}
      <div className="border-t border-cream/25 pt-4">
        <button
          type="button"
          onClick={() => setShowOptional((prev) => !prev)}
          aria-expanded={showOptional}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-cream/90 hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
        >
          <span>Additional details (optional)</span>
          {showOptional ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {showOptional && (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="companyName"
                className="block text-xs uppercase tracking-[0.12em] text-cream/85 mb-1.5"
              >
                Company Name (Optional)
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                autoComplete="organization"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Your business name"
                className="w-full min-h-[44px] border-b border-cream/55 bg-transparent py-2.5 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="budget"
                  className="text-xs uppercase tracking-[0.12em] text-cream/85"
                >
                  Estimated Budget (Optional)
                </label>
                <div className="inline-flex border border-cream/40">
                  {(["INR", "USD"] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => handleCurrencyChange(curr)}
                      className={`px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                        currency === curr
                          ? "bg-cream text-crimson"
                          : "text-cream/80 hover:text-cream"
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
                className="w-full min-h-[44px] border-b border-cream/55 bg-crimson py-2.5 text-base text-cream focus:border-cream focus:outline-none"
              >
                {budgetOptions.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-burgundy text-cream"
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
          className="border border-cream/60 bg-burgundy/70 px-4 py-3 text-sm text-cream"
        >
          {serverMessage}
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center gap-2 border border-cream bg-cream px-8 py-3.5 text-base font-medium text-crimson transition-colors hover:bg-burgundy hover:text-cream hover:border-burgundy disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Send Inquiry</span>
          )}
        </button>
      </div>
    </form>
  );
}
