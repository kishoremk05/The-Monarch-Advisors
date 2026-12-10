import { createFileRoute } from "@tanstack/react-router";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchRegulatory } from "@/components/monarch-regulatory";

export const Route = createFileRoute("/markets")({
  head: () => ({
    meta: [
      { title: "Markets & Regulatory Intelligence — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Primary-source gaming tax burdens, statutory briefs, and market status across Ontario AGCO, Brazil SPA/MF, New Jersey DGE, Netherlands KSA, and UKGC.",
      },
    ],
  }),
  component: MarketsPage,
});

function MarketsPage() {
  return (
    <div className="min-h-screen bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        <MonarchRegulatory />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
