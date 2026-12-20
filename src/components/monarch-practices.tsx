import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { EditableSection } from "@/admin/editable-section";
import { practiceAreas, roleScopes } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const practicesDefaults = {
  eyebrow: "03 · Advisory Overview",
  headline: "iGaming Consulting Across",
  headlineHighlight: "Six Core Practice Areas",
  description:
    "Rather than separating board strategy from underlying software decisions, our practice evaluates commercial economics, regulatory exposure, and technical dependencies together.",
  roleEyebrow: "Role-Calibrated Scoping",
  roleHeadline: "Tailored Advisory Priorities by Leadership Role",
  roleDescription:
    "Select your mandate to inspect concrete deliverables, audit scope, and benchmark targets for founders, investors, C-suite executives, and engineering leaders.",
};

export function MonarchPractices() {
  const { data: copy, isVisible } = usePageSectionContent("/", "practices", practicesDefaults);
  const [activeRole, setActiveRole] = useState<string>(roleScopes[0].id);
  const currentScope = roleScopes.find((r) => r.id === activeRole) ?? roleScopes[0];

  return (
    <EditableSection
      defaultContent={practicesDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="practices"
      title="Six Core Practice Areas & Role Scoping"
    >
      {/* 03 · Advisory Overview */}
      <section
        className="border-b border-border-subtle/60 bg-obsidian py-20 lg:py-24"
        id="services"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-zinc-100 sm:text-4xl">
              {copy.headline} <span className="text-gold-gradient">{copy.headlineHighlight}</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {copy.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <article
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-7 transition-colors hover:border-gold/40"
                key={area.number}
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                    {area.number} · {area.tag}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-medium text-zinc-100 transition-colors group-hover:text-gold-light">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{area.description}</p>
                </div>
                <Link
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-gold-light transition-colors hover:text-gold"
                  to={area.to}
                >
                  <span>{area.cta}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Calibrated Scoping */}
      <section className="border-b border-zinc-200 bg-[#F5F5F3] py-20 text-[#09090B] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9A7B2C]">
                Role-Calibrated Scoping
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-medium leading-snug sm:text-4xl">
                Tailored Advisory Priorities by Leadership Role
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                Select your mandate to inspect concrete deliverables, audit scope, and benchmark
                targets for founders, investors, C-suite executives, and engineering leaders.
              </p>
            </div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#9A7B2C]">
              Advisory Scope by Role · {currentScope.index}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {roleScopes.map((role) => {
              const selected = role.id === activeRole;
              return (
                <button
                  aria-selected={selected}
                  className={`cursor-pointer rounded border px-4 py-2 text-xs font-medium transition-colors ${
                    selected
                      ? "border-[#09090B] bg-[#09090B] text-[#E2C275]"
                      : "border-zinc-300 bg-white text-[#09090B] hover:border-[#9A7B2C]"
                  }`}
                  key={role.id}
                  onClick={() => setActiveRole(role.id)}
                  role="tab"
                  type="button"
                >
                  {role.id}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 rounded-lg border border-zinc-200 bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A7B2C]">
                {currentScope.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#09090B] sm:text-3xl">
                {currentScope.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52525B]">
                {currentScope.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  className="inline-flex items-center gap-2 rounded bg-[#09090B] px-5 py-2.5 text-xs font-medium text-[#E2C275] transition-opacity hover:opacity-90"
                  to="/services"
                >
                  <span>Explore STO Framework</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  className="inline-flex items-center gap-2 rounded border border-zinc-300 px-5 py-2.5 text-xs font-medium text-[#09090B] transition-colors hover:border-[#9A7B2C]"
                  href="#royalty-simulator"
                >
                  <span>GGR Royalty Simulator</span>
                </a>
              </div>
            </div>
            <div className="rounded border border-[#D4AF37]/40 bg-[#F5F5F3] p-6 lg:col-span-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A7B2C]">
                {currentScope.outcomeLabel}
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-[#09090B]">
                {currentScope.outcomeValue}
              </p>
            </div>
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
