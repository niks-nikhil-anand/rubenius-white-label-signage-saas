export type ScreenStatus = "online" | "offline" | "syncing" | "error";
export type ScreenOrientation = "landscape" | "portrait";

export type Screen = {
  id: string;
  name: string;
  location: string;
  status: ScreenStatus;
  orientation: ScreenOrientation;
  resolution: string;
  currentPlaylist: string | null;
  lastSeen: string;
  device: string;
  version: string;
};

export const screens: Screen[] = [
  {
    id: "atrium-north-01",
    name: "Atrium North 01",
    location: "Ground floor · atrium",
    status: "online",
    orientation: "landscape",
    resolution: "1920×1080",
    currentPlaylist: "Main Mall Loop",
    lastSeen: "Just now",
    device: "BrightSign XT5",
    version: "v4.12.1",
  },
  {
    id: "atrium-north-02",
    name: "Atrium North 02",
    location: "Ground floor · atrium",
    status: "online",
    orientation: "landscape",
    resolution: "1920×1080",
    currentPlaylist: "Main Mall Loop",
    lastSeen: "Just now",
    device: "BrightSign XT5",
    version: "v4.12.1",
  },
  {
    id: "entrance-pillar-a",
    name: "Entrance Pillar A",
    location: "Main entrance",
    status: "online",
    orientation: "portrait",
    resolution: "1080×1920",
    currentPlaylist: "Wayfinding Only",
    lastSeen: "2 min ago",
    device: "Samsung Tizen",
    version: "v4.12.1",
  },
  {
    id: "food-court-01",
    name: "Food Court 01",
    location: "Level 3 · food court",
    status: "syncing",
    orientation: "landscape",
    resolution: "1920×1080",
    currentPlaylist: "Food Court Rotation",
    lastSeen: "Just now",
    device: "LG webOS",
    version: "v4.11.8",
  },
  {
    id: "food-court-02",
    name: "Food Court 02",
    location: "Level 3 · food court",
    status: "online",
    orientation: "landscape",
    resolution: "1920×1080",
    currentPlaylist: "Food Court Rotation",
    lastSeen: "Just now",
    device: "LG webOS",
    version: "v4.12.1",
  },
  {
    id: "cinema-foyer-01",
    name: "Cinema Foyer 01",
    location: "Level 4 · cinema",
    status: "offline",
    orientation: "landscape",
    resolution: "3840×2160",
    currentPlaylist: null,
    lastSeen: "3 h ago",
    device: "BrightSign XT5",
    version: "v4.10.2",
  },
  {
    id: "parking-board",
    name: "Parking Board",
    location: "Basement entry",
    status: "error",
    orientation: "landscape",
    resolution: "1920×1080",
    currentPlaylist: "Wayfinding Only",
    lastSeen: "11 min ago",
    device: "Raspberry Pi 5",
    version: "v4.12.1",
  },
  {
    id: "luxury-corridor-01",
    name: "Luxury Corridor 01",
    location: "Level 2 · luxury wing",
    status: "online",
    orientation: "portrait",
    resolution: "1080×1920",
    currentPlaylist: "Premium Stores Only",
    lastSeen: "Just now",
    device: "Samsung Tizen",
    version: "v4.12.1",
  },
];

export const screenStatusLabel: Record<ScreenStatus, string> = {
  online: "Online",
  offline: "Offline",
  syncing: "Syncing",
  error: "Error",
};

export const screenStatusTone: Record<ScreenStatus, "success" | "neutral" | "info" | "danger"> = {
  online: "success",
  offline: "neutral",
  syncing: "info",
  error: "danger",
};
