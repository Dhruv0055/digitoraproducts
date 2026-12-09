/*
From Uiverse.io by D3OXY - https://uiverse.io/D3OXY/short-panther-37
MIT License, Copyright (c) https://uiverse.io/andrew-demchenk0/little-treefrog-9, D3OXY (Ishan)
*/
"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { INQUIRY_SERVICE_OPTIONS, inquirySchema } from "@/lib/inquirySchema";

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
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setServerMessage("");

    const payload = {
      fullName,
      email,
      phone,
      companyName: "",
      services: selectedServices,
      currency: "INR" as const,
      budget: "Not sure yet",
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
      setSelectedServices([]);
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
      <div role="status" className="digitora-panther-form">
        <p className="digitora-panther-title">
          Inquiry Sent
          <span>{serverMessage}</span>
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="digitora-panther-btn"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="digitora-panther-form">
      <p className="digitora-panther-title">
        Start a project,
        <span>fill in your details to continue</span>
      </p>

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

      {/* Service Selection Buttons (Short Panther Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        {INQUIRY_SERVICE_OPTIONS.slice(0, 4).map((service) => {
          const isSelected = selectedServices.includes(service);
          return (
            <button
              key={service}
              type="button"
              onClick={() => toggleService(service)}
              aria-pressed={isSelected}
              className="digitora-panther-btn"
            >
              <span>{service}</span>
            </button>
          );
        })}
      </div>
      {fieldErrors.services && (
        <p className="text-xs font-mono text-rose-300">{fieldErrors.services}</p>
      )}

      <div className="digitora-panther-separator">
        <div />
        <span>DETAILS</span>
        <div />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
        <div>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name *"
            className="digitora-panther-input"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs font-mono text-rose-300">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email *"
            className="digitora-panther-input"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs font-mono text-rose-300">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <input
        id="phone"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone / WhatsApp (Optional)"
        className="digitora-panther-input"
      />

      <div className="w-full">
        <textarea
          id="description"
          name="description"
          rows={3}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your project *"
          className="digitora-panther-input min-h-[96px] py-3"
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-xs font-mono text-rose-300">
            {fieldErrors.description}
          </p>
        )}
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="w-full rounded border border-rose-400/50 bg-rose-950/40 px-3 py-2 font-mono text-xs text-rose-200"
        >
          {serverMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="digitora-panther-btn"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Continue</span>
            <svg
              className="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 17 5-5-5-5" />
              <path d="m13 17 5-5-5-5" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
