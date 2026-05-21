export type MediaType = "image" | "video" | "html" | "url";
export type MediaItem = {
  id: string;
  name: string;
  type: MediaType;
  sizeMb: number;
  durationSec: number | null;
  uploadedAt: string;
  uploadedBy: string;
  tags: string[];
  usedInPlaylists: number;
  resolution: string;
};

export const mediaItems: MediaItem[] = [
  {
    id: "summer-sale-promo",
    name: "Summer Sale Promo",
    type: "video",
    sizeMb: 84.2,
    durationSec: 30,
    uploadedAt: "2026-05-19",
    uploadedBy: "Rohit Mehra",
    tags: ["promo", "summer"],
    usedInPlaylists: 4,
    resolution: "1920×1080",
  },
  {
    id: "store-hours-board",
    name: "Store Hours Board",
    type: "image",
    sizeMb: 3.1,
    durationSec: null,
    uploadedAt: "2026-05-17",
    uploadedBy: "Neha Pillai",
    tags: ["wayfinding"],
    usedInPlaylists: 2,
    resolution: "1080×1920",
  },
  {
    id: "wayfinding-floor-2",
    name: "Wayfinding · Floor 2",
    type: "image",
    sizeMb: 5.4,
    durationSec: null,
    uploadedAt: "2026-05-15",
    uploadedBy: "Rohit Mehra",
    tags: ["wayfinding", "floor-2"],
    usedInPlaylists: 1,
    resolution: "1080×1920",
  },
  {
    id: "food-court-menu",
    name: "Food Court Menu",
    type: "html",
    sizeMb: 0.4,
    durationSec: 15,
    uploadedAt: "2026-05-14",
    uploadedBy: "Sandeep Joshi",
    tags: ["menu", "fnb"],
    usedInPlaylists: 3,
    resolution: "1920×1080",
  },
  {
    id: "brand-reel-q2",
    name: "Brand Reel Q2",
    type: "video",
    sizeMb: 142.7,
    durationSec: 45,
    uploadedAt: "2026-05-10",
    uploadedBy: "Rohit Mehra",
    tags: ["brand"],
    usedInPlaylists: 6,
    resolution: "3840×2160",
  },
  {
    id: "weather-widget",
    name: "Weather Widget",
    type: "url",
    sizeMb: 0,
    durationSec: 20,
    uploadedAt: "2026-05-04",
    uploadedBy: "Vinay Suresh",
    tags: ["widget", "live"],
    usedInPlaylists: 2,
    resolution: "1920×1080",
  },
  {
    id: "new-collection-aw26",
    name: "New Collection · AW26",
    type: "image",
    sizeMb: 7.8,
    durationSec: null,
    uploadedAt: "2026-04-28",
    uploadedBy: "Karan Shah",
    tags: ["promo", "fashion"],
    usedInPlaylists: 5,
    resolution: "3840×2160",
  },
  {
    id: "loyalty-program",
    name: "Loyalty Program",
    type: "video",
    sizeMb: 56.0,
    durationSec: 20,
    uploadedAt: "2026-04-22",
    uploadedBy: "Rohit Mehra",
    tags: ["loyalty"],
    usedInPlaylists: 3,
    resolution: "1920×1080",
  },
];

export const mediaTypeLabel: Record<MediaType, string> = {
  image: "Image",
  video: "Video",
  html: "HTML",
  url: "Web URL",
};

export const mediaTypeTone: Record<MediaType, "info" | "success" | "warning" | "neutral"> = {
  image: "info",
  video: "success",
  html: "warning",
  url: "neutral",
};

export function formatDuration(sec: number | null) {
  if (sec == null) return "—";
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return s ? `${m}m ${s}s` : `${m}m`;
}

export function formatSize(mb: number) {
  if (mb === 0) return "—";
  if (mb < 1) return `${(mb * 1024).toFixed(0)} KB`;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}
