import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1440px] flex-col items-start justify-center px-4 py-20 sm:px-8 lg:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson mb-4">
        ERROR 404 // PAGE NOT FOUND
      </p>
      <h1 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.86] tracking-[-0.02em] uppercase text-charcoal">
        LOST IN THE <span className="text-crimson block">GRID.</span>
      </h1>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal/75">
        The page you requested does not exist or has been moved. Return to the
        index or start a project conversation.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="border border-crimson bg-crimson px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-burgundy hover:border-burgundy"
        >
          ← BACK TO INDEX
        </Link>
        <Link
          href="/contact"
          className="border border-charcoal px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-crimson hover:text-crimson"
        >
          CONTACT US ↗
        </Link>
      </div>
    </section>
  );
}
