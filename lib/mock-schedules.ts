export type ScheduleStatus = "active" | "upcoming" | "ended";
export type Recurrence = "once" | "daily" | "weekly" | "weekdays" | "weekends";

export type Schedule = {
  id: string;
  name: string;
  playlist: string;
  screens: string;
  startsAt: string;
  endsAt: string;
  dayParts: string;
  recurrence: Recurrence;
  status: ScheduleStatus;
  priority: "low" | "normal" | "high";
};

export const schedules: Schedule[] = [
  {
    id: "summer-sale-weekend",
    name: "Summer Sale Weekend",
    playlist: "Summer Sale Takeover",
    screens: "48 screens · atrium + entrances",
    startsAt: "2026-05-23 09:00",
    endsAt: "2026-05-25 22:00",
    dayParts: "09:00 – 22:00",
    recurrence: "once",
    status: "upcoming",
    priority: "high",
  },
  {
    id: "lunch-rush-menus",
    name: "Lunch Rush Menus",
    playlist: "Food Court Rotation",
    screens: "22 screens · food court",
    startsAt: "2026-05-01 11:30",
    endsAt: "2026-12-31 15:00",
    dayParts: "11:30 – 15:00",
    recurrence: "daily",
    status: "active",
    priority: "normal",
  },
  {
    id: "main-mall-default",
    name: "Main Mall (default)",
    playlist: "Main Mall Loop",
    screens: "64 screens · atrium",
    startsAt: "2026-01-01 00:00",
    endsAt: "2027-01-01 00:00",
    dayParts: "All day",
    recurrence: "daily",
    status: "active",
    priority: "low",
  },
  {
    id: "after-hours-brand",
    name: "After-hours Brand Reel",
    playlist: "After Hours Brand",
    screens: "12 screens · atrium",
    startsAt: "2026-05-21 22:00",
    endsAt: "2027-01-01 06:00",
    dayParts: "22:00 – 06:00",
    recurrence: "daily",
    status: "upcoming",
    priority: "normal",
  },
  {
    id: "weekend-luxury-takeover",
    name: "Weekend Luxury Takeover",
    playlist: "Premium Stores Only",
    screens: "8 screens · luxury wing",
    startsAt: "2026-04-01 10:00",
    endsAt: "2026-09-30 21:00",
    dayParts: "10:00 – 21:00",
    recurrence: "weekends",
    status: "active",
    priority: "high",
  },
  {
    id: "easter-promo",
    name: "Easter Promo",
    playlist: "Summer Sale Takeover",
    screens: "32 screens",
    startsAt: "2026-03-28 09:00",
    endsAt: "2026-04-05 22:00",
    dayParts: "09:00 – 22:00",
    recurrence: "once",
    status: "ended",
    priority: "normal",
  },
];

export const scheduleStatusLabel: Record<ScheduleStatus, string> = {
  active: "Active now",
  upcoming: "Upcoming",
  ended: "Ended",
};

export const scheduleStatusTone: Record<ScheduleStatus, "success" | "info" | "neutral"> = {
  active: "success",
  upcoming: "info",
  ended: "neutral",
};

export const recurrenceLabel: Record<Recurrence, string> = {
  once: "One-time",
  daily: "Daily",
  weekly: "Weekly",
  weekdays: "Weekdays",
  weekends: "Weekends",
};
