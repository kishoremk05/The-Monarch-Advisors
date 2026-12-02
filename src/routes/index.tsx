import { createFileRoute } from "@tanstack/react-router";
import { DriftAbout } from "@/components/drift-about";
import { DriftApproach } from "@/components/drift-approach";
import { DriftContact } from "@/components/drift-contact";
import { DriftFaq } from "@/components/drift-faq";
import { DriftFeatures } from "@/components/drift-features";
import { DriftFit } from "@/components/drift-fit";
import { DriftNavbar } from "@/components/drift-navbar";
import { MonarchGlassHero } from "@/components/monarch-glass-hero";
import { MonarchMandates } from "@/components/monarch-mandates";
import { MonarchPerspectives } from "@/components/monarch-perspectives";
import { MonarchVideoSection } from "@/components/monarch-video-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Monarch Advisors — Independent Strategy & Executive Advisory" },
      {
        name: "description",
        content:
          "The Monarch Advisors is an independent strategy consultancy helping CEOs, founders, and boards navigate growth, M&A, and transformation.",
      },
      {
        property: "og:title",
        content: "The Monarch Advisors — Independent Strategy & Executive Advisory",
      },
      {
        property: "og:description",
        content:
          "Clear, conviction-led counsel for the strategic decisions, transactions, and transformations shaping what comes next.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <DriftNavbar showAfterScroll={480} />
      <MonarchGlassHero />
      <DriftAbout />
      <DriftFeatures />
      <MonarchVideoSection />
      <DriftApproach />
      <MonarchMandates />
      <DriftFit />
      <MonarchPerspectives />
      <DriftFaq />
      <DriftContact />
    </main>
  );
}
