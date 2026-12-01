import { Plus } from "lucide-react";
import { commonQuestions } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";

export function DriftFaq() {
  return (
    <section aria-labelledby="faq-heading" className="bg-drift-ivory px-6 py-20 md:py-32" id="faq">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <DriftReveal>
          <p className="mb-5 text-sm font-medium uppercase text-muted-foreground">A few answers</p>
          <h2
            className="max-w-md text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl md:text-5xl"
            id="faq-heading"
          >
            Before we begin.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
            If there’s something else on your mind, we’re always happy to talk it through.
          </p>
        </DriftReveal>

        <div>
          {commonQuestions.map((item, index) => (
            <DriftReveal delay={index * 0.06} key={item.question}>
              <details className="group border-t border-drift-muted py-5 last:border-b md:py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-medium text-drift-espresso marker:hidden md:text-lg">
                  <span>{item.question}</span>
                  <Plus
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-open:rotate-45"
                    size={18}
                  />
                </summary>
                <p className="max-w-2xl pt-4 pr-8 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {item.answer}
                </p>
              </details>
            </DriftReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
