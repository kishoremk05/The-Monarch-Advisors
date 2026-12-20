import { EditableSection } from "@/admin/editable-section";
import { caseBriefings } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const caseBriefingsDefaults = {
  eyebrow: "Audited Performance Metrics",
  headline: "Institutional Case Briefings",
  description:
    "Directly observed performance milestones of operators working within our partner frameworks.",
};

export function MonarchCaseBriefings() {
  const { data: copy, isVisible } = usePageSectionContent(
    "/",
    "case_briefings",
    caseBriefingsDefaults,
  );

  return (
    <EditableSection
      defaultContent={caseBriefingsDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="case_briefings"
      title="Institutional Case Briefings"
    >
      <section
        className="border-b border-border-subtle/60 bg-charcoal py-20 lg:py-24"
        id="case-studies"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
              {copy.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{copy.description}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {caseBriefings.map((item) => (
              <article
                className="flex flex-col justify-between rounded-lg border border-white/10 border-t-2 border-t-gold bg-[#111114] p-6"
                key={item.category}
              >
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    {item.tag}
                  </p>
                  <p className="mt-3 text-xs font-medium text-zinc-400">{item.category}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-gold-light">
                    {item.metric}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.summary}</p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-3 text-[11px] text-zinc-400">
                  <span className="font-medium text-zinc-200">Focus:</span> {item.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
