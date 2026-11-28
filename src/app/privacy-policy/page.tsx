import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for DIGITORA explaining how project inquiry details and website data are handled.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson mb-4">
        LEGAL / PRIVACY
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-8">
        Privacy Policy
      </h1>

      <div className="space-y-8 border-t border-dashed border-charcoal/20 pt-8 text-base leading-relaxed text-charcoal/80">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            1. Information We Collect
          </h2>
          <p>
            When you submit a project inquiry through our website, we collect
            the details you voluntarily provide—such as your name, company name,
            email address, phone number, selected services, estimated budget,
            timeline, and project description.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            2. How We Use Your Information
          </h2>
          <p>
            We use your contact and project details solely to review your
            inquiry, communicate with you regarding potential collaboration, and
            prepare project proposals. We do not sell, rent, or trade your
            personal information to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            3. Data Retention &amp; Security
          </h2>
          <p>
            Inquiry records are retained only for as long as necessary to
            respond to your request or manage an active business relationship.
            We take reasonable technical precautions to protect submitted data
            in transit and at rest.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            4. Your Rights &amp; Contact
          </h2>
          <p>
            You may request access to, correction of, or deletion of your
            contact details at any time by emailing{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-crimson underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
