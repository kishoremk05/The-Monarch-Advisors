import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { headerNavLinks, monarchOffices } from "@/components/monarch-data";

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
          {/* Brand */}
          <div className="col-span-12 lg:col-span-4">
            <a className="group inline-flex items-center gap-3" href="/#home">
              <div className="flex h-10 w-10 items-center justify-center rounded border border-[#D4AF37]/40 bg-[#121216] font-serif text-lg font-semibold tracking-tight text-[#D4AF37] transition-colors group-hover:border-[#D4AF37]">
                MA
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-base font-medium tracking-wide text-white">
                  The Monarch
                </span>
                <span className="text-[11px] font-normal uppercase tracking-widest text-zinc-400">
                  Advisors
                </span>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Strategic advisory for ambitious enterprises navigating transformation, capital
              allocation, and global scale.
            </p>
            <div className="mt-6">
              <a
                className="text-sm font-medium text-zinc-200 underline-offset-4 transition-colors hover:text-[#D4AF37] hover:underline"
                href="mailto:advisory@monarchadvisors.com"
              >
                advisory@monarchadvisors.com
              </a>
            </div>
          </div>

          {/* Firm */}
          <div className="col-span-6 md:col-span-4 lg:col-span-2">
            <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">Firm</p>
            <ul className="mt-5 space-y-3 text-sm text-[#A1A1AA]">
              {headerNavLinks.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("/#") ? (
                    <a className="transition-colors hover:text-[#D4AF37]" href={item.href}>
                      {item.label}
                    </a>
                  ) : (
                    <Link className="transition-colors hover:text-[#D4AF37]" to={item.href}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div className="col-span-6 md:col-span-4 lg:col-span-3">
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

          {/* Executive Briefing */}
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
              Executive Briefing
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA]">
              Quarterly insights on strategy, operations, and market shifts.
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

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#71717A]">
            <span>© {new Date().getFullYear()} The Monarch Advisors. All rights reserved.</span>
            <Link className="transition-colors hover:text-zinc-300" to="/about">
              Privacy Policy
            </Link>
            <Link className="transition-colors hover:text-zinc-300" to="/contact">
              Terms of Engagement
            </Link>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/5 text-xs text-zinc-400 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              href="#home"
            >
              in
            </a>
            <a
              aria-label="X (Twitter)"
              className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/5 text-xs text-zinc-400 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              href="#home"
            >
              X
            </a>
            <a
              aria-label="YouTube"
              className="flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-white/5 text-xs text-zinc-400 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              href="#home"
            >
              ▶
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
