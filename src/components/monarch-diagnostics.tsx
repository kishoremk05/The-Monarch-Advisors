import { EditableSection } from "@/admin/editable-section";
import { diagnosticRows, engagementTracks } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const diagnosticsDefaults = {
  eyebrow: "Systemic Diagnostics & Audited Operational Benchmarks",
  headline: "Eliminate P&L Leakage at Source",
  description:
    "Monolithic vendor contracts, unoptimized cashier routing, and passive CRM loops create measurable P&L leakage. The Monarch Advisors audits these bottlenecks and executes institutional remediations.",
};

export function MonarchDiagnostics() {
  const { data: copy, isVisible } = usePageSectionContent("/", "diagnostics", diagnosticsDefaults);

  return (
    <EditableSection
      defaultContent={diagnosticsDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="diagnostics"
      title="Systemic Diagnostics & Engagement"
    >
      <section
        className="border-b border-border-subtle/60 bg-obsidian py-16 lg:py-24"
        id="diagnostics"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Systemic Diagnostics */}
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
              {copy.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{copy.description}</p>
          </div>

          {/* Mobile Cards */}
          <div className="mt-8 space-y-4 md:hidden">
            {diagnosticRows.map((row) => (
              <div className="rounded-lg border border-white/10 bg-[#111114] p-5" key={row.leak}>
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
                  <h3 className="font-serif text-base font-medium text-zinc-100">{row.leak}</h3>
                  <span className="shrink-0 text-xs font-medium text-gold-light">{row.impact}</span>
                </div>
                <div className="mt-3 space-y-2 text-xs">
                  <p className="text-zinc-400">
                    <span className="font-medium text-zinc-300">Baseline: </span>
                    {row.baseline}
                  </p>
                  <p className="text-zinc-300">
                    <span className="font-medium text-gold">Target: </span>
                    {row.target}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="mt-10 hidden overflow-x-auto rounded-lg border border-white/10 bg-[#111114] md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-charcoal text-[11px] uppercase tracking-wider text-gold">
                <tr>
                  <th className="px-6 py-4 font-medium">Operational Leak</th>
                  <th className="px-6 py-4 font-medium">Legacy White-Label Baseline</th>
                  <th className="px-6 py-4 font-medium">Monarch Sovereign Target</th>
                  <th className="px-6 py-4 font-medium">Audited Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {diagnosticRows.map((row) => (
                  <tr className="transition-colors hover:bg-white/[0.02]" key={row.leak}>
                    <td className="px-6 py-4 font-serif text-base font-medium text-zinc-100">
                      {row.leak}
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{row.baseline}</td>
                    <td className="px-6 py-4 text-zinc-300">{row.target}</td>
                    <td className="px-6 py-4 font-medium text-gold-light">{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Commercial Terms & Scope */}
          <div className="mt-16 max-w-3xl lg:mt-20">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Commercial Terms &amp; Scope
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
              Engagement Models &amp; Commercial Structure
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              All engagements are governed by mutual bilateral NDA with strict vendor neutrality:
              zero software reseller rebates or finder&apos;s fees.
            </p>
          </div>

          {/* Mobile Cards */}
          <div className="mt-8 space-y-4 md:hidden">
            {engagementTracks.map((item) => (
              <div className="rounded-lg border border-white/10 bg-[#111114] p-5" key={item.track}>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-serif text-base font-medium text-zinc-100">{item.track}</h3>
                  <span className="rounded bg-charcoal px-2.5 py-0.5 text-[11px] text-zinc-300">
                    {item.timeline}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{item.scope}</p>
                <p className="mt-3 border-t border-white/10 pt-2.5 text-xs font-medium text-gold-light">
                  {item.commercial}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="mt-10 hidden overflow-x-auto rounded-lg border border-white/10 bg-[#111114] md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-charcoal text-[11px] uppercase tracking-wider text-gold">
                <tr>
                  <th className="px-6 py-4 font-medium">Engagement Track</th>
                  <th className="px-6 py-4 font-medium">Scope &amp; Deliverables</th>
                  <th className="px-6 py-4 font-medium">Timeline</th>
                  <th className="px-6 py-4 font-medium">Commercial Structure</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {engagementTracks.map((item) => (
                  <tr className="transition-colors hover:bg-white/[0.02]" key={item.track}>
                    <td className="px-6 py-5 font-serif text-base font-medium text-zinc-100">
                      {item.track}
                    </td>
                    <td className="px-6 py-5 text-zinc-400">{item.scope}</td>
                    <td className="px-6 py-5 whitespace-nowrap text-zinc-200">{item.timeline}</td>
                    <td className="px-6 py-5 font-medium text-gold-light">{item.commercial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
