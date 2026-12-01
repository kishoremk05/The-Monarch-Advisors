import { Link } from "@tanstack/react-router";
import { DriftReveal } from "@/components/drift-motion";

export function DriftAbout() {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-drift-cream px-6 py-20 md:py-32"
      id="about"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <DriftReveal>
          <p className="mb-5 text-sm font-medium uppercase text-muted-foreground">
            Our perspective
          </p>
          <h2
            className="max-w-xl text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl md:text-5xl"
            id="about-heading"
          >
            Good strategy makes room for decisive leadership.
          </h2>
        </DriftReveal>
        <DriftReveal className="flex flex-col justify-end" delay={0.12}>
          <p className="text-lg leading-relaxed text-drift-espresso md:text-xl">
            The Monarch Advisors is an independent strategy consultancy for CEOs, founders, and
            boards navigating high-consequence change. We cut through complexity so leadership teams
            can align around a clear direction and execute with conviction.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Senior-led, analytical, and grounded in operational reality. Every mandate begins with
            listening, sharpens the real trade-offs, and leaves your organization stronger than we
            found it.
          </p>
          <Link
            className="mt-8 inline-flex w-fit items-center gap-2 border-b border-drift-espresso pb-1 text-sm font-medium text-drift-espresso transition-colors hover:text-muted-foreground"
            to="/about"
          >
            About the firm <span aria-hidden="true">↗</span>
          </Link>
        </DriftReveal>
      </div>
    </section>
  );
}
