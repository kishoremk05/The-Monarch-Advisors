import { approachSteps } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";

export function DriftApproach() {
  return (
    <section
      aria-labelledby="approach-heading"
      className="bg-drift-cream px-6 py-20 md:py-32"
      id="approach"
    >
      <div className="mx-auto max-w-6xl">
        <DriftReveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <p className="text-sm font-medium uppercase text-muted-foreground">A steady process</p>
          <div>
            <h2
              className="max-w-3xl text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl md:text-5xl"
              id="approach-heading"
            >
              Clear thinking, shared ownership.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              No off-the-shelf playbook. Just a focused process shaped around the people and choices
              that matter to your organization.
            </p>
          </div>
        </DriftReveal>

        <ol className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
          {approachSteps.map((step, index) => (
            <DriftReveal delay={index * 0.08} key={step.number}>
              <li className="h-full border-t border-drift-muted pt-6 md:pt-8">
                <p className="mb-7 text-sm text-muted-foreground">{step.number}</p>
                <h3 className="mb-3 text-xl font-medium text-drift-espresso">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {step.description}
                </p>
              </li>
            </DriftReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
