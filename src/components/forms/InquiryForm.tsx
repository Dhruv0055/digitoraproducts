"use client";

import React, { useState } from "react";
import { Check, Loader2 } from "lucide-react";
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
  const [companyName, setCompanyName] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(defaultServices);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [budget, setBudget] = useState("Not sure yet");
  const [description, setDescription] = useState("");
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
        className="border border-cream bg-burgundy/50 p-8 sm:p-10 text-cream"
      >
        <h3 className="font-display text-4xl uppercase tracking-tight mb-3">
          INQUIRY SENT
        </h3>
        <p className="text-base leading-relaxed text-cream/90 mb-6">
          {serverMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="border border-cream px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-cream hover:bg-cream hover:text-crimson transition-colors"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8 text-cream">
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

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs uppercase tracking-[0.14em] text-cream/85 mb-2"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full border-b border-cream/55 bg-transparent py-3 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-cream bg-burgundy/60 px-2 py-1">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs uppercase tracking-[0.14em] text-cream/85 mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full border-b border-cream/55 bg-transparent py-3 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-cream bg-burgundy/60 px-2 py-1">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs uppercase tracking-[0.14em] text-cream/85 mb-2"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 81609 25636"
            className="w-full border-b border-cream/55 bg-transparent py-3 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-cream bg-burgundy/60 px-2 py-1">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs uppercase tracking-[0.14em] text-cream/85 mb-2"
          >
            Company Name (Optional)
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Your business name"
            className="w-full border-b border-cream/55 bg-transparent py-3 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
          />
        </div>
      </div>

      {/* Multi-select Service Required */}
      <div>
        <span className="block text-xs uppercase tracking-[0.14em] text-cream/85 mb-3">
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
                className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-cream bg-cream text-crimson"
                    : "border-cream/45 bg-transparent text-cream hover:border-cream"
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{service}</span>
              </button>
            );
          })}
        </div>
        {fieldErrors.services && (
          <p className="mt-2 text-xs text-cream bg-burgundy/60 px-2 py-1 inline-block">
            {fieldErrors.services}
          </p>
        )}
      </div>

      {/* Estimated Budget (Optional) */}
      <div className="max-w-md">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="budget"
            className="text-xs uppercase tracking-[0.14em] text-cream/85"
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
          className="w-full border-b border-cream/55 bg-crimson py-3 text-base text-cream focus:border-cream focus:outline-none"
        >
          {budgetOptions.map((option) => (
            <option key={option} value={option} className="bg-burgundy text-cream">
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Project Details */}
      <div>
        <label
          htmlFor="description"
          className="block text-xs uppercase tracking-[0.14em] text-cream/85 mb-2"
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
          className="w-full border-b border-cream/55 bg-transparent py-3 text-base text-cream placeholder:text-cream/45 focus:border-cream focus:outline-none"
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-xs text-cream bg-burgundy/60 px-2 py-1">
            {fieldErrors.description}
          </p>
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
          className="inline-flex items-center justify-center gap-2 border border-cream bg-cream px-8 py-4 text-sm font-medium text-crimson transition-colors hover:bg-burgundy hover:text-cream hover:border-burgundy disabled:opacity-60 disabled:cursor-not-allowed"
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
