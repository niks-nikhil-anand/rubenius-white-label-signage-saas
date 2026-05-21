import {
  Activity,
  BarChart3,
  Boxes,
  Brush,
  CalendarDays,
  CloudUpload,
  CreditCard,
  FileSpreadsheet,
  Images,
  LayoutDashboard,
  ListMusic,
  Lock,
  Monitor,
  Palette,
  Send,
  type LucideIcon,
} from "lucide-react";

export type FeatureTone = "blue" | "violet" | "emerald" | "amber" | "pink" | "cyan";

export const features: {
  id: string;
  icon: LucideIcon;
  tone: FeatureTone;
  title: string;
  description: string;
}[] = [
  {
    id: "content",
    icon: Images,
    tone: "blue",
    title: "Content management",
    description:
      "Upload images, videos, HTML packages and web URLs. Organise with tags, folders and powerful search.",
  },
  {
    id: "playlists",
    icon: ListMusic,
    tone: "violet",
    title: "Playlist builder",
    description:
      "Drag-and-drop builder with per-item duration, transitions, and live preview before you publish.",
  },
  {
    id: "screens",
    icon: Monitor,
    tone: "emerald",
    title: "Screen control",
    description:
      "Real-time status, remote reboot, refresh, and screenshot capture — direct from your dashboard.",
  },
  {
    id: "schedules",
    icon: CalendarDays,
    tone: "amber",
    title: "Smart scheduler",
    description:
      "Day-parting, timezone-aware schedules, recurring rules, and automatic conflict detection.",
  },
  {
    id: "analytics",
    icon: BarChart3,
    tone: "pink",
    title: "Proof of play",
    description:
      "Track every play, every screen, every minute. Export reports as CSV or PDF for your clients.",
  },
  {
    id: "branding",
    icon: Palette,
    tone: "cyan",
    title: "White-label",
    description:
      "Your logo, your colors, your custom domain, your branded emails. Your clients never see Rubenius.",
  },
];

export const showcaseFeatures: {
  id: string;
  overline: string;
  title: string;
  description: string;
  bullets: string[];
  mockup: "library" | "screens" | "schedules";
}[] = [
  {
    id: "content",
    overline: "Content management",
    title: "Upload, organise, and ship in minutes.",
    description:
      "Everything from a 4K hero reel to a quick menu update lives in one library. CDN-backed delivery means screens worldwide stay in sync.",
    bullets: [
      "Drag-and-drop upload with chunked resume",
      "Auto-generated thumbnails for images and videos",
      "Tags, folders, and full-text search",
      "CloudFront CDN delivery to every screen",
    ],
    mockup: "library",
  },
  {
    id: "screens",
    overline: "Screen management",
    title: "Every display, accounted for. In real time.",
    description:
      "BrightSign players plug in and pair instantly. From then on, you see what's playing, what's offline, and what needs a nudge — without leaving your desk.",
    bullets: [
      "Live online/offline status with heartbeats",
      "Remote reboot, refresh, and screenshot capture",
      "Native BrightSign 4K integration",
      "Group screens by location, floor, or campaign",
    ],
    mockup: "screens",
  },
  {
    id: "schedules",
    overline: "Smart scheduling",
    title: "Right content. Right screen. Right time.",
    description:
      "Day-parted menus for the lunch rush, premium reels for the weekend, brand loops after hours — schedule once, run forever.",
    bullets: [
      "Day-parting (breakfast, lunch, dinner, late-night)",
      "Timezone-aware per screen",
      "Recurring weekly and monthly rules",
      "Conflict detection before you publish",
    ],
    mockup: "schedules",
  },
];

export const stats: { value: string; label: string; raw: number; suffix?: string }[] = [
  { value: "500+", label: "Screens managed", raw: 500, suffix: "+" },
  { value: "15,000+", label: "Content plays / day", raw: 15000, suffix: "+" },
  { value: "99.9%", label: "Uptime SLA", raw: 99.9, suffix: "%" },
  { value: "24/7", label: "Customer support", raw: 24, suffix: "/7" },
];

export const howItWorks: {
  step: number;
  icon: LucideIcon;
  tone: FeatureTone;
  title: string;
  description: string;
}[] = [
  {
    step: 1,
    icon: CloudUpload,
    tone: "blue",
    title: "Upload",
    description: "Bring your images, videos, and web URLs into a single content library.",
  },
  {
    step: 2,
    icon: Brush,
    tone: "violet",
    title: "Build",
    description: "Drag content into playlists, set durations, add transitions.",
  },
  {
    step: 3,
    icon: Send,
    tone: "emerald",
    title: "Push",
    description: "Schedule playlists to any screen, any group, anywhere in the country.",
  },
  {
    step: 4,
    icon: BarChart3,
    tone: "amber",
    title: "Track",
    description: "Watch plays, uptime, and analytics roll in — in real time.",
  },
];

