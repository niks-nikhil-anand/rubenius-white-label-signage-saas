"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  CreditCard,
  Images,
  LayoutDashboard,
  ListMusic,
  Monitor,
  Settings,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";

const primary = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, shortcut: "⌘1" },
  { href: "/content", label: "Content", icon: Images, shortcut: "⌘2" },
  { href: "/playlists", label: "Playlists", icon: ListMusic, shortcut: "⌘3" },
  { href: "/screens", label: "Screens", icon: Monitor, shortcut: "⌘4" },
  { href: "/schedules", label: "Schedules", icon: CalendarDays, shortcut: "⌘5" },
  { href: "/analytics", label: "Analytics", icon: BarChart3, shortcut: "⌘6" },
];

const manage = [
  { href: "/users", label: "Team", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/billing", label: "Billing", icon: CreditCard },
];

function NavItem({
  href,
  label,
  icon: Icon,
  shortcut,
  active,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  shortcut?: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
        active
          ? "bg-white/10 text-white font-medium"
          : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-r bg-linear-to-b from-indigo-400 via-violet-500 to-purple-500" />
      )}
      <Icon
        className={cn(
          "h-5 w-5 transition-colors",
          active ? "text-white" : "text-slate-500 group-hover:text-slate-200"
        )}
        strokeWidth={1.75}
      />
      <span className="flex-1">{label}</span>
      {shortcut && (
        <kbd className="hidden font-mono text-[10px] tracking-tight text-slate-500 group-hover:text-slate-300 xl:inline">
          {shortcut}
        </kbd>
      )}
    </Link>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  return (
    <aside className="sticky top-0 hidden lg:flex h-screen w-64 shrink-0 flex-col self-start border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-5">
        <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-indigo-500 via-violet-500 to-purple-600 text-white font-semibold shadow-lg shadow-violet-500/20">
          <span className="relative">R</span>
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-tight text-white">Rubenius</span>
          <span className="text-xs text-slate-400">Phoenix Mall</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {primary.map((item) => (
            <li key={item.href}>
              <NavItem {...item} active={isActive(item.href)} />
            </li>
          ))}
        </ul>

        <div className="mt-6 mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Manage
        </div>
        <ul className="space-y-1">
          {manage.map((item) => (
            <li key={item.href}>
              <NavItem {...item} active={isActive(item.href)} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-pink-500 to-rose-500 text-sm font-semibold text-white">
            RM
          </div>
          <div className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-sm font-medium text-white">Rohit Mehra</span>
            <span className="truncate text-xs text-slate-400">Workspace owner</span>
          </div>
        </button>
      </div>
    </aside>
  );
}
