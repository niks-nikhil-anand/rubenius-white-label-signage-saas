import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const columns = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/", label: "Changelog" },
      { href: "/", label: "Documentation" },
      { href: "/", label: "API reference" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/", label: "Careers" },
      { href: "/", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/", label: "Partners" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/", label: "Privacy" },
      { href: "/", label: "Terms" },
      { href: "/", label: "Cookies" },
      { href: "/", label: "SLA" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "https://twitter.com", label: "Twitter" },
      { href: "https://linkedin.com", label: "LinkedIn" },
      { href: "https://youtube.com", label: "YouTube" },
      { href: "mailto:hello@rubenius.com", label: "hello@rubenius.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top: brand + columns */}
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 via-violet-500 to-purple-600 text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.25)]">
                R
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Rubenius
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              The white-label digital signage CMS for modern businesses.
              Built in India, designed for scale.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://twitter.com"
                aria-label="Twitter / X"
                className="text-slate-600 transition-colors hover:text-slate-300"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="text-slate-600 transition-colors hover:text-slate-300"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                aria-label="YouTube"
                className="text-slate-600 transition-colors hover:text-slate-300"
              >
                <YoutubeIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-slate-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-white/5 bg-slate-900/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-md">
            <h3 className="text-base font-semibold text-white">
              Stay updated with Rubenius
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Product updates, launches, and signage industry insights — once a month.
            </p>
          </div>
          <form className="flex w-full max-w-md items-center gap-0">
            <Input
              type="email"
              placeholder="you@company.com"
              className="h-11 rounded-l-full rounded-r-none border-white/10 bg-slate-800/60 text-white placeholder:text-slate-500 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
            />
            <Button
              type="submit"
              className="h-11 shrink-0 rounded-l-none rounded-r-full bg-linear-to-r from-indigo-600 to-violet-600 px-5 text-white hover:from-indigo-500 hover:to-violet-500"
            >
              Subscribe
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/5 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Rubenius by Aivorn Technology. All rights reserved.</span>
          <span className="flex flex-wrap items-center gap-3">
            <span>Built in India</span>
            <span className="text-slate-700">·</span>
            <span>Powered by BrightSign</span>
            <span className="text-slate-700">·</span>
            <span>Hosted on AWS Mumbai</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
