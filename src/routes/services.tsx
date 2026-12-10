import { createFileRoute } from "@tanstack/react-router";
import { MonarchDiagnostics } from "@/components/monarch-diagnostics";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchPractices } from "@/components/monarch-practices";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Consulting & Solutions — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Six core iGaming advisory practices, role-calibrated scoping, and commercial engagement tracks.",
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
        <MonarchPractices />
        <MonarchDiagnostics />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
