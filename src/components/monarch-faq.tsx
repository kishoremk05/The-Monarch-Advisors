import { Plus } from "lucide-react";
import { EditableSection } from "@/admin/editable-section";
import { boardroomFaqs } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const faqDefaults = {
  eyebrow: "Regulatory & Practical Intelligence",
  heading: "The Boardroom Intelligence FAQ",
  description:
    "Pragmatic, direct clarifications addressing licensing pathways, platform contracts, software integration choices, payment cascades, and retention optimization.",
  items: boardroomFaqs.map((f) => ({ ...f })),
};

export function MonarchFaq() {
  const { data: cms, isVisible } = usePageSectionContent("/", "faq", faqDefaults);

  return (
    <EditableSection
      defaultContent={faqDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="faq"
      title="Boardroom FAQ"
    >
      <section className="border-b border-border-subtle/60 bg-obsidian py-20 lg:py-24" id="faq">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              {cms.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
              {cms.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {cms.description}
            </p>
          </div>

          <div className="mt-12 divide-y divide-white/10 border-t border-b border-white/10">
            {cms.items.map((faq) => (
              <details className="group py-5" key={faq.question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-serif text-lg font-medium text-zinc-100 marker:hidden">
                  <span>{faq.question}</span>
                  <Plus
                    aria-hidden="true"
                    className="shrink-0 text-gold transition-transform duration-200 group-open:rotate-45"
                    size={18}
                  />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-relaxed text-zinc-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
