import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";
import { MonarchPipeline } from "@/components/monarch-pipeline";

export const Route = createFileRoute("/sto-framework")({
  head: () => ({
    meta: [
      { title: "STO Framework: Headless PAM Architecture — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Strategic Technical Operations (STO) Framework: decoupling legacy PAM stacks into headless frontends, Independent Logic Layers, and event cores.",
      },
    ],
  }),
  component: StoFrameworkPage,
});

const stoKpis = [
  { label: "Deployment Velocity", value: "10x", note: "+300% YoY" },
  { label: "System Uptime", value: "99.999%", note: "Active-Active" },
  { label: "Vendor Lock-In", value: "Zero", note: "Sovereign IP" },
  { label: "API Latency", value: "<50ms", note: "-80% YoY" },
] as const;

const stoPillars = [
  {
    num: "01",
    title: "Headless Frontend",
    desc: "Decouple player-facing web and native apps from rigid PAM templates using React + GraphQL/REST.",
  },
  {
    num: "02",
    title: "Independent Logic Layer",
    desc: "Own proprietary bonus, CRM gating, and risk microservices outside vendor black boxes.",
  },
  {
    num: "03",
    title: "Event-Driven Core",
    desc: "Stream real-time wallet, wager, and session events via Apache Kafka into your own data warehouse.",
  },
] as const;

function StoFrameworkPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Strategic Technical Operations"
        badges={["Headless PAM", "Event-Driven Core", "Strangler Fig Pattern"]}
        description="The Strategic Technical Operations (STO) Framework decouples legacy monolithic PAM stacks into headless frontends, Independent Logic Layers, and event-driven cores."
        eyebrow="STO Architecture"
        title="STO Framework:"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stoKpis.map((kpi) => (
              <div className="rounded-lg border border-white/10 bg-[#111114] p-5" key={kpi.label}>
                <p className="text-[11px] uppercase tracking-wider text-zinc-400">{kpi.label}</p>
                <p className="mt-2 font-serif text-3xl font-medium text-gold-light">{kpi.value}</p>
                <p className="mt-1 font-mono text-[11px] text-gold">{kpi.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {stoPillars.map((pillar) => (
              <article
                className="rounded-lg border border-white/10 border-t-2 border-t-gold bg-[#111114] p-7"
                key={pillar.num}
              >
                <p className="font-mono text-xs text-gold">{pillar.num}</p>
                <h2 className="mt-2 font-serif text-xl font-medium text-zinc-100">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MonarchPipeline />
    </MonarchPageShell>
  );
}
