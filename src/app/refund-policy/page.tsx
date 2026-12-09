import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refund and cancellation policy for DIGITORA website development, custom software, and automation services.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24 text-studio-text">
      <h1 className="font-display text-4xl sm:text-5xl font-bold mb-8">
        Refund Policy
      </h1>

      <div className="space-y-8 border-t border-studio-line pt-8 text-base leading-relaxed text-studio-muted">
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-studio-text">
            1. Project Deposits &amp; Milestones
          </h2>
          <p>
            DIGITORA provides custom digital services, including website
            development, UI/UX design, n8n workflows, and AI chatbot systems.
            Project deposits secure studio capacity and initiate discovery,
            planning, and initial architecture work.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-studio-text">
            2. Cancellations Before Work Begins
          </h2>
          <p>
            If you cancel a project in writing before design, development, or
            automation configuration has started, we will refund the unused
            deposit minus any non-recoverable third-party fees or payment
            processing charges.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-studio-text">
            3. In-Progress &amp; Completed Work
          </h2>
          <p>
            Once work on a milestone has begun or deliverables have been handed
            over, payments for completed stages are non-refundable. If a
            project is paused or cancelled mid-engagement, you will only be
            billed for the work completed up to the cancellation date.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-studio-text">
            4. Contact for Refund Requests
          </h2>
          <p>
            To request a cancellation or discuss a billing concern, email us at{" "}
            <a
              href={siteConfig.emailHref}
              className="text-mint underline underline-offset-4"
            >
              {siteConfig.email}
            </a>{" "}
            or call{" "}
            <a
              href={siteConfig.phoneHref}
              className="text-mint underline underline-offset-4"
            >
              {siteConfig.phone}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
