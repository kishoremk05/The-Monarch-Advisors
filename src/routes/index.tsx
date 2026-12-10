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
      {
        property: "og:title",
        content: "The Monarch Advisors | iGaming Consultancy, Regulation & Systems",
      },
      {
        property: "og:description",
        content:
          "Vendor-neutral iGaming strategy, operations, payments, and regulatory intelligence with 0% supplier kickbacks.",
      },
      { property: "og:url", content: "https://the-monarch-advisors.vercel.app/" },
      {
        property: "og:image",
        content: "https://the-monarch-advisors.vercel.app/monarch-icon.png",
      },
      {
        name: "twitter:title",
        content: "The Monarch Advisors | iGaming Consultancy, Regulation & Systems",
      },
      {
        name: "twitter:description",
        content:
          "Vendor-neutral iGaming strategy, operations, payments, and regulatory intelligence with 0% supplier kickbacks.",
      },
      {
        name: "twitter:image",
        content: "https://the-monarch-advisors.vercel.app/monarch-icon.png",
      },
    ],
    links: [{ rel: "canonical", href: "https://the-monarch-advisors.vercel.app/" }],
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
