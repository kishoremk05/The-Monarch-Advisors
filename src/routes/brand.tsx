import { createFileRoute } from "@tanstack/react-router";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/brand")({
  head: () => ({
    meta: [
      { title: "Brand Kit & Identity — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Official The Monarch Advisors brand assets, horizontal lockup, obsidian & gold design tokens, and typography specifications.",
      },
    ],
  }),
  component: BrandPage,
});

const tokens = [
  { name: "Obsidian Canvas", hex: "#09090B", swatch: "bg-[#09090B]" },
  { name: "Charcoal Surface", hex: "#121216", swatch: "bg-[#121216]" },
  { name: "Sovereign Gold", hex: "#D4AF37", swatch: "bg-[#D4AF37]" },
  { name: "Champagne Gold", hex: "#E2C275", swatch: "bg-[#E2C275]" },
] as const;

function BrandPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="& Identity"
        badges={["Official Lockups", "Obsidian & Gold Tokens", "Playfair Display & Inter"]}
        description="Official visual identity system, logos, color tokens, and typographic hierarchy for The Monarch Advisors."
        eyebrow="Brand Governance"
        title="Brand Kit"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#09090B] p-8">
              <p className="text-[11px] uppercase tracking-widest text-gold">
                Primary Horizontal Lockup
              </p>
              <div className="mt-6 flex h-24 items-center justify-center rounded border border-white/10 bg-[#111114] p-4">
                <img alt="The Monarch Advisors Logo" className="h-12 w-auto" src={monarchLogo} />
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#09090B] p-8">
              <p className="text-[11px] uppercase tracking-widest text-gold">
                Executive Monogram Icon
              </p>
              <div className="mt-6 flex h-24 items-center justify-center rounded border border-white/10 bg-[#111114] p-4">
                <img
                  alt="The Monarch Advisors Icon"
                  className="h-14 w-14"
                  src="/monarch-icon.png"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {tokens.map((t) => (
              <div className="rounded-lg border border-white/10 bg-[#111114] p-4" key={t.name}>
                <div className={`h-14 w-full rounded border border-white/10 ${t.swatch}`} />
                <p className="mt-3 text-sm font-medium text-zinc-100">{t.name}</p>
                <p className="mt-0.5 font-mono text-xs text-gold-light">{t.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
