import { createFileRoute, Link } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/intelligence-map")({
  head: () => ({
    meta: [
      { title: "Intelligence Map & Ecosystem Directory — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Structured directory of The Monarch Advisors: 9 Core Disciplines, architectural frameworks, flagship regulatory markets, and technical research.",
      },
    ],
  }),
  component: IntelligenceMapPage,
});

const disciplines = [
  "Artificial Intelligence",
  "Business Intelligence",
  "Information Architecture",
  "UI/UX Design",
  "Digital Product Strategy",
  "Data Visualization",
  "Generative Engine Optimization",
  "Brand Identity",
  "Research & Analytics",
] as const;

const ecosystemRoutes = [
  { title: "iGaming Consultant", path: "/igaming-consultant" },
  { title: "Fractional CMO & COO", path: "/fractional-cmo-coo" },
  { title: "PAM Decoupling", path: "/advisory/pam-decoupling" },
  { title: "Unit Economics & M&A", path: "/unit-economics" },
  { title: "Platform Architecture", path: "/igaming-platform" },
  { title: "STO Framework", path: "/sto-framework" },
  { title: "Decision AI & Risk", path: "/decision-ai" },
  { title: "CRM & Lifecycle", path: "/crm-lifecycle" },
  { title: "Methodology & Models", path: "/methodology" },
  { title: "Global Markets Matrix", path: "/markets" },
  { title: "Brazil SPA/MF Dossier", path: "/markets/brazil" },
  { title: "Ontario AGCO / iGO", path: "/markets/ontario" },
  { title: "Principal Authority", path: "/authority" },
  { title: "About The Monarch Advisors", path: "/about" },
  { title: "Brand Kit & Identity", path: "/brand" },
  { title: "Research Library", path: "/research" },
] as const;

function IntelligenceMapPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Intelligence Map"
        badges={["9 Core Disciplines", "16 Advisory Nodes", "Knowledge Graph"]}
        description="Structured directory of The Monarch Advisors: nine core operating disciplines, sovereign architectural frameworks, flagship regulatory markets, and technical research."
        eyebrow="Ecosystem Directory"
        title="The Monarch Advisors"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            01 · Nine Core Disciplines
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {disciplines.map((d, idx) => (
              <div className="rounded border border-white/10 bg-[#111114] p-4" key={d}>
                <p className="font-mono text-[10px] text-gold">0{idx + 1}</p>
                <p className="mt-1 font-serif text-base text-zinc-100">{d}</p>
              </div>
            ))}
          </div>

          <p className="mt-14 text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            02 · Complete Ecosystem Routes
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemRoutes.map((route) => (
              <Link
                className="group flex items-center justify-between rounded border border-white/10 bg-[#111114] p-4 transition-colors hover:border-gold/50"
                key={route.path}
                to={route.path}
              >
                <div>
                  <p className="text-sm font-medium text-zinc-100 group-hover:text-gold-light">
                    {route.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{route.path}</p>
                </div>
                <span aria-hidden="true" className="text-gold">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
