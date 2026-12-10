import { createFileRoute } from "@tanstack/react-router";
import { MonarchApproach } from "@/components/monarch-approach";
import { MonarchCaseStudies } from "@/components/monarch-case-studies";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchHero } from "@/components/monarch-hero";
import { MonarchIndustries } from "@/components/monarch-industries";
import { MonarchServices } from "@/components/monarch-services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Monarch Advisors | Strategy, Technology & Growth" },
      {
        name: "description",
        content:
          "We help companies solve complex challenges, modernize operations, and build scalable, future-ready businesses.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        <MonarchHero />
        <MonarchServices />
        <MonarchIndustries />
        <MonarchApproach />
        <MonarchCaseStudies />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
