import { AUDIENCES } from "@/data/mendly";
import StickyCardStack from "@/components/ui/StickyCardStack";
import ScrollMotionBox from "@/components/ui/ScrollMotionBox";

export default function WhoItsForPage() {
  return (
    <div>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Who It’s For
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              Audience Breakdown & Supporting Tools
            </h2>
          </div>

          <StickyCardStack>
            {AUDIENCES.map((a, idx) => (
              <div
                key={a.role}
                className="grid items-start gap-6 lg:grid-cols-3 lg:gap-10"
              >
                <div>
                  <span className="text-xs font-bold tracking-wider text-mendly-gold">
                    TEAM 0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold text-mendly-green">
                    {a.role}
                  </h3>
                  <p className="mt-2 text-sm text-mendly-muted">
                    <strong className="text-mendly-ink">Bottleneck:</strong>{" "}
                    {a.pain}
                  </p>
                </div>

                <div className="rounded-xl bg-mendly-mint p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-mendly-green">
                    How Mendly Fits
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mendly-ink">
                    {a.fit}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-mendly-muted">
                    Supporting Tools
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {a.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-mendly-cream px-2.5 py-1 text-xs font-medium text-mendly-green"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </StickyCardStack>
        </div>
      </section>

      <section className="bg-mendly-mint py-20">
        <ScrollMotionBox className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="card-3d rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="font-serif text-3xl font-bold">
              Why Quality & Human Control Matter on LinkedIn & Multi-Channel
            </h2>
            <p className="mt-4 leading-relaxed text-mendly-ink">
              Senior decision-makers spot automated templates immediately. Mendly
              fits seamlessly into LinkedIn, email, and CRM workflows by keeping
              batches focused, verifying every prospect detail, and ensuring a
              human reviews each message before sending.
            </p>
          </div>
        </ScrollMotionBox>
      </section>
    </div>
  );
}