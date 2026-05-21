import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/root/contact-form";
import { PageHero } from "@/components/root/page-hero";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Contact — Rubenius",
  description:
    "Get in touch with the Rubenius team. We typically respond within 24 hours.",
};

const channels: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
  tone: string;
}[] = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@rubenius.com",
    href: "mailto:hello@rubenius.com",
    tone: "bg-blue-500/10 text-blue-400",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Bhubaneswar, Odisha · India",
    tone: "bg-violet-500/10 text-violet-400",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    tone: "bg-emerald-500/10 text-emerald-400",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri · 9:30 AM – 6:30 PM IST",
    tone: "bg-amber-500/10 text-amber-400",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={
          <>
            <MessageCircle className="h-3 w-3" strokeWidth={2.25} />
            Contact
          </>
        }
        title="Let's talk about your"
        titleAccent="screens."
        description="Whether you're managing 10 displays or 10,000 — drop us a note and we'll get back within 24 hours."
      />

      <section className="relative pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            <aside className="space-y-3 lg:col-span-2">
              <h2 className="text-lg font-semibold text-white">Other ways to reach us</h2>
              <p className="text-sm text-slate-400">
                Prefer email or phone? Pick whichever channel works for you.
              </p>
              <ul className="mt-4 space-y-2.5">
                {channels.map((c) => {
                  const Icon = c.icon;
                  const inner = (
                    <>
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                          c.tone
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs uppercase tracking-wider text-slate-500">
                          {c.label}
                        </div>
                        <div className="truncate text-sm font-medium text-white">
                          {c.value}
                        </div>
                      </div>
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="flex items-center gap-3 rounded-xl border border-white/5 bg-slate-900/40 p-4 transition-colors hover:border-white/10 hover:bg-slate-800/40"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-slate-900/40 p-4">
                          {inner}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                <div className="text-sm font-medium text-white">Looking for a demo?</div>
                <p className="mt-1 text-sm text-slate-400">
                  Tell us about your setup in the message field — we&apos;ll send you
                  a personalised walkthrough video within a business day.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
