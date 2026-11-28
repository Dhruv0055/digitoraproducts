import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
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
        <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-charcoal/70 hover:text-crimson transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ALL SERVICES</span>
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson mb-4">
                SERVICE {service.number}
              </p>
              <h1 className="font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-charcoal">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal/80">
                {service.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center border border-crimson bg-crimson px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-cream transition-colors hover:bg-burgundy hover:border-burgundy"
              >
                {service.ctaLabel} ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson mb-3">
                  PURPOSE &amp; APPROACH
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-charcoal/85">
                  {service.purpose}
                </p>
              </div>

              <div className="border-t border-dashed border-charcoal/25 pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy mb-4">
                  KEY BENEFITS
                </p>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-base text-charcoal/85"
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

            <div className="lg:col-span-5 space-y-8">
              <div className="border border-charcoal/25 bg-offwhite p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson mb-4">
                  SERVICES COVERED
                </p>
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

              <div className="border border-charcoal/25 bg-cream p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy mb-4">
                  TYPICAL DELIVERABLES
                </p>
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
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson mb-3">
            DELIVERY WORKFLOW
          </p>
          <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-charcoal mb-12">
            HOW WE DELIVER {service.title}.
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((step) => (
              <div
                key={step.step}
                className="border-t border-charcoal pt-5"
              >
                <span className="font-mono text-xs text-crimson">
                  {step.step} /
                </span>
                <h3 className="mt-2 font-display text-3xl uppercase text-charcoal">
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

      <section className="bg-crimson text-cream border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cream/80 mb-2">
              READY TO BEGIN?
            </p>
            <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-cream">
              NEED HELP WITH {service.title}?
            </h2>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex w-fit items-center border border-cream bg-cream px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-crimson transition-colors hover:bg-burgundy hover:text-cream hover:border-burgundy"
          >
            {service.ctaLabel} ↗
          </Link>
        </div>
      </section>
    </>
  );
}
