import { useState } from "react";
import { EditableSection } from "@/admin/editable-section";
import { pipelineNodes } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const pipelineDefaults = {
  eyebrow: "Evidence Standards & Source Transparency",
  headline: "Research Methodology",
  description:
    "Every market study, technical evaluation, and financial model separates verified facts from modeling assumptions, free from vendor commissions or hidden incentives.",
};

export function MonarchPipeline() {
  const { data: copy, isVisible } = usePageSectionContent("/", "pipeline", pipelineDefaults);
  const [activeIndex, setActiveIndex] = useState(4); // Default Phase 5: P&L Modeling
  const current = pipelineNodes[activeIndex] ?? pipelineNodes[0];

  return (
    <EditableSection
      defaultContent={pipelineDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="pipeline"
      title="Research Methodology & 12-Node Pipeline"
    >
      <section
        className="border-b border-border-subtle/60 bg-obsidian py-20 lg:py-24"
        id="approach"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Evidence Standards */}
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                {copy.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
                {copy.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{copy.description}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  num: "01 · Primary Sources",
                  title: "Statutory & Technical Verification",
                  desc: "Research relies on official legislation, regulator notices, testing standards, and direct contract or codebase review.",
                },
                {
                  num: "02 · Economic Discipline",
                  title: "Disclosed Model Assumptions",
                  desc: "Analyses separate observed figures from illustrative scenarios, disclosing every formula and assumption upfront.",
                },
                {
                  num: "03 · Zero Conflicts",
                  title: "Commission-Free Independence",
                  desc: "The Monarch Advisors accepts no vendor rebates, affiliate fees, or paid placements, keeping recommendations client-aligned.",
                },
              ].map((item) => (
                <div className="rounded border border-white/10 bg-[#111114] p-5" key={item.num}>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-gold">
                    {item.num}
                  </p>
                  <h3 className="mt-2 font-serif text-base font-medium text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 12-Node Pipeline */}
          <div className="mt-16">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Structured Diagnostic Sequence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
              12-Node Intelligence &amp; Execution Pipeline
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-400">
              Select any phase below to inspect how market research, regulatory review, technology
              evaluation, and economic modeling connect from scoping to governance.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {pipelineNodes.map((node, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    className={`cursor-pointer rounded border p-3 text-left transition-colors ${
                      selected
                        ? "border-gold bg-charcoal text-gold-light"
                        : "border-white/10 bg-[#111114] text-zinc-300 hover:border-gold/40"
                    }`}
                    key={node.step}
                    onClick={() => setActiveIndex(idx)}
                    type="button"
                  >
                    <p className="text-[10px] font-medium text-gold">{node.step}</p>
                    <p className="mt-1 text-xs font-medium">{node.name}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-lg border border-gold/30 bg-[#111114] p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                Phase {activeIndex + 1} of 12 · Diagnostic Scope
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-zinc-100">
                {current.name} Assessment
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
                {current.summary}
              </p>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-zinc-400">
                <strong className="text-gold-light">Decision Artifact:</strong> Documented evidence,
                risk flags, and prioritized actions calibrated to board timelines.
              </p>
            </div>
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
