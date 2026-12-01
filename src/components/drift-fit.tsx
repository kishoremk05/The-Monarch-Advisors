import { ArrowUpRight } from "lucide-react";
import { goodFitMoments } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";

export function DriftFit() {
  return (
    <section
      aria-labelledby="fit-heading"
      className="bg-drift-band px-6 py-20 text-drift-band-text md:py-32"
      id="fit"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <DriftReveal>
          <p className="mb-5 text-sm font-medium uppercase text-drift-white-soft">
            The right moment
          </p>
          <h2
            className="max-w-xl text-3xl font-normal leading-tight text-drift-band-text sm:text-4xl md:text-5xl"
            id="fit-heading"
          >
            Sometimes a fresh perspective changes everything.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-drift-white-soft">
            The Monarch Advisors is the right partner when the stakes are meaningful, the path is
            not yet clear, and your leadership team is ready to move with conviction.
          </p>
        </DriftReveal>

        <ul className="flex flex-col">
          {goodFitMoments.map((moment, index) => (
            <DriftReveal delay={index * 0.1} key={moment}>
              <li className="flex items-start gap-5 border-t border-drift-white-faint py-6 md:py-8">
                <span className="pt-1 font-mono text-sm text-drift-white-muted">0{index + 1}</span>
                <p className="flex-1 text-lg leading-relaxed text-drift-band-text md:text-xl">
                  {moment}
                </p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-drift-white-soft"
                  size={18}
                />
              </li>
            </DriftReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
