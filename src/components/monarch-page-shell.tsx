import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { EditableSection } from "@/admin/editable-section";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { usePageSectionContent } from "@/hooks/use-cms";

export function MonarchPageShell({
  children,
  includeCta = true,
}: {
  children: ReactNode;
  includeCta?: boolean;
}) {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        {children}
        {includeCta && <MonarchFinalCta />}
      </main>
      <MonarchFooter />
    </div>
  );
}

export function MonarchPageHero({
  eyebrow,
  title,
  accent,
  description,
  badges,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  badges?: readonly string[];
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const defaults = {
    eyebrow,
    title,
    accent: accent ?? "",
    description,
  };
  const { data: copy, isVisible } = usePageSectionContent(pathname, "page_hero", defaults);

  return (
    <EditableSection
      defaultContent={defaults}
      isVisible={isVisible}
      route={pathname}
      sectionKey="page_hero"
      title="Page Hero"
    >
      <section className="border-b border-border-subtle/60 bg-obsidian py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-3xl font-medium leading-[1.1] tracking-tight text-zinc-100 sm:text-5xl">
            {copy.title} {copy.accent && <span className="text-gold-gradient">{copy.accent}</span>}
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {copy.description}
          </p>
          {badges && badges.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span
                  className="rounded border border-gold/30 bg-charcoal px-3 py-1 text-[11px] font-medium text-gold-light"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
    </EditableSection>
  );
}
