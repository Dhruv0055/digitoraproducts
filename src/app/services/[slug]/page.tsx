import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getServiceBySlug, serviceCategories } from "@/config/services";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return serviceCategories.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: `${service.shortDescription} ${service.purpose}`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-12">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-charcoal/75 hover:text-crimson transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-[clamp(2.5rem,7.5vw,7rem)] leading-[0.9] tracking-[-0.02em] uppercase text-charcoal">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-charcoal/80">
                {service.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex w-full sm:w-fit min-h-[48px] items-center justify-center gap-2 border border-crimson bg-crimson px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-burgundy hover:border-burgundy"
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-crimson mb-3">
                  Overview
                </h2>
                <p className="text-[15px] sm:text-lg leading-relaxed text-charcoal/85">
                  {service.purpose}
                </p>
              </div>

              <div className="border-t border-dashed border-charcoal/25 pt-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-burgundy mb-4">
                  Key Benefits
                </h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-[15px] sm:text-base text-charcoal/85"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-crimson"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-charcoal/25 bg-offwhite p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-crimson mb-4">
                  What&apos;s Included
                </h2>
                <ul className="space-y-2.5">
                  {service.subServices.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 border-b border-dashed border-charcoal/20 pb-2.5 last:border-b-0 last:pb-0 text-sm font-medium text-charcoal"
                    >
                      <span className="h-1.5 w-1.5 bg-crimson" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-charcoal/25 bg-cream p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-burgundy mb-4">
                  Typical Deliverables
                </h2>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-burgundy" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-charcoal mb-10">
            How We Deliver {service.title}
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((step) => (
              <div key={step.step} className="border-t border-charcoal pt-4">
                <span className="font-mono text-xs text-crimson">
                  {step.step}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl uppercase text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="bg-cream text-charcoal border-b border-charcoal/20">
          <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-charcoal mb-8">
              Common Questions
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="border border-charcoal/20 bg-offwhite p-6"
                >
                  <h3 className="font-sans text-lg font-semibold text-charcoal mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-crimson text-cream border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-cream">
              Need help with {service.title}?
            </h2>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex w-full sm:w-fit min-h-[48px] items-center justify-center gap-2 border border-cream bg-cream px-7 py-3 text-sm font-medium text-crimson transition-colors hover:bg-burgundy hover:text-cream hover:border-burgundy"
          >
            <span>{service.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
