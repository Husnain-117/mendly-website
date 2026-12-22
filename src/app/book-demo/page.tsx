"use client";

import { useState } from "react";
import { CheckCircle2, Calendar, Mail, ExternalLink } from "lucide-react";
import { SITE_INFO } from "@/data/mendly";
import FAQAccordion from "@/components/ui/FAQAccordion";

const DEMO_FAQS = [
  {
    q: "What happens during the 20-minute demo call?",
    a: "No slides and no sales script. You describe where work feels slow or leads go cold, and we map the bottleneck and practical next step.",
  },
  {
    q: "What if we are not sure which Mendly plan fits?",
    a: "We recommend the smallest practical starting point based on your current bottleneck, Launch, Growth, Studio, or custom.",
  },
];

export default function BookDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [confirmedSlot, setConfirmedSlot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [selectedDay, setSelectedDay] = useState("Tomorrow, 11:00 AM");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Founder / Executive");
  const [bottleneck, setBottleneck] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/demos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: name,
          work_email: email,
          role,
          preferred_slot: selectedDay,
          bottleneck,
        }),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const data = await res.json().catch(() => ({}));
          setErrorMsg(
            data.error || "Something went wrong. Please email info@getmendlyai.com."
          );
        } else {
          setErrorMsg("Something went wrong. Please email info@getmendlyai.com.");
        }
      } else {
        setConfirmedSlot(selectedDay);
        setName("");
        setEmail("");
        setRole("Founder / Executive");
        setBottleneck("");
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Something went wrong. Please email info@getmendlyai.com.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="border-b border-mendly-green/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Book a Demo
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Tell us your biggest bottleneck.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-mendly-muted">
            A 20-minute working conversation for teams across Saudi Arabia,
            UAE, the Middle East, and the UK. Describe where enquiries are
            missed, outreach stalls, or manual tasks repeat, and see Mendly on
            your own workflow.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-6">
            <div className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6">
              <div className="flex items-center gap-2 text-mendly-green">
                <Calendar className="h-5 w-5 text-mendly-gold" />
                <h2 className="font-serif text-2xl font-bold">
                  Choose a Preferred Time Slot
                </h2>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  "Tomorrow, 11:00 AM",
                  "Tomorrow, 3:00 PM",
                  "Thu, 10:30 AM",
                  "Fri, 2:00 PM",
                ].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedDay(slot)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                      selectedDay === slot
                        ? "border-mendly-green bg-mendly-green text-white"
                        : "border-mendly-green/20 bg-mendly-cream text-mendly-ink hover:bg-mendly-mint"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div className="mt-5 border-t border-mendly-green/10 pt-4">
                <a
                  href={SITE_INFO.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-mendly-gold px-4 py-2 text-xs font-bold text-mendly-green transition hover:opacity-95"
                >
                  Open Live Calendly (KSA / UAE / UK)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-mendly-mint p-6">
              <h3 className="font-serif text-xl font-bold">
                What Happens Next (3 Steps)
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-mendly-ink">
                <li>
                  <strong>1. Listen:</strong> We review your current outbound or
                  lead process.
                </li>
                <li>
                  <strong>2. Map:</strong> We identify the #1 bottleneck and
                  recommend the smallest practical fix.
                </li>
                <li>
                  <strong>3. Scope:</strong> You get a clear written plan before
                  any work begins.
                </li>
              </ol>
              <div className="mt-5 space-y-1 border-t border-mendly-green/10 pt-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-mendly-green">
                  <Mail className="h-4 w-4" /> Direct email:{" "}
                  <a href={`mailto:${SITE_INFO.email}`} className="underline">
                    {SITE_INFO.email}
                  </a>
                </p>
                <p className="text-xs text-mendly-green/80">
                  Founder contact: {SITE_INFO.founderEmail} • Serving KSA, UAE,
                  Middle East & UK
                </p>
              </div>
            </div>
          </div>

          <div className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-mendly-green" />
                <h2 className="mt-4 font-serif text-2xl font-bold">
                  Demo Request Received
                </h2>
                <p className="mt-2 text-sm text-mendly-muted">
                  Selected slot: <strong>{confirmedSlot || selectedDay}</strong>.
                  We will confirm your 20-minute working session shortly.
                </p>
                <a
                  href={SITE_INFO.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-mendly-gold px-4 py-2 text-xs font-bold text-mendly-green"
                >
                  Confirm on Calendly
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-serif text-2xl font-bold">
                  Book Your Free Consultation
                </h2>
                <div>
                  <label className="block text-sm font-medium text-mendly-ink">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1 w-full rounded-lg border border-mendly-green/20 px-4 py-2.5 text-sm outline-none focus:border-mendly-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-mendly-ink">
                    Work Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1 w-full rounded-lg border border-mendly-green/20 px-4 py-2.5 text-sm outline-none focus:border-mendly-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-mendly-ink">
                    Your Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-mendly-green/20 px-4 py-2.5 text-sm outline-none focus:border-mendly-green"
                  >
                    <option>Founder / Executive</option>
                    <option>Sales Leader</option>
                    <option>Business Development</option>
                    <option>Agency / Consultant</option>
                    <option>Service Provider</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-mendly-ink">
                    Biggest Bottleneck Right Now
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={bottleneck}
                    onChange={(e) => setBottleneck(e.target.value)}
                    placeholder="Describe where leads, research, or follow-ups get stuck..."
                    className="mt-1 w-full rounded-lg border border-mendly-green/20 px-4 py-2.5 text-sm outline-none focus:border-mendly-green"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-mendly-green py-3 text-sm font-semibold text-white transition hover:bg-mendly-green-dark disabled:opacity-60"
                >
                  {submitting
                    ? "Submitting..."
                    : `Book a Demo (${selectedDay})`}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-serif text-3xl font-bold">Quick FAQs</h2>
          <FAQAccordion items={DEMO_FAQS} />
        </div>
      </section>
    </div>
  );
}