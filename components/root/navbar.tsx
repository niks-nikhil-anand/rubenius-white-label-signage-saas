"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5"
    >
      <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-linear-to-br from-indigo-500 via-violet-500 to-purple-600 text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-transform group-hover:rotate-3">
        R
      </div>
      <span className="text-lg font-bold tracking-tight text-white">
        Rubenius
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-white/5 bg-gray-950/80 backdrop-blur-xl shadow-[0_1px_0_rgba(148,163,184,0.05)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm transition-colors",
                  active
                    ? "font-medium text-white"
                    : "text-slate-400 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            variant="ghost"
            className="text-slate-300 hover:bg-white/5 hover:text-white"
          >
            <Link href="/login">Log in</Link>
          </Button>
          <Button
            asChild
            className="group rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-5 text-white shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:from-indigo-500 hover:to-violet-500"
          >
            <Link href="/register">
              Start free trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-300 hover:bg-white/5 hover:text-white md:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full max-w-sm border-l-white/5 bg-gray-950 p-0 text-slate-100"
          >
            <SheetHeader className="flex flex-row items-center justify-between border-b border-white/5 px-5 py-4">
              <SheetTitle className="text-left">
                <Logo onClick={() => setMobileOpen(false)} />
              </SheetTitle>
              <button
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </SheetHeader>
            <nav className="flex flex-col px-5 py-8">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between py-4 text-2xl font-semibold tracking-tight transition-colors",
                    pathname.startsWith(item.href)
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5 opacity-30" />
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-2 border-t border-white/5 px-5 py-6">
              <Button
                asChild
                variant="outline"
                className="w-full border-white/10 bg-transparent text-white hover:bg-white/5"
              >
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  Log in
                </Link>
              </Button>
              <Button
                asChild
                className="w-full bg-linear-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500"
              >
                <Link href="/register" onClick={() => setMobileOpen(false)}>
                  Start free trial
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
