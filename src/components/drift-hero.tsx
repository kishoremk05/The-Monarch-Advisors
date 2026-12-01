import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import heroImage from "@/assets/drift-advisory-hero.jpg";
import { Button } from "@/components/ui/button";
import { DriftNavbar } from "@/components/drift-navbar";
import { DriftReveal } from "@/components/drift-motion";

export function DriftHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-3rem)] overflow-hidden"
      id="hero"
    >
      <img
        alt="Executive strategy advisors collaborating in a warm studio environment"
        className="absolute inset-0 size-full object-cover object-center"
        height={1088}
        src={heroImage}
        width={1920}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/85"
      />
      <DriftNavbar variant="overlay" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-end px-5 pb-14 pt-28 text-center sm:px-8 md:pb-20">
        <DriftReveal className="flex max-w-4xl flex-col items-center">
          <p className="mb-5 text-sm font-medium tracking-wide text-drift-white-soft sm:text-base">
            Independent strategy &amp; executive advisory
          </p>
          <h1
            className="text-balance text-5xl font-normal leading-[1.05] text-drift-white sm:text-7xl md:text-8xl"
            id="hero-title"
          >
            The Monarch <em className="font-serif italic">Advisors</em>
          </h1>
          <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-drift-white-soft sm:text-lg">
            Clear, conviction-led counsel for the strategic decisions, transactions, and
            transformations shaping what comes next.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild className="px-5 py-3" variant="driftHero">
              <Link to="/contact">
                Start a conversation <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </Button>
            <Button asChild className="px-5 py-3" variant="driftMutedPill">
              <Link to="/work">
                Explore our mandates <ArrowDownRight aria-hidden="true" size={16} />
              </Link>
            </Button>
          </div>
        </DriftReveal>
      </div>
    </section>
  );
}
