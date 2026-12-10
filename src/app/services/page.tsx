import type { Metadata } from "next";
import Link from "next/link";
import { serviceCategories } from "@/config/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore DIGITORA services: AI automation, website development, web design & UI/UX, SEO & digital growth, custom software, creative & branding, and maintenance.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:px-12">
          <h1 className="font-display text-[clamp(2.35rem,11vw,3.75rem)] sm:text-[clamp(3.75rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.02em] uppercase">
            <span className="block text-charcoal">OUR</span>
            <span className="block text-crimson">SERVICES.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-charcoal/80">
            From websites and custom software to AI automation and ongoing
            support, every service is tailored to real business needs.
          </p>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="border-t border-charcoal">
            {serviceCategories.map((service) => (
              <article
                key={service.slug}
                className="grid grid-cols-1 gap-8 border-b border-charcoal/25 py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs tracking-[0.18em] text-crimson">
                    {service.number} —
                  </span>
                  <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-tight text-charcoal">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-crimson transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-base text-charcoal/80 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-sm leading-relaxed text-charcoal/75 mb-5">
                      {service.purpose}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.subServices.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-charcoal/85"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-crimson"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center border border-charcoal bg-charcoal px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-cream transition-colors hover:border-crimson hover:bg-crimson"
                    >
                      VIEW SERVICE DETAILS ↗
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex min-h-[44px] items-center border border-charcoal/40 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-crimson hover:text-crimson"
                    >
                      {service.ctaLabel} ↗
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
