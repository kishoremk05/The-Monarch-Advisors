import { Link } from "@tanstack/react-router";
import { EditableSection } from "@/admin/editable-section";
import { monarchImages } from "@/components/monarch-data";
import { monarchBrand } from "@/components/monarch-igaming-data";
import { usePageSectionContent, useSiteSettings } from "@/hooks/use-cms";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";

const finalCtaDefaults = {
  eyebrow: "Confidential Boardroom Engagement",
  heading: "Initiate Executive Advisory Liaison",
  description:
    "Protect your balance sheet, audit cashier leakages, and secure platform sovereignty. Connect directly with The Monarch Advisors under strict bilateral NDA.",
  backgroundUrl: "",
};

export function MonarchFinalCta() {
  const { data: cms, isVisible } = usePageSectionContent("/", "final_cta", finalCtaDefaults);
  const { data: settings } = useSiteSettings();
  const contactEmail = settings?.email || monarchBrand.email;
  const bgSrc = cms.backgroundUrl
    ? optimizeCloudinaryUrl(cms.backgroundUrl)
    : monarchImages.lightArch;

  return (
    <EditableSection
      defaultContent={finalCtaDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="final_cta"
      title="Final CTA Section"
    >
      <section
        className="relative overflow-hidden border-t border-b border-border-subtle/60 bg-[#FFFFFF] py-24 lg:py-28"
        id="contact"
      >
        <img
          alt="Minimalist bright white luxury architectural interior"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          src={bgSrc}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/35 to-white/65"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9A7B2C]">
            {cms.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-obsidian sm:text-4xl lg:text-[2.75rem]">
            {cms.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
            {cms.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              className="inline-flex w-full max-w-full min-w-0 items-center justify-center gap-2 rounded bg-obsidian px-4 py-3.5 text-xs font-medium text-[#FFFFFF] shadow-lg shadow-gold/15 transition-transform hover:-translate-y-0.5 sm:w-auto sm:gap-2.5 sm:px-7 sm:text-sm"
              href={`mailto:${contactEmail}?subject=Executive%20Briefing%20Request`}
            >
              <span className="min-w-0 truncate">Request Briefing: {contactEmail}</span>
              <span aria-hidden="true" className="shrink-0">
                →
              </span>
            </a>
            <Link
              className="inline-flex w-full items-center justify-center gap-2 rounded border border-obsidian/30 bg-white/85 px-6 py-3.5 text-sm font-medium text-obsidian transition-colors hover:border-obsidian sm:w-auto"
              to="/contact"
            >
              <span>Open Secure Form</span>
            </Link>
          </div>
          <p className="mt-5 text-[11px] font-medium uppercase tracking-widest text-[#71717A]">
            100% Commission-Free Practice · Zero Software Reseller Affiliations
          </p>
        </div>
      </section>
    </EditableSection>
  );
}
