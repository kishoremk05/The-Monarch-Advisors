import { approachPhases, monarchImages } from "@/components/monarch-data";

export function MonarchApproach() {
  return (
    <section
      className="relative overflow-hidden border-b border-border-subtle/60 bg-white py-20 lg:py-24"
      id="approach"
    >
      <img
        alt="Minimalist bright white luxury architectural interior"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        src={monarchImages.lightArch}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/85 via-white/75 to-white/90"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9A7B2C]">
              Our Approach
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-medium leading-snug text-[#09090B]">
              A Practical, Results-Driven Approach
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
              <div
                aria-hidden="true"
                className="timeline-connector pointer-events-none absolute top-5 left-12 right-12 hidden h-px md:block"
              />
              {approachPhases.map((phase) => (
                <div className="relative flex flex-col items-center text-center" key={phase.number}>
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-white/90 text-xs font-medium text-[#9A7B2C]">
                    {phase.number}
                  </div>
                  <h3 className="mt-4 text-sm font-medium text-[#09090B]">{phase.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
