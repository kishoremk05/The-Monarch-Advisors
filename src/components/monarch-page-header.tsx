import type { ReactNode } from "react";
import { DriftNavbar } from "@/components/drift-navbar";
import { DriftReveal } from "@/components/drift-motion";

type MonarchPageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
};

export function MonarchPageHeader({ eyebrow, title, description }: MonarchPageHeaderProps) {
  return (
    <header className="bg-drift-cream pb-16 md:pb-24">
      <DriftNavbar variant="page" />
      <div className="mx-auto max-w-6xl px-6 pt-32 md:pt-36">
        <DriftReveal className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {eyebrow}
          </p>
          <h1 className="text-balance text-4xl font-normal leading-[1.08] text-drift-espresso sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        </DriftReveal>
      </div>
    </header>
  );
}
