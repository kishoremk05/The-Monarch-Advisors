import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { EditableSection } from "@/admin/editable-section";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import { monarchBrand } from "@/components/monarch-igaming-data";
import { submitNewsletterSubscriber, useSiteSettings } from "@/hooks/use-cms";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";

export function MonarchFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { data: settings } = useSiteSettings();

  const brandName = settings?.brandName || monarchBrand.name;
  const brandEmail = settings?.email || monarchBrand.email;
  const brandTagline = settings?.tagline || monarchBrand.tagline;
  const logoSrc = settings?.logoUrl ? optimizeCloudinaryUrl(settings.logoUrl) : monarchLogo;

  async function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await submitNewsletterSubscriber(email.trim());
    } catch {
      // Keep confirmation UX resilient if Supabase is unconfigured
    }
    setSubscribed(true);
    setEmail("");
  }

  return (
    <EditableSection kind="settings" route="/" sectionKey="global" title="Global Brand & Footer">
      <footer className="border-t border-[#D4AF37]/25 bg-[#09090B] pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 sm:col-span-2 lg:col-span-4">
              <Link className="group inline-flex items-center" to="/">
                <img
                  alt={brandName}
                  className="h-9 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-11"
                  src={logoSrc}
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA] sm:mt-5">
                {brandTagline}
              </p>
              <div className="mt-5 sm:mt-6">
                <a
                  className="break-all text-sm font-medium text-zinc-200 underline-offset-4 transition-colors hover:text-[#D4AF37] hover:underline sm:break-normal"
                  href={`mailto:${brandEmail}`}
                >
                  {brandEmail}
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-2">
              <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
                Advisory
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA] sm:mt-5">
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/igaming-consultant">
                    iGaming Consultant
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/fractional-cmo-coo">
                    Fractional CMO &amp; COO
                  </Link>
                </li>
                <li>
                  <Link
                    className="transition-colors hover:text-[#D4AF37]"
                    to="/advisory/pam-decoupling"
                  >
                    PAM Decoupling
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/unit-economics">
                    Unit Economics &amp; M&amp;A
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/igaming-platform">
                    Platform Architecture
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/sto-framework">
                    STO Framework
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-2">
              <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
                Systems &amp; Markets
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA] sm:mt-5">
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/decision-ai">
                    Decision AI &amp; Risk
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/crm-lifecycle">
                    CRM &amp; Lifecycle
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/methodology">
                    Methodology &amp; Models
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/markets">
                    Markets Matrix
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/markets/brazil">
                    Brazil SPA/MF
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/markets/ontario">
                    Ontario AGCO / iGO
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-2">
              <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
                Authority
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA] sm:mt-5">
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/authority">
                    Principal Authority
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/about">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/brand">
                    Brand Kit &amp; Identity
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/intelligence-map">
                    Intelligence Map
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/research">
                    Research Library
                  </Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#D4AF37]" to="/contact">
                    Contact / Secure Line
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0 sm:col-span-2 lg:col-span-2">
              <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
                Briefing
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA] sm:mt-5">
                Quarterly intelligence on statutory shifts and PAM architecture.
              </p>
              {subscribed ? (
                <p className="mt-4 rounded border border-[#D4AF37]/40 bg-white/5 px-3 py-2 text-xs text-[#E2C275]">
                  Subscribed.
                </p>
              ) : (
                <form className="mt-4 flex flex-col gap-2" onSubmit={handleSubscribe}>
                  <label className="sr-only" htmlFor="footer-email">
                    Email address
                  </label>
                  <input
                    className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none"
                    id="footer-email"
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    type="email"
                    value={email}
                  />
                  <button
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E2C275]"
                    type="submit"
                  >
                    <span>Subscribe</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:mt-16 sm:flex-row sm:pt-8 sm:text-left">
            <p className="text-xs text-[#71717A]">
              © {new Date().getFullYear()} {monarchBrand.name} · 100% Vendor-Neutral Advisory
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#71717A] sm:justify-end">
              <Link className="transition-colors hover:text-zinc-300" to="/brand">
                Brand Kit
              </Link>
              <Link className="transition-colors hover:text-zinc-300" to="/methodology">
                Methodology
              </Link>
              <Link className="transition-colors hover:text-zinc-300" to="/intelligence-map">
                Intelligence Map
              </Link>
              <Link className="transition-colors hover:text-zinc-300" to="/contact">
                Secure Line
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </EditableSection>
  );
}
