import type { ReactNode } from "react";

export const metadata = {
  title: "Account — Rubenius",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950 text-slate-100 selection:bg-indigo-500/30 selection:text-white">
      {children}
    </div>
  );
}
