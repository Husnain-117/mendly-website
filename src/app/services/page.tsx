import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA, CORE_SERVICES, PROBLEMS } from "@/data/mendly";
import FAQAccordion from "@/components/ui/FAQAccordion";
import StickyCardStack from "@/components/ui/StickyCardStack";

const SERVICE_FAQS = [
  {
    q: "Do we need all 8 services at once?",
    a: "No. Mendly follows a 'one bottleneck at a time' rule. Most clients start with one or two connected workflows and expand after seeing real evidence.",
  },
  {
    q: "How does Mendly deliver custom systems alongside CRM tools?",
    a: "We configure proven platforms where they fit and build custom dashboards, APIs, AI voice/chat agents, or web workflows where standard tools fall short.",
  },
  {
    q: "Do you guarantee a fixed number of leads or sales?",
    a: "No. Mendly guarantees the agreed system, measurable tracking, and clean execution, while outcomes depend on your offer, market, and team follow-through.",
  },
];

const DELIVERY_METHOD = [
  { step: "01", name: "Listen", desc: "Understand how work actually runs day to day." },
  { step: "02", name: "Map", desc: "Name the exact bottleneck where leads or time leak." },
  { step: "03", name: "Mend", desc: "Build or configure the smallest practical fix." },
  { step: "04", name: "Test", desc: "Run real cases with human monitoring before launch." },
  { step: "05", name: "Improve", desc: "Refine from real usage evidence." },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Services & Solutions
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Problem before product. Connected systems built around your workflow.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-mendly-muted">
            Click any service below to view its dedicated page, deliverables,
            and the exact operational bottleneck it resolves.
          </p>
          <div className="mt-8">
            <Link
              href={PRIMARY_CTA.href}
              className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-6 py-3.5 text-sm font-semibold text-white"
            >
              {PRIMARY_CTA.label}
              <ArrowRight className="h-4 w-4 text-mendly-gold" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 font-serif text-3xl font-bold">
            All 8 Core Mendly Services
          </h2>
          <StickyCardStack>
            {CORE_SERVICES.map((srv) => (
              <div
                key={srv.slug}
                className="grid items-center gap-6 lg:grid-cols-[1.1fr_1.2fr_auto] lg:gap-10"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-mendly-gold">
                      SERVICE {srv.number}
                    </span>
                    <span className="rounded bg-mendly-mint px-2.5 py-0.5 font-semibold text-mendly-green">
                      {srv.category}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-mendly-green">
                    {srv.title}
                  </h3>
                </div>

                <div>
                  <p className="text-sm leading-relaxed text-mendly-muted">
                    {srv.shortDesc}
                  </p>
                  <p className="mt-2 text-xs text-mendly-ink">
                    <strong className="text-mendly-green">Solves:</strong>{" "}
                    {srv.problem}
                  </p>
                </div>

                <div>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-hero-forest"
                  >
                    View Service Details
                    <ArrowRight className="h-3.5 w-3.5 text-mendly-gold" />
                  </Link>
                </div>
              </div>
            ))}
          </StickyCardStack>
        </div>
      </section>

      <section className="bg-mendly-mint py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            Bottlenecks These Services Solve
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PROBLEMS.map((p) => (
              <div
                key={p.problem}
                className="rounded-xl border border-mendly-green/10 bg-white p-6"
              >
                <h3 className="font-serif text-lg font-bold">{p.problem}</h3>
                <p className="mt-2 text-sm text-mendly-muted">{p.solution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            How Delivery & Execution Work: Listen. Map. Mend. Test. Improve.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {DELIVERY_METHOD.map((d) => (
              <div
                key={d.step}
                className="rounded-xl bg-mendly-green p-5 text-white"
              >
                <p className="text-xs font-bold text-mendly-gold">{d.step}</p>
                <h3 className="mt-1 font-serif text-xl font-bold text-white">
                  {d.name}
                </h3>
                <p className="mt-2 text-xs text-white/80">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-bold">Service FAQs</h2>
          <FAQAccordion items={SERVICE_FAQS} />
        </div>
      </section>
    </div>
  );
}