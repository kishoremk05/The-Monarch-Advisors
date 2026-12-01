import { clientPerspectives } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";

export function MonarchPerspectives() {
  return (
    <section
      aria-labelledby="perspectives-heading"
      className="bg-drift-cream px-6 py-20 md:py-32"
      id="perspectives"
    >
      <div className="mx-auto max-w-6xl">
        <DriftReveal className="mb-12 md:mb-16">
          <p className="mb-4 text-sm font-medium uppercase text-muted-foreground">
            Client perspectives
          </p>
          <h2
            className="max-w-2xl text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl md:text-5xl"
            id="perspectives-heading"
          >
            Trusted by leaders when the stakes are highest.
          </h2>
        </DriftReveal>

        <div className="grid gap-8 md:grid-cols-3">
          {clientPerspectives.map((item, index) => (
            <DriftReveal delay={index * 0.1} key={item.author}>
              <figure className="flex h-full flex-col justify-between border-t border-drift-muted pt-6 md:pt-8">
                <blockquote className="font-serif text-xl italic leading-relaxed text-drift-espresso md:text-2xl">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-sm font-medium text-drift-espresso">{item.author}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.role}</p>
                </figcaption>
              </figure>
            </DriftReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
