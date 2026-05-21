"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "submitting" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  function handleChange<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    // Simulate network — this is a mock
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-10 text-center"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15">
              <CheckCircle2 className="h-7 w-7 text-emerald-400" strokeWidth={1.75} />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-white">Message sent.</h3>
            <p className="mt-2 text-sm text-slate-400">
              Thanks {form.name ? form.name.split(" ")[0] : "for reaching out"} — we&apos;ll get back to you within 24 hours.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setStatus("idle");
                setForm({ name: "", email: "", company: "", message: "" });
              }}
              className="mt-6 rounded-full border-white/10 bg-transparent text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-white/5 bg-slate-900/40 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm text-slate-300">
                  Name
                </Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Ananya Kapoor"
                  className="h-11 border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-slate-300">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="you@company.com"
                  className="h-11 border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="company" className="text-sm text-slate-300">
                Company
              </Label>
              <Input
                id="company"
                value={form.company}
                onChange={(e) => handleChange("company", e.target.value)}
                placeholder="RetailMax India"
                className="h-11 border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm text-slate-300">
                Message
              </Label>
              <Textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder="Tell us about your screens, your timeline, and how we can help."
                className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
              />
            </div>

            <Button
              type="submit"
              disabled={status === "submitting"}
              className="group h-11 w-full rounded-full bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:from-indigo-500 hover:to-violet-500 disabled:opacity-70 sm:w-auto sm:px-8"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
