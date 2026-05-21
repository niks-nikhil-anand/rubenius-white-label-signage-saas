import {
  BarChart3,
  CalendarDays,
  Images,
  LayoutDashboard,
  ListMusic,
  Monitor,
  Search,
} from "lucide-react";

export function DashboardMockup({ variant = "overview" }: { variant?: "overview" | "library" | "screens" | "schedules" }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-slate-800/80 to-slate-950 shadow-2xl ring-1 ring-white/5">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/5 bg-slate-900/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        </div>
        <div className="ml-3 flex flex-1 items-center gap-2 rounded-md bg-slate-800/80 px-3 py-1 text-[10px] text-slate-500">
          <span className="text-slate-600">https://</span>
          <span className="text-slate-400">app.rubenius.com</span>
          <span className="text-slate-600">/{variant === "overview" ? "dashboard" : variant}</span>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-44 shrink-0 flex-col border-r border-white/5 bg-slate-950/90 p-3 sm:flex">
          <div className="mb-4 flex items-center gap-2 px-2 py-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-linear-to-br from-indigo-500 to-violet-600 text-[10px] font-bold text-white">
              R
            </div>
            <div className="text-[10px] font-semibold text-white">Rubenius</div>
          </div>
          {[
            { icon: LayoutDashboard, label: "Dashboard", active: variant === "overview" },
            { icon: Images, label: "Content", active: variant === "library" },
            { icon: ListMusic, label: "Playlists" },
            { icon: Monitor, label: "Screens", active: variant === "screens" },
            { icon: CalendarDays, label: "Schedules", active: variant === "schedules" },
            { icon: BarChart3, label: "Analytics" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={
                  item.active
                    ? "relative mb-1 flex items-center gap-2 rounded-md bg-white/10 px-2 py-1.5"
                    : "mb-1 flex items-center gap-2 rounded-md px-2 py-1.5"
                }
              >
                {item.active && (
                  <span className="absolute left-0 top-1/2 h-3 w-0.5 -translate-y-1/2 rounded-r bg-linear-to-b from-indigo-400 to-purple-500" />
                )}
                <Icon
                  className={item.active ? "h-3 w-3 text-white" : "h-3 w-3 text-slate-500"}
                  strokeWidth={1.75}
                />
                <div
                  className={
                    item.active
                      ? "text-[10px] font-medium text-white"
                      : "text-[10px] text-slate-500"
                  }
                >
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Content area */}
        <div className="flex flex-1 flex-col">
          {/* Top bar */}
          <div className="flex items-center gap-3 border-b border-white/5 px-4 py-3">
            <div className="text-[10px] text-slate-500">
              Dashboard
              <span className="mx-1 text-slate-700">/</span>
              <span className="text-slate-300">
                {variant === "overview"
                  ? "Overview"
                  : variant === "library"
                    ? "Content"
                    : variant === "screens"
                      ? "Screens"
                      : "Schedules"}
              </span>
            </div>
            <div className="ml-auto flex items-center gap-2 rounded-md bg-slate-800/80 px-2 py-1 text-[9px] text-slate-500">
              <Search className="h-3 w-3" />
              <span>Search…</span>
            </div>
            <div className="h-5 w-5 rounded-full bg-linear-to-br from-pink-500 to-rose-500" />
          </div>

          {/* Body */}
          <div className="space-y-3 p-4">
            {variant === "library" ? <LibraryBody /> : variant === "screens" ? <ScreensBody /> : variant === "schedules" ? <SchedulesBody /> : <OverviewBody />}
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewBody() {
  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {[
          { tone: "from-blue-500/40 to-blue-600/10", value: "184", label: "Screens" },
          { tone: "from-violet-500/40 to-violet-600/10", value: "68k", label: "Plays" },
          { tone: "from-emerald-500/40 to-emerald-600/10", value: "12", label: "Playlists" },
          { tone: "from-amber-500/40 to-amber-600/10", value: "412 GB", label: "Storage" },
        ].map((m) => (
          <div key={m.label} className="rounded-md border border-white/5 bg-slate-900/60 p-2">
            <div className={`mb-1.5 h-1.5 w-1.5 rounded-full bg-linear-to-br ${m.tone}`} />
            <div className="text-[11px] font-bold text-white">{m.value}</div>
            <div className="text-[8px] text-slate-500">{m.label}</div>
          </div>
        ))}
      </div>
      <div className="rounded-md border border-white/5 bg-slate-900/60 p-3">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-[9px] text-slate-400">Plays over time</div>
          <div className="text-[8px] text-slate-600">30 days</div>
        </div>
        <svg viewBox="0 0 200 60" className="h-14 w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="mockFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,50 C20,40 40,42 60,32 C80,22 100,28 120,18 C140,12 160,18 180,10 L200,8 L200,60 L0,60 Z"
            fill="url(#mockFill)"
          />
          <path
            d="M0,50 C20,40 40,42 60,32 C80,22 100,28 120,18 C140,12 160,18 180,10 L200,8"
            fill="none"
            stroke="#6366f1"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </>
  );
}

function LibraryBody() {
  const tiles = [
    "from-blue-500/30 to-violet-500/20",
    "from-pink-500/30 to-rose-500/20",
    "from-emerald-500/30 to-teal-500/20",
    "from-amber-500/30 to-orange-500/20",
    "from-indigo-500/30 to-blue-500/20",
    "from-fuchsia-500/30 to-purple-500/20",
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {tiles.map((t, i) => (
        <div key={i} className="relative aspect-video overflow-hidden rounded-md border border-white/5">
          <div className={`absolute inset-0 bg-linear-to-br ${t}`} />
          <div className="absolute left-1.5 top-1.5 rounded bg-white/20 px-1 py-0.5 text-[7px] font-bold text-white">
            {i % 2 === 0 ? "IMG" : "VIDEO"}
          </div>
        </div>
      ))}
    </div>
  );
}

function ScreensBody() {
  return (
    <div className="space-y-1.5">
      {[
        { name: "Atrium North 01", status: "online" },
        { name: "Food Court 02", status: "online" },
        { name: "Cinema Foyer 01", status: "offline" },
        { name: "Luxury Corridor", status: "syncing" },
      ].map((s) => (
        <div
          key={s.name}
          className="flex items-center gap-2 rounded-md border border-white/5 bg-slate-900/60 px-2 py-1.5"
        >
          <span
            className={
              s.status === "online"
                ? "h-1.5 w-1.5 rounded-full bg-emerald-500"
                : s.status === "offline"
                  ? "h-1.5 w-1.5 rounded-full bg-red-500"
                  : "h-1.5 w-1.5 rounded-full bg-blue-500"
            }
          />
          <span className="text-[9px] font-medium text-white">{s.name}</span>
          <span className="ml-auto text-[8px] capitalize text-slate-500">{s.status}</span>
        </div>
      ))}
    </div>
  );
}

function SchedulesBody() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <>
      <div className="grid grid-cols-7 gap-1">
        {days.map((d, i) => (
          <div key={i} className="text-center text-[8px] text-slate-500">
            {d}
          </div>
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            className="h-8 rounded border border-white/5 bg-slate-900/60 p-1"
          >
            <div
              className={
                i % 3 === 0
                  ? "h-1.5 w-full rounded-sm bg-linear-to-r from-indigo-500/70 to-violet-500/70"
                  : i % 4 === 0
                    ? "h-1.5 w-full rounded-sm bg-pink-500/70"
                    : "h-1.5 w-2/3 rounded-sm bg-amber-500/60"
              }
            />
          </div>
        ))}
      </div>
    </>
  );
}