export const partnerLogos = [
  "RetailMax",
  "SignageHub",
  "AVPro India",
  "DigitalFirst",
  "BrandCast",
  "ScreenWorks",
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  avatarTone: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "rajesh",
    quote:
      "Rubenius replaced three tools for us. One dashboard for 120 screens across 12 locations — and our team picked it up in an afternoon.",
    name: "Rajesh Menon",
    role: "CTO, RetailMax",
    initials: "RM",
    avatarTone: "from-indigo-500 to-violet-600",
  },
  {
    id: "sneha",
    quote:
      "The white-labeling is a game-changer. Our clients think the dashboard is our own product. We just resell screens and charge for SaaS.",
    name: "Sneha Kapoor",
    role: "Founder, AVPro",
    initials: "SK",
    avatarTone: "from-pink-500 to-rose-500",
  },
  {
    id: "amit",
    quote:
      "Day-parting and scheduling saved us 20 hours a week. Best ₹5,000 we spend each month — by a long shot.",
    name: "Amit Tiwari",
    role: "Ops Lead, MallCorp",
    initials: "AT",
    avatarTone: "from-emerald-500 to-teal-500",
  },
];

export type PricingTier = {
  id: string;
  name: string;
  blurb: string;
  monthlyInr: number;
  annualInr: number;
  screens: string;
  popular?: boolean;
  enterprise?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: { label: string; included: boolean }[];
};

