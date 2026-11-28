import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing the use of the DIGITORA website and agency project engagements.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson mb-4">
        LEGAL / TERMS
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-8">
        Terms of Service
      </h1>

      <div className="space-y-8 border-t border-dashed border-charcoal/20 pt-8 text-base leading-relaxed text-charcoal/80">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            1. Use of This Website
          </h2>
          <p>
            This website is operated by DIGITORA to present our digital services,
            demonstration concepts, and contact channels. You agree to use this
            site only for lawful purposes and not to attempt automated abuse or
            disruption of our forms or servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            2. Project Proposals &amp; Scope
          </h2>
          <p>
            Information on this website—including service descriptions and
            concept demonstrations—does not constitute a binding offer. All
            client projects are governed by a mutually agreed written proposal
            or service agreement specifying scope, deliverables, timelines, and
            payment terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            3. Intellectual Property
          </h2>
          <p>
            The DIGITORA name, brand mark, custom illustrations, and site copy
            are the property of DIGITORA. Ownership of custom client
            deliverables is transferred or licensed according to the terms of
            each individual project agreement.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">
            4. Contact
          </h2>
          <p>
            Questions regarding these terms may be sent to{" "}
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
