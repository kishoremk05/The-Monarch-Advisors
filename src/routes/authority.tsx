import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/authority")({
  head: () => ({
    meta: [
      { title: "Principal Authority & Institutional Credentials — The Monarch Advisors" },
      {
        name: "description",
        content:
          "12+ years C-level iGaming operations pedigree, 27+ open-access dossiers, 40+ system audits, and 0.00% vendor kickbacks.",
      },
    ],
  }),
  component: AuthorityPage,
});

function AuthorityPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="100% Vendor-Neutral"
        badges={[
          "12+ Years C-Level",
          "40+ System Audits",
          "27+ Papers & Dossiers",
          "0.00% Kickbacks",
        ]}
        description="Led by former COO/CMO executives with direct multi-million Euro P&L command across regulated UKGC, Ontario AGCO, EU, and LatAm iGaming operations."
        eyebrow="Principal Authority"
        title="Uncompromising Operational Credibility,"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-gold/30 bg-[#111114] p-7 lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                Institutional Thesis
              </p>
              <blockquote className="mt-4 font-serif text-xl italic leading-relaxed text-zinc-100">
                &ldquo;In iGaming, there is no substitute for live operational experience.
                Monolithic software vendors incentivize complex rev-share lock-ins. We exist to
                restore complete strategic and financial sovereignty back to operators.&rdquo;
              </blockquote>
              <p className="mt-5 text-xs font-medium text-gold-light">
                The Monarch Advisors · Principal Systems &amp; Strategy Practice
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  title: "12+ Years Sector Practice",
                  desc: "Direct former COO/CMO experience managing multi-million Euro budgets and cashier operations.",
                },
                {
                  title: "Multi-Jurisdiction Coverage",
                  desc: "First-hand regulatory entry across UK (UKGC), Brazil (SPA/MF), Ontario (AGCO), and US markets.",
                },
                {
                  title: "End-to-End Alignment",
                  desc: "Bridging the gap between technical software layers and executive board P&L targets.",
                },
                {
                  title: "Independent Alignment",
                  desc: "Zero vendor kickbacks or software reseller rebates. 100% aligned with your corporate bottom line.",
                },
              ].map((item) => (
                <div
                  className="rounded-lg border border-white/10 bg-[#111114] p-6"
                  key={item.title}
                >
                  <h2 className="font-serif text-lg font-medium text-gold-light">{item.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
