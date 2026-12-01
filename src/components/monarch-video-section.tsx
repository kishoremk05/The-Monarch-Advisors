import { Link } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ethosPoster from "@/assets/monarch-ethos-poster.jpg";
import { brandInfo, videoSectionMetrics } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";
import { Button } from "@/components/ui/button";

export function MonarchVideoSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="video-ethos-heading"
      className="relative isolate overflow-hidden bg-drift-espresso px-6 py-24 text-drift-ivory md:py-36"
      id="ethos"
    >
      <video
        aria-hidden="true"
        autoPlay={!reduceMotion}
        className="pointer-events-none absolute inset-0 size-full object-cover object-center opacity-55"
        loop
        muted
        playsInline
        poster={ethosPoster}
        preload="metadata"
      >
        <source src={brandInfo.videoUrl} type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-drift-espresso/80 via-drift-espresso/60 to-drift-espresso/90"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <DriftReveal className="max-w-3xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-wider text-drift-white-soft">
            Firm Ethos
          </p>
          <h2
            className="text-balance text-3xl font-normal leading-tight text-drift-white sm:text-5xl md:text-6xl"
            id="video-ethos-heading"
          >
            Clarity under pressure is the rarest{" "}
            <em className="font-serif italic">competitive advantage.</em>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-drift-white-soft md:text-lg">
            Markets shift faster than annual planning cycles. We partner directly with decision
            makers to cut through noise, stress-test capital bets, and build alignment before the
            window closes.
          </p>
        </DriftReveal>

        <div className="mt-14 grid gap-8 border-t border-drift-white-faint pt-10 sm:grid-cols-3">
          {videoSectionMetrics.map((metric, index) => (
            <DriftReveal delay={index * 0.1} key={metric.label}>
              <div>
                <p className="font-serif text-4xl italic text-drift-white sm:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-drift-white-soft">
                  {metric.label}
                </p>
              </div>
            </DriftReveal>
          ))}
        </div>

        <DriftReveal className="mt-12" delay={0.2}>
          <Button asChild className="px-5 py-3" variant="driftHero">
            <Link to="/about">
              Meet our leadership <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </Button>
        </DriftReveal>
      </div>
    </section>
  );
}
