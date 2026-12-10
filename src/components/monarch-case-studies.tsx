import { featuredCaseStudy, secondaryCaseStudies } from "@/components/monarch-data";

export function MonarchCaseStudies() {
  return (
    <section className="border-b border-border-subtle/60 py-20 lg:py-24" id="case-studies">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#D4AF37]">
            Case Studies
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-zinc-100 sm:text-4xl lg:text-[2.75rem]">
            Real Results, <span className="text-gold-gradient">Real Impact</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Selected engagements where strategy, architecture, and execution delivered measurable
            enterprise transformation.
          </p>
        </div>

        {/* Featured Wide Card */}
        <article className="group grid grid-cols-1 items-center gap-8 rounded-lg border border-white/10 border-l-2 border-l-[#D4AF37] bg-[#111114] p-7 transition-colors hover:border-[#D4AF37]/40 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
              {featuredCaseStudy.category} <span className="mx-1.5 text-zinc-600">•</span>{" "}
              {featuredCaseStudy.scope}
            </p>
            <h3 className="mt-3 font-serif text-2xl font-medium text-zinc-100 transition-colors group-hover:text-gold-light sm:text-3xl">
              {featuredCaseStudy.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {featuredCaseStudy.description}
            </p>
            <a
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#D4AF37] transition-colors hover:text-gold-light"
              href="#contact"
            >
              <span>Read Case Study</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>

          <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {featuredCaseStudy.metrics.map((metric, idx) => (
              <div className={idx === 0 ? "pr-3" : idx === 1 ? "px-3" : "pl-3"} key={metric.label}>
                <p className="font-serif text-2xl font-medium text-gold-light sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-zinc-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </article>

        {/* Secondary Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryCaseStudies.map((study) => (
            <article
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-7 transition-colors hover:border-[#D4AF37]/40"
              key={study.title}
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
                  {study.category} <span className="mx-1.5 text-zinc-600">•</span> {study.scope}
                </p>
                <h3 className="mt-3 font-serif text-xl font-medium text-zinc-100 transition-colors group-hover:text-gold-light sm:text-2xl">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{study.description}</p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-8">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-serif text-xl font-medium text-gold-light">
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-zinc-400">{metric.label}</p>
                    </div>
                  ))}
                </div>
                <a
                  aria-label={`View ${study.title} case study`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-white/10 bg-obsidian text-[#D4AF37] transition-colors group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/10"
                  href="#contact"
                >
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
