import { createFileRoute } from "@tanstack/react-router";
import { MonarchCaseBriefings } from "@/components/monarch-case-briefings";
import { MonarchDiagnostics } from "@/components/monarch-diagnostics";
import { MonarchFaq } from "@/components/monarch-faq";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchHero } from "@/components/monarch-hero";
import { MonarchPipeline } from "@/components/monarch-pipeline";
import { MonarchPractices } from "@/components/monarch-practices";
import { MonarchRegulatory } from "@/components/monarch-regulatory";
import { MonarchResearch } from "@/components/monarch-research";
import { MonarchSimulator } from "@/components/monarch-simulator";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Monarch Advisors | iGaming Consultancy, Regulation & Systems" },
      {
        name: "description",
        content:
          "Independent iGaming advisory for operators, investors, and growth teams across UKGC, Ontario AGCO, and Brazil SPA/MF with 0% vendor kickbacks.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        <MonarchHero />
        <MonarchPractices />
        <MonarchDiagnostics />
        <MonarchCaseBriefings />
        <MonarchRegulatory />
        <MonarchSimulator />
        <MonarchPipeline />
        <MonarchResearch />
        <MonarchFaq />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
