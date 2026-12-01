import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { selectedMandates } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";

export function MonarchMandates() {
  const featured = selectedMandates.slice(0, 3);

  return (
    <section
      aria-labelledby="mandates-heading"
      className="bg-drift-ivory px-6 py-20 md:py-32"
      id="work"
    >
      <div className="mx-auto max-w-6xl">
        <DriftReveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm font-medium uppercase text-muted-foreground">
              Selected mandates
            </p>
            <h2
              className="max-w-2xl text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl md:text-5xl"
              id="mandates-heading"
            >
              Measured outcomes across defining moments.
            </h2>
          </div>
          <Link
            className="inline-flex w-fit items-center gap-2 border-b border-drift-espresso pb-1 text-sm font-medium text-drift-espresso transition-colors hover:text-muted-foreground"
            to="/work"
          >
            View all mandates <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </DriftReveal>

        <div className="grid gap-8 md:grid-cols-3">
          {featured.map((mandate, index) => (
            <DriftReveal delay={index * 0.1} key={mandate.id}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-drift-muted bg-drift-cream/55 p-7 transition-colors hover:bg-drift-cream">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <span>{mandate.sector}</span>
                    <span>{mandate.timeframe}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-medium leading-snug text-drift-espresso">
                    {mandate.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {mandate.summary}
                  </p>
                </div>
                <div className="mt-8 border-t border-drift-muted pt-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Outcome</p>
                  <p className="mt-1 text-sm font-medium text-drift-espresso">{mandate.outcome}</p>
                </div>
              </article>
            </DriftReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
