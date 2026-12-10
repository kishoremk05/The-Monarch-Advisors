import { engagementHighlights, monarchImages, serviceOfferings } from "@/components/monarch-data";

export function MonarchServices() {
  return (
    <section
      className="relative overflow-hidden border-b border-zinc-200 bg-[#F5F5F3] py-20 lg:py-24"
      id="services"
    >
      <img
        alt="Minimalist bright white luxury architectural interior"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        src={monarchImages.lightArch}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5F5F3]/85 via-[#F5F5F3]/75 to-[#F5F5F3]/90"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9A7B2C]">
              Our Services
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-medium leading-snug text-[#09090B] sm:text-4xl">
              End-to-End Consulting Solutions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
              Tailored advisory and execution across strategy, operations, and enterprise
              technology—built to deliver measurable, lasting advantage.
            </p>
            <a
              className="mt-7 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#9A7B2C] transition-colors hover:text-[#09090B]"
              href="#contact"
            >
              <span>Discuss Your Objectives</span>
              <span aria-hidden="true">→</span>
            </a>

            <div className="mt-8 border-t border-zinc-200 pt-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9A7B2C]">
                Engagement Model
              </p>
              <ul className="mt-4 space-y-3.5 text-xs">
                {engagementHighlights.map((item) => (
                  <li key={item.title}>
                    <span className="font-medium text-[#09090B]">{item.title}</span>
                    <p className="mt-0.5 leading-relaxed text-[#52525B]">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 lg:border-l lg:border-[#D4AF37]/30 lg:pl-12">
            <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {serviceOfferings.map((service) => (
                <a
                  className={`group flex flex-col justify-between gap-4 px-4 py-7 transition-colors sm:flex-row sm:items-center sm:gap-8 ${
                    service.featured
                      ? "border border-zinc-200/80 border-l-2 border-l-[#9A7B2C] bg-white/70 hover:bg-white/90"
                      : "hover:bg-white/50"
                  }`}
                  href="#contact"
                  key={service.number}
                >
                  <div className="flex items-start gap-6">
                    <span className="font-serif text-2xl font-normal tracking-tight text-[#9A7B2C] transition-colors">
                      {service.number}
                    </span>
                    <div className="border-l-2 border-[#D4AF37]/40 pl-4">
                      <h3 className="font-serif text-xl font-medium text-[#09090B] transition-colors group-hover:text-[#9A7B2C]">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#52525B]">
                        {service.description}
                      </p>
                      <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#71717A]">
                        {service.tags[0]}{" "}
                        <span
                          className={`mx-1.5 ${
                            service.featured ? "text-[#9A7B2C]" : "text-[#9A7B2C]/60"
                          }`}
                        >
                          •
                        </span>{" "}
                        {service.tags[1]}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="self-end text-lg text-[#9A7B2C] transition-transform duration-300 group-hover:translate-x-1.5 sm:self-center"
                  >
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
