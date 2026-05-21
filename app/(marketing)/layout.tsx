import type { ReactNode } from "react";

import { Footer } from "@/components/root/footer";
import { Navbar } from "@/components/root/navbar";

export const metadata = {
  title: "Rubenius — Digital Signage CMS",
  description:
    "Manage every screen, from one dashboard. The white-label digital signage CMS that lets you control content on every display, in every location.",
};

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-gray-950 text-slate-100 selection:bg-indigo-500/30 selection:text-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
