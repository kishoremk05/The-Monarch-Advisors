import { createFileRoute } from "@tanstack/react-router";
import { MonarchApproach } from "@/components/monarch-approach";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchServices } from "@/components/monarch-services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Practices — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Explore our business strategy, digital transformation, operations advisory, and technology consulting services.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="min-h-screen bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        <MonarchServices />
        <MonarchApproach />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
