import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DriftContact } from "@/components/drift-contact";
import { selectedMandates } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";
import { MonarchPerspectives } from "@/components/monarch-perspectives";
import { MonarchPageHeader } from "@/components/monarch-page-header";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Selected Mandates — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Case studies and strategic mandates across industrial, financial services, healthcare, enterprise software, and luxury hospitality.",
      },
    ],
  }),
  component: WorkPage,
});

const sectors = [
  "All Sectors",
  ...Array.from(new Set(selectedMandates.map((mandate) => mandate.sector))),
];

function WorkPage() {
  const [activeSector, setActiveSector] = useState("All Sectors");

  const visibleMandates =
    activeSector === "All Sectors"
      ? selectedMandates
      : selectedMandates.filter((mandate) => mandate.sector === activeSector);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <MonarchPageHeader
        description="A representative selection of confidential mandates where our partners helped leadership teams resolve critical choices and deliver measurable enterprise value."
        eyebrow="Selected work"
        title={
          <>
            Mandates defined by <em className="font-serif italic">measurable conviction.</em>
          </>
        }
      />

      <section
        aria-labelledby="mandate-archive-heading"
        className="bg-drift-ivory px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <h2
              className="text-2xl font-normal text-drift-espresso sm:text-3xl"
              id="mandate-archive-heading"
            >
              Client mandates
            </h2>
            <div
              aria-label="Filter mandates by sector"
              className="flex flex-wrap gap-2"
              role="group"
            >
              {sectors.map((sector) => {
                const isActive = sector === activeSector;
                return (
                  <button
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-drift-cream text-drift-espresso hover:bg-drift-muted"
                    }`}
                    key={sector}
                    onClick={() => setActiveSector(sector)}
                    type="button"
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleMandates.map((mandate, index) => (
              <DriftReveal delay={index * 0.06} key={mandate.id}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-drift-muted bg-drift-cream/55 p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      <span>{mandate.sector}</span>
                      <span>{mandate.timeframe}</span>
                    </div>
                    <p className="mt-4 text-xs font-medium text-muted-foreground">
                      {mandate.client}
                    </p>
                    <h3 className="mt-2 text-xl font-medium leading-snug text-drift-espresso">
                      {mandate.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {mandate.summary}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-drift-muted pt-4">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Outcome
                    </p>
                    <p className="mt-1 text-sm font-medium text-drift-espresso">
                      {mandate.outcome}
                    </p>
                  </div>
                </article>
              </DriftReveal>
            ))}
          </div>
        </div>
      </section>

      <MonarchPerspectives />
      <DriftContact />
    </main>
  );
}
