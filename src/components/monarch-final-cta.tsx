import { Link } from "@tanstack/react-router";
import { monarchImages } from "@/components/monarch-data";

export function MonarchFinalCta() {
  return (
    <section
      className="relative overflow-hidden border-t border-b border-border-subtle/60 bg-[#FFFFFF] py-24 lg:py-28"
      id="contact"
    >
      <img
        alt="Minimalist bright white luxury architectural interior"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        src={monarchImages.lightArch}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/45 via-white/20 to-white/55"
      />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9A7B2C]">
          Let’s Talk
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium text-obsidian sm:text-4xl lg:text-[2.75rem]">
          Turn Your Goals Into Measurable Results
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
          Discuss your challenges with our experts and explore how we can help.
        </p>
        <div className="mt-8">
          <Link
            className="inline-flex items-center gap-2.5 rounded bg-obsidian px-7 py-3.5 text-sm font-medium text-[#FFFFFF] shadow-lg shadow-gold/15 transition-transform hover:-translate-y-0.5"
            to="/contact"
          >
            <span>Book a Consultation</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
