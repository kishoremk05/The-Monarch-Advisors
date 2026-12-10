import { diagnosticRows, engagementTracks } from "@/components/monarch-igaming-data";

export function MonarchDiagnostics() {
  return (
    <section
      className="border-b border-border-subtle/60 bg-obsidian py-20 lg:py-24"
      id="diagnostics"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Systemic Diagnostics Table */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            Systemic Diagnostics &amp; Audited Operational Benchmarks
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
            Eliminate P&amp;L Leakage at Source
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Monolithic vendor contracts, unoptimized cashier routing, and passive CRM loops create
            measurable P&amp;L leakage. The Monarch Advisors audits these bottlenecks and executes
            institutional remediations.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-lg border border-white/10 bg-[#111114]">
          <table className="w-full min-w-[680px] text-left text-sm">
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
        <div className="mt-20 max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            Commercial Terms &amp; Scope
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
            Engagement Models &amp; Commercial Structure
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            All engagements are governed by mutual bilateral NDA with strict vendor neutrality: zero
            software reseller rebates or finder&apos;s fees.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-lg border border-white/10 bg-[#111114]">
          <table className="w-full min-w-[720px] text-left text-sm">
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
  );
}
