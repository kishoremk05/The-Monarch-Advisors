import { createFileRoute } from "@tanstack/react-router";
import { MonarchCaseBriefings } from "@/components/monarch-case-briefings";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchPipeline } from "@/components/monarch-pipeline";
import { MonarchSimulator } from "@/components/monarch-simulator";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Intelligence, Unit Economics & Case Briefings — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Audited performance milestones, royalty sensitivity simulator, and 12-node execution pipeline.",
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
        <MonarchCaseBriefings />
        <MonarchSimulator />
        <MonarchPipeline />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
