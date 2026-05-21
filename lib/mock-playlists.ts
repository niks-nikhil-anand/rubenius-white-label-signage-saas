export type PlaylistStatus = "live" | "draft" | "scheduled";

export type Playlist = {
  id: string;
  name: string;
  description: string;
  status: PlaylistStatus;
  items: number;
  durationSec: number;
  screensAssigned: number;
  updatedAt: string;
  updatedBy: string;
};

export const playlists: Playlist[] = [
  {
    id: "main-mall-loop",
    name: "Main Mall Loop",
    description: "Default loop across atrium screens",
    status: "live",
    items: 18,
    durationSec: 540,
    screensAssigned: 64,
    updatedAt: "2026-05-20",
    updatedBy: "Rohit Mehra",
  },
  {
    id: "food-court-rotation",
    name: "Food Court Rotation",
    description: "Menus + offers · level 3",
    status: "live",
    items: 12,
    durationSec: 360,
    screensAssigned: 22,
    updatedAt: "2026-05-19",
    updatedBy: "Sandeep Joshi",
  },
  {
    id: "summer-sale-takeover",
    name: "Summer Sale Takeover",
    description: "Promo-heavy loop for sale weekend",
    status: "scheduled",
    items: 9,
    durationSec: 270,
    screensAssigned: 48,
    updatedAt: "2026-05-18",
    updatedBy: "Rohit Mehra",
  },
  {
    id: "wayfinding-only",
    name: "Wayfinding Only",
    description: "Static directory · entrance pillars",
    status: "live",
    items: 6,
    durationSec: 180,
    screensAssigned: 8,
    updatedAt: "2026-05-12",
    updatedBy: "Neha Pillai",
  },
  {
    id: "after-hours-brand",
    name: "After Hours Brand",
    description: "Closed-hours brand reel",
    status: "draft",
    items: 4,
    durationSec: 240,
    screensAssigned: 0,
    updatedAt: "2026-05-09",
    updatedBy: "Karan Shah",
  },
  {
    id: "premium-stores-only",
    name: "Premium Stores Only",
    description: "Luxury floor curated loop",
    status: "draft",
    items: 7,
    durationSec: 300,
    screensAssigned: 0,
    updatedAt: "2026-05-02",
    updatedBy: "Rohit Mehra",
  },
];

export const playlistStatusLabel: Record<PlaylistStatus, string> = {
  live: "Live",
  draft: "Draft",
  scheduled: "Scheduled",
};

export const playlistStatusTone: Record<PlaylistStatus, "success" | "neutral" | "info"> = {
  live: "success",
  draft: "neutral",
  scheduled: "info",
};

export function formatPlaylistDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return s ? `${m}m ${s}s` : `${m}m`;
}
