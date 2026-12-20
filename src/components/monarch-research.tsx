import { Link } from "@tanstack/react-router";
import { EditableSection } from "@/admin/editable-section";
import { researchBriefings, researchCompact } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const researchDefaults = {
  eyebrow: "Open-Access Institutional Publications",
  headline: "Latest Research & Market Intelligence",
  ctaLabel: "All Research",
};

export function MonarchResearch() {
  const { data: copy, isVisible } = usePageSectionContent("/", "research", researchDefaults);

  return (
    <EditableSection
      defaultContent={researchDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="research"
      title="Research & Market Intelligence"
    >
      <section
        className="border-b border-border-subtle/60 bg-charcoal py-20 lg:py-24"
        id="research"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                {copy.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
                {copy.headline}
              </h2>
            </div>
            <Link
              className="inline-flex w-fit items-center gap-2 rounded border border-gold/40 bg-obsidian px-4 py-2 text-xs font-medium text-gold-light transition-colors hover:border-gold"
              to="/markets"
            >
              <span>{copy.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {researchBriefings.map((item) => (
              <article
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-7 transition-colors hover:border-gold/40"
                key={item.title}
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                    {item.category}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-500">
                  <span>
                    {item.date} · {item.readTime}
                  </span>
                  <span className="text-gold-light">Monarch Research</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {researchCompact.map((brief) => (
              <div
                className="flex flex-col justify-between rounded border border-white/10 bg-obsidian/70 p-5"
                key={brief.title}
              >
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-gold">
                    {brief.category} · {brief.date}
                  </p>
                  <h4 className="mt-2 font-serif text-base font-medium text-zinc-200">
                    {brief.title}
                  </h4>
                </div>
                <Link
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-gold-light hover:underline"
                  to="/contact"
                >
                  <span>Request Brief</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
