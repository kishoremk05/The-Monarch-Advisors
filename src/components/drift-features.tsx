import { Link } from "@tanstack/react-router";
import { advisoryServices } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";

export function DriftFeatures() {
  return (
    <section
      aria-labelledby="features-heading"
      className="bg-drift-ivory px-6 py-20 md:py-32"
      id="services"
    >
      <div className="mx-auto max-w-6xl">
        <DriftReveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <p className="text-sm font-medium uppercase text-muted-foreground">Advisory practices</p>
          <div>
            <h2
              className="max-w-3xl text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl md:text-5xl"
              id="features-heading"
            >
              Strategy that turns inflection points into durable advantage.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              From boardroom capital allocation to post-merger execution, we bring rigorous analysis
              and seasoned judgment to the choices that define your next decade.
            </p>
          </div>
        </DriftReveal>

        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {advisoryServices.map((service, index) => (
            <DriftReveal delay={index * 0.08} key={service.number}>
              <article className="h-full border-t border-drift-muted pt-6 md:pt-8">
                <p className="mb-7 text-sm text-muted-foreground">{service.number}</p>
                <h3 className="mb-3 text-xl font-medium text-drift-espresso">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {service.description}
                </p>
              </article>
            </DriftReveal>
          ))}
        </div>

        <DriftReveal className="mt-12" delay={0.15}>
          <Link
            className="inline-flex w-fit items-center gap-2 border-b border-drift-espresso pb-1 text-sm font-medium text-drift-espresso transition-colors hover:text-muted-foreground"
            to="/services"
          >
            Explore engagement models &amp; deliverables <span aria-hidden="true">↗</span>
          </Link>
        </DriftReveal>
      </div>
    </section>
  );
}
