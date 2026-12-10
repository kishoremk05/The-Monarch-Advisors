import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import { monarchOffices } from "@/components/monarch-data";
import { monarchBrand } from "@/components/monarch-igaming-data";

export function MonarchFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#09090B] pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-10 lg:gap-12">
          <div className="col-span-12 lg:col-span-4">
            <Link className="group inline-flex items-center" to="/">
              <img
                alt="The Monarch Advisors"
                className="h-10 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-11"
                src={monarchLogo}
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {monarchBrand.tagline}
            </p>
            <div className="mt-6">
              <a
                className="text-sm font-medium text-zinc-200 underline-offset-4 transition-colors hover:text-[#D4AF37] hover:underline"
                href={`mailto:${monarchBrand.email}`}
              >
                {monarchBrand.email}
              </a>
            </div>
          </div>

          <div className="col-span-6 md:col-span-3 lg:col-span-2">
            <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">Advisory</p>
            <ul className="mt-5 space-y-3 text-sm text-[#A1A1AA]">
              <li>
                <Link className="transition-colors hover:text-[#D4AF37]" to="/services">
                  iGaming Consulting
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#D4AF37]" to="/services">
                  Fractional CMO &amp; COO
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#D4AF37]" to="/work">
                  PAM Decoupling
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#D4AF37]" to="/work">
                  Unit Economics &amp; M&amp;A
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#D4AF37]" to="/markets">
                  Markets Matrix
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-12 min-w-0 sm:col-span-6 md:col-span-3 lg:col-span-3">
            <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">Offices</p>
            <ul className="mt-5 space-y-4 text-sm">
              {monarchOffices.map((office) => (
                <li key={office.city}>
                  <p className="font-medium text-zinc-200">{office.city}</p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">{office.address}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
              Executive Briefing
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA]">
              Quarterly intelligence on statutory shifts, PAM architecture, and unit economics.
            </p>
            {subscribed ? (
              <p className="mt-4 rounded border border-[#D4AF37]/40 bg-white/5 px-3.5 py-2.5 text-xs text-[#E2C275]">
                Subscribed. You will receive our next quarterly briefing.
              </p>
            ) : (
              <form className="mt-4 flex flex-col gap-2.5" onSubmit={handleSubscribe}>
                <label className="sr-only" htmlFor="footer-email">
                  Email address
                </label>
                <input
                  className="w-full rounded border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-0"
                  id="footer-email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  type="email"
                  value={email}
                />
                <button
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#09090B] transition-colors hover:bg-[#E2C275]"
                  type="submit"
                >
                  <span>Subscribe</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-[#71717A]">
            © {new Date().getFullYear()} {monarchBrand.name} · 100% Vendor-Neutral Advisory
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#71717A]">
            <Link className="transition-colors hover:text-zinc-300" to="/about">
              Authority
            </Link>
            <Link className="transition-colors hover:text-zinc-300" to="/markets">
              Markets
            </Link>
            <Link className="transition-colors hover:text-zinc-300" to="/services">
              Services
            </Link>
            <Link className="transition-colors hover:text-zinc-300" to="/contact">
              Secure Line
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
