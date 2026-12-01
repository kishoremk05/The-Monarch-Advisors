import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { DriftApproach } from "@/components/drift-approach";
import { DriftContact } from "@/components/drift-contact";
import { advisoryServices, engagementModels } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";
import { MonarchPageHeader } from "@/components/monarch-page-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Practices — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Explore our corporate strategy, M&A advisory, operating model transformation, and board counsel practices.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <MonarchPageHeader
        description="We structure every engagement around the specific decision, transaction, or organizational shift in front of your leadership team."
        eyebrow="Advisory practices"
        title={
          <>
            Focused counsel across{" "}
            <em className="font-serif italic">strategy, capital, and scale.</em>
          </>
        }
      />

      <section
        aria-labelledby="practices-detail-heading"
        className="bg-drift-ivory px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <DriftReveal className="mb-12">
            <h2
              className="text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl"
              id="practices-detail-heading"
            >
              Core practice areas
            </h2>
          </DriftReveal>

          <div className="grid gap-8 md:grid-cols-2">
            {advisoryServices.map((service, index) => (
              <DriftReveal delay={index * 0.08} key={service.number}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-drift-muted bg-drift-cream/45 p-8">
                  <div>
                    <p className="text-sm text-muted-foreground">{service.number}</p>
                    <h3 className="mt-4 text-2xl font-medium text-drift-espresso">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-drift-muted pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          className="flex items-start gap-2.5 text-sm text-drift-espresso"
                          key={item}
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-muted-foreground"
                            size={15}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-6 border-t border-drift-muted/70 pt-4 text-xs leading-relaxed text-muted-foreground">
                    <span className="font-medium text-drift-espresso">Best suited for: </span>
                    {service.idealFor}
                  </p>
                </article>
              </DriftReveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="models-heading"
        className="bg-drift-band px-6 py-20 text-drift-band-text md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <DriftReveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-sm font-medium uppercase text-drift-white-soft">
                Engagement models
              </p>
              <h2
                className="max-w-2xl text-3xl font-normal leading-tight text-drift-band-text sm:text-4xl"
                id="models-heading"
              >
                Flexible structures tailored to your cadence.
              </h2>
            </div>
            <Button asChild className="w-fit px-5 py-3" variant="driftHero">
              <Link to="/contact">
                Discuss a mandate <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </Button>
          </DriftReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {engagementModels.map((model, index) => (
              <DriftReveal delay={index * 0.1} key={model.number}>
                <article className="flex h-full flex-col justify-between border-t border-drift-white-faint pt-6">
                  <div>
                    <div className="flex items-center justify-between text-sm text-drift-white-muted">
                      <span>{model.number}</span>
                      <span>{model.duration}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-normal text-drift-white">{model.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-drift-white-soft">
                      {model.summary}
                    </p>
                  </div>
                  <ul className="mt-6 space-y-2 border-t border-drift-white-faint/60 pt-4 text-sm text-drift-white-soft">
                    {model.highlights.map((highlight) => (
                      <li key={highlight}>• {highlight}</li>
                    ))}
                  </ul>
                </article>
              </DriftReveal>
            ))}
          </div>
        </div>
      </section>

      <DriftApproach />
      <DriftContact />
    </main>
  );
}