export const pricingTiers: PricingTier[] = [
  {
    id: "basic",
    name: "Basic",
    blurb: "For small teams getting started with signage.",
    monthlyInr: 1999,
    annualInr: 19999,
    screens: "Up to 10 screens",
    ctaLabel: "Start free trial",
    ctaHref: "/register",
    features: [
      { label: "Content library (20 GB)", included: true },
      { label: "Playlists & scheduling", included: true },
      { label: "Real-time screen status", included: true },
      { label: "Basic analytics", included: true },
      { label: "Email support", included: true },
      { label: "White-label branding", included: false },
      { label: "Custom domain", included: false },
      { label: "API access", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    blurb: "For growing AV businesses and multi-location operators.",
    monthlyInr: 4999,
    annualInr: 49999,
    screens: "Up to 50 screens",
    popular: true,
    ctaLabel: "Start free trial",
    ctaHref: "/register",
    features: [
      { label: "Content library (200 GB)", included: true },
      { label: "Playlists & scheduling", included: true },
      { label: "Real-time screen status", included: true },
      { label: "Advanced analytics + exports", included: true },
      { label: "Priority support", included: true },
      { label: "White-label branding", included: true },
      { label: "Day-parting & recurrence", included: true },
      { label: "Custom domain", included: false },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    blurb: "Unlimited scale, SLA, and a dedicated CSM.",
    monthlyInr: 14999,
    annualInr: 149999,
    screens: "Unlimited screens",
    enterprise: true,
    ctaLabel: "Contact sales",
    ctaHref: "/contact",
    features: [
      { label: "Everything in Pro", included: true },
      { label: "Unlimited storage", included: true },
      { label: "Custom domain + SSL", included: true },
      { label: "REST + Webhooks API", included: true },
      { label: "SSO + SCIM", included: true },
      { label: "Dedicated CSM", included: true },
      { label: "99.95% uptime SLA", included: true },
      { label: "On-call hardware support", included: true },
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What happens after the 14-day trial?",
    a: "Your workspace stays put. You'll be prompted to pick a plan to continue — no credit card is required until then. If you do nothing, the workspace is paused, not deleted, for 30 days.",
  },
  {
    q: "Can I change plans anytime?",
    a: "Yes. Upgrades take effect immediately and are pro-rated. Downgrades take effect at the next billing cycle.",
  },
  {
    q: "Is GST included in the pricing?",
    a: "All listed prices include 18% GST. Your invoice will show the GST breakdown for your records.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Razorpay handles billing: UPI, credit and debit cards (including international), net banking, and NEFT for annual contracts.",
  },
  {
    q: "Do you offer annual billing?",
    a: "Yes — save 16-20% when you pay annually. You can switch between monthly and annual at any time.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Cancel anytime from your Billing page. You'll keep access until the end of your current billing period, then your workspace goes into a 30-day grace period.",
  },
  {
    q: "What's included in white-label branding?",
    a: "Pro and Enterprise customers get a custom logo, color palette, login screen, and branded email templates. Enterprise adds a custom domain with SSL.",
  },
  {
    q: "Do you support BrightSign 4K players?",
    a: "Yes. We integrate with BrightSign players via the bsn.Control API, including the XT5, XD5, and HD5 4K models.",
  },
];

export type FullFeature = {
  id: string;
  icon: LucideIcon;
  tone: FeatureTone;
  title: string;
  blurb: string;
};

export const allFeatures: FullFeature[] = [
  {
    id: "content",
    icon: Images,
    tone: "blue",
    title: "Content management",
    blurb: "Upload, organise, tag, and search every asset from one library.",
  },
  {
    id: "playlists",
    icon: ListMusic,
    tone: "violet",
    title: "Playlist builder",
    blurb: "Drag-and-drop sequencing with per-item duration and transitions.",
  },
  {
    id: "screens",
    icon: Monitor,
    tone: "emerald",
    title: "Screen management",
    blurb: "Live status, remote reboot, refresh, screenshot — for every device.",
  },
  {
    id: "schedules",
    icon: CalendarDays,
    tone: "amber",
    title: "Smart scheduling",
    blurb: "Day-parting, recurring rules, timezone-aware, conflict detection.",
  },
  {
    id: "analytics",
    icon: BarChart3,
    tone: "pink",
    title: "Analytics & reporting",
    blurb: "Plays, uptime, content performance, exportable as CSV or PDF.",
  },
  {
    id: "tenancy",
    icon: Boxes,
    tone: "cyan",
    title: "Multi-tenant architecture",
    blurb: "Row-level isolation, per-tenant quotas, instant provisioning.",
  },
  {
    id: "branding",
    icon: Palette,
    tone: "violet",
    title: "White-label branding",
    blurb: "Logo, colors, custom domain with SSL, branded emails.",
  },
  {
    id: "billing",
    icon: CreditCard,
    tone: "emerald",
    title: "Subscription billing",
    blurb: "Razorpay, GST invoicing, 3 tiers, dunning, refunds.",
  },
  {
    id: "rbac",
    icon: Lock,
    tone: "blue",
    title: "Role-based access",
    blurb: "Super admin, tenant admin, editor, viewer — granular permissions.",
  },
  {
    id: "realtime",
    icon: Activity,
    tone: "pink",
    title: "Real-time monitoring",
    blurb: "WebSocket heartbeats, live status changes, instant alerts.",
  },
  {
    id: "layouts",
    icon: LayoutDashboard,
    tone: "amber",
    title: "Multi-zone layouts",
    blurb: "Split-screen, portrait, landscape, custom regions per playlist.",
  },
  {
    id: "pop",
    icon: FileSpreadsheet,
    tone: "cyan",
    title: "Proof-of-play reports",
    blurb: "Per-screen, per-asset, per-campaign — auditable down to the second.",
  },
];

export const featuresPageShowcase: {
  id: string;
  overline: string;
  title: string;
  description: string;
  bullets: string[];
  mockup: "library" | "screens" | "schedules" | "overview";
}[] = [
  {
    id: "multi-tenant",
    overline: "Multi-tenant by design",
    title: "Built for AV operators with many clients.",
    description:
      "Every tenant gets a fully isolated workspace — their own users, content, screens, branding, and billing. Provision a new client in 30 seconds.",
    bullets: [
      "Row-level data isolation in PostgreSQL",
      "Per-tenant storage and screen quotas",
      "One super-admin console to manage all tenants",
      "Custom subdomain per tenant out of the box",
    ],
    mockup: "overview",
  },
  {
    id: "white-label",
    overline: "Your brand. Your platform.",
    title: "Sell signage as a service — under your name.",
    description:
      "Pro and Enterprise plans let you replace every Rubenius logo, color, and domain with your own. Your clients see your brand, not ours.",
    bullets: [
      "Custom logo and favicon in the dashboard",
      "Hex color palette applied platform-wide",
      "Custom domain with automatic SSL (Enterprise)",
      "Branded transactional emails from your domain",
    ],
    mockup: "library",
  },
  {
    id: "realtime",
    overline: "Real-time, not nearly-real-time",
    title: "Know what's playing — to the second.",
    description:
      "Every player sends a WebSocket heartbeat every 30 seconds. Status changes propagate to your dashboard instantly. No polling, no delays.",
    bullets: [
      "WebSocket heartbeats from every player",
      "Instant playlist push (sub-second on LAN)",
      "Live screen status, with offline detection in 90s",
      "Real-time alerts via email or webhook",
    ],
    mockup: "screens",
  },
];

export const aboutStats = [
  { value: "3", label: "Months to build" },
  { value: "2", label: "Engineers" },
  { value: "100%", label: "AI-assisted" },
  { value: "Bhubaneswar", label: "Made in" },
];

export const techStack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "NestJS",
  "PostgreSQL",
  "Redis",
  "AWS Mumbai",
  "BrightSign",
  "Razorpay",
  "Tailwind 4",
];

export const teamMembers = [
  {
    initials: "ND",
    name: "Nikhil Anand",
    role: "Founding engineer · Aivorn",
    avatarTone: "from-indigo-500 to-violet-600",
  },
  {
    initials: "AT",
    name: "Aivorn Team",
    role: "AI-assisted product engineering",
    avatarTone: "from-pink-500 to-rose-500",
  },
];
