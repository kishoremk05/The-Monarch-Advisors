import { createFileRoute } from "@tanstack/react-router";
import { MonarchCaseStudies } from "@/components/monarch-case-studies";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchIndustries } from "@/components/monarch-industries";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Case Studies & Work — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Selected engagements where strategy, architecture, and execution delivered measurable enterprise transformation.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <div className="min-h-screen bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        <MonarchCaseStudies />
        <MonarchIndustries />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
