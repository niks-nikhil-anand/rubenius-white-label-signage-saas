export const playsLast30Days = [
  { day: "Apr 22", plays: 41200 },
  { day: "Apr 24", plays: 43850 },
  { day: "Apr 26", plays: 48420 },
  { day: "Apr 28", plays: 45110 },
  { day: "Apr 30", plays: 47980 },
  { day: "May 02", plays: 52310 },
  { day: "May 04", plays: 55120 },
  { day: "May 06", plays: 51200 },
  { day: "May 08", plays: 54870 },
  { day: "May 10", plays: 58390 },
  { day: "May 12", plays: 60240 },
  { day: "May 14", plays: 58110 },
  { day: "May 16", plays: 62870 },
  { day: "May 18", plays: 65310 },
  { day: "May 20", plays: 68920 },
];

export const playsByCategory = [
  { name: "Promo", value: 312000 },
  { name: "Wayfinding", value: 184000 },
  { name: "Menu / F&B", value: 142000 },
  { name: "Brand", value: 98000 },
  { name: "Widgets", value: 64000 },
];

export const screenUptimeLast7Days = [
  { day: "Mon", uptime: 98.7 },
  { day: "Tue", uptime: 99.1 },
  { day: "Wed", uptime: 99.4 },
  { day: "Thu", uptime: 96.2 },
  { day: "Fri", uptime: 99.6 },
  { day: "Sat", uptime: 99.8 },
  { day: "Sun", uptime: 99.5 },
];

export type TopContent = {
  name: string;
  type: "video" | "image" | "html" | "url";
  plays: number;
  totalDurationMin: number;
};

export const topContent: TopContent[] = [
  { name: "Summer Sale Promo", type: "video", plays: 18420, totalDurationMin: 9210 },
  { name: "Brand Reel Q2", type: "video", plays: 14210, totalDurationMin: 10657 },
  { name: "Food Court Menu", type: "html", plays: 12890, totalDurationMin: 3222 },
  { name: "Wayfinding · Floor 2", type: "image", plays: 11340, totalDurationMin: 1890 },
  { name: "Loyalty Program", type: "video", plays: 8920, totalDurationMin: 2973 },
  { name: "New Collection · AW26", type: "image", plays: 7480, totalDurationMin: 1247 },
];
