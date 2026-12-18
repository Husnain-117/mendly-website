import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CORE_SERVICES, PRIMARY_CTA } from "@/data/mendly";

export function generateStaticParams() {
  return CORE_SERVICES.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = CORE_SERVICES.find((s) => s.slug === slug);

  if (!service) notFound();

  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-mendly-green hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Services
        </Link>

        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-mendly-gold">
          Service {service.number} • {service.category}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">
          {service.title}
        </h1>
        <p className="mt-4 text-lg text-mendly-muted">{service.shortDesc}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6">
            <h2 className="font-serif text-xl font-bold">The Problem</h2>
            <p className="mt-2 text-sm leading-relaxed text-mendly-muted">
              {service.problem}
            </p>
          </div>
          <div className="rounded-2xl bg-mendly-mint p-6">
            <h2 className="font-serif text-xl font-bold">What Mendly Delivers</h2>
            <p className="mt-2 text-sm leading-relaxed text-mendly-ink">
              {service.whatMendlyDoes}
            </p>
          </div>
        </div>

        <div className="mt-8 card-3d rounded-2xl border border-mendly-green/15 bg-white p-6">
          <h2 className="font-serif text-2xl font-bold">Included Deliverables</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mendly-green" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-mendly-green/10 pt-4 text-sm text-mendly-muted">
            <strong className="text-mendly-green">Good fit when:</strong>{" "}
            {service.goodFitWhen}
          </p>
        </div>

        <div className="mt-10">
          <Link
            href={PRIMARY_CTA.href}
            className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-6 py-3.5 text-sm font-semibold text-white"
          >
            {PRIMARY_CTA.label}
            <ArrowRight className="h-4 w-4 text-mendly-gold" />
          </Link>
        </div>
      </div>
    </div>
  );
}