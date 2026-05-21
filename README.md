# rubenius-white-label-signage-saas

White-label multi-tenant digital signage CMS built with Next.js, NestJS, and BrightSign integration.

---

## Overview

Rubenius is a cloud-based, multi-tenant Content Management System (CMS) built for the digital signage industry. It lets businesses remotely manage content displayed on screens — TVs and monitors in retail stores, corporate offices, hotels, malls, and experience centers — all from a single web dashboard.

The platform is a **white-label SaaS product**. Rubenius uses it for their own AV installations and also resells it to other audio-visual integrators and businesses across India under their own branding.

### Key Capabilities

- Upload and organize images and videos into a content library
- Build playlists with drag-and-drop, set durations and transitions
- Push content to BrightSign media players connected to display screens
- Schedule content by date, time, and recurring patterns (day-parting)
- Monitor screen status in real-time (online/offline, remote reboot, screenshots)
- Manage multiple client accounts with separate branding, users, and billing
- Accept subscription payments via Razorpay with GST-compliant invoicing
- Provide proof-of-play analytics showing what content played, when, and where

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React 18, TypeScript, TailwindCSS |
| Backend | NestJS, Node.js, TypeScript, Prisma ORM |
| Database | PostgreSQL on AWS RDS |
| Cache & Queue | Redis on AWS ElastiCache |
| Storage & CDN | AWS S3 with CloudFront |
| Real-time | Socket.io WebSockets |
| Authentication | JWT with refresh token rotation |
| Payments | Razorpay Subscriptions API |
| Email | AWS SES |
| Hardware | BrightSign bsn.Control REST API (OAuth2) |
| Hosting | AWS Mumbai (ap-south-1) |
| Monitoring | AWS CloudWatch + Sentry |

---

## Project Structure

```
rubenius-white-label-signage-saas/
│
├── apps/
│   ├── web/                          # Next.js 14 frontend
│   │   ├── public/                   # Static assets, favicons
│   │   ├── src/
│   │   │   ├── app/                  # Next.js App Router pages
│   │   │   │   ├── (marketing)/      # Marketing site (SSR)
│   │   │   │   │   ├── page.tsx      # Home
│   │   │   │   │   ├── features/     # Features page
│   │   │   │   │   ├── pricing/      # Pricing page
│   │   │   │   │   ├── about/        # About page
│   │   │   │   │   └── contact/      # Contact page
│   │   │   │   ├── (auth)/           # Auth pages
│   │   │   │   │   ├── login/
│   │   │   │   │   ├── register/
│   │   │   │   │   ├── forgot-password/
│   │   │   │   │   └── verify-email/
│   │   │   │   ├── (dashboard)/      # Tenant dashboard (SPA)
│   │   │   │   │   ├── content/      # Content library
│   │   │   │   │   ├── playlists/    # Playlist builder
│   │   │   │   │   ├── screens/      # Screen management
│   │   │   │   │   ├── schedules/    # Content scheduling
│   │   │   │   │   ├── analytics/    # Proof-of-play reports
│   │   │   │   │   ├── settings/     # Tenant settings & branding
│   │   │   │   │   ├── billing/      # Subscription & invoices
│   │   │   │   │   └── users/        # User management
│   │   │   │   └── (admin)/          # Super admin panel
│   │   │   │       ├── tenants/      # Tenant management
│   │   │   │       ├── revenue/      # Revenue dashboard
│   │   │   │       ├── subscriptions/# Subscription overview
│   │   │   │       └── refunds/      # Refund processing
│   │   │   ├── components/
│   │   │   │   ├── ui/               # Reusable UI primitives
│   │   │   │   ├── content/          # Content library components
│   │   │   │   ├── playlist/         # Drag-and-drop playlist builder
│   │   │   │   ├── screens/          # Screen cards, status indicators
│   │   │   │   ├── scheduling/       # Calendar, day-part picker
│   │   │   │   └── layout/           # Sidebar, header, navigation
│   │   │   ├── hooks/                # Custom React hooks
│   │   │   ├── lib/                  # API client, utilities
│   │   │   ├── stores/               # State management (Zustand/Context)
│   │   │   └── styles/               # Global styles, Tailwind config
│   │   ├── next.config.js
│   │   ├── tailwind.config.ts
│   │   └── tsconfig.json
│   │
│   └── api/                          # NestJS backend
│       ├── src/
│       │   ├── main.ts               # Entry point
│       │   ├── app.module.ts         # Root module
│       │   ├── auth/                 # Auth module
│       │   │   ├── auth.module.ts
│       │   │   ├── auth.controller.ts
│       │   │   ├── auth.service.ts
│       │   │   ├── jwt.strategy.ts
│       │   │   ├── jwt-auth.guard.ts
│       │   │   ├── rbac.guard.ts     # Role-based access control
│       │   │   └── dto/
│       │   ├── content/              # Content management module
│       │   │   ├── content.module.ts
│       │   │   ├── content.controller.ts
│       │   │   ├── content.service.ts
│       │   │   ├── upload.service.ts  # S3 upload handling
│       │   │   └── dto/
│       │   ├── screens/              # Screen management module
│       │   │   ├── screens.module.ts
│       │   │   ├── screens.controller.ts
│       │   │   ├── screens.service.ts
│       │   │   ├── brightsign.service.ts  # bsn.Control API
│       │   │   └── dto/
│       │   ├── playlists/            # Playlist module
│       │   │   ├── playlists.module.ts
│       │   │   ├── playlists.controller.ts
│       │   │   ├── playlists.service.ts
│       │   │   └── dto/
│       │   ├── scheduling/           # Scheduling engine module
│       │   │   ├── scheduling.module.ts
│       │   │   ├── scheduling.controller.ts
│       │   │   ├── scheduling.service.ts
│       │   │   ├── timezone.resolver.ts
│       │   │   ├── conflict.detector.ts
│       │   │   └── dto/
│       │   ├── billing/              # Billing module
│       │   │   ├── billing.module.ts
│       │   │   ├── billing.controller.ts
│       │   │   ├── billing.service.ts
│       │   │   ├── razorpay.service.ts    # Razorpay integration
│       │   │   ├── invoice.service.ts     # GST invoice generation
│       │   │   ├── webhook.controller.ts  # Razorpay webhooks
│       │   │   └── dto/
│       │   ├── tenants/              # Multi-tenancy module
│       │   │   ├── tenants.module.ts
│       │   │   ├── tenants.controller.ts
│       │   │   ├── tenants.service.ts
│       │   │   ├── tenant.middleware.ts   # tenant_id injection
│       │   │   └── dto/
│       │   ├── whitelabel/           # White-label branding module
│       │   │   ├── whitelabel.module.ts
│       │   │   ├── whitelabel.controller.ts
│       │   │   ├── whitelabel.service.ts
│       │   │   └── dto/
│       │   ├── analytics/            # Analytics module
│       │   │   ├── analytics.module.ts
│       │   │   ├── analytics.controller.ts
│       │   │   ├── analytics.service.ts
│       │   │   └── dto/
│       │   ├── websocket/            # Real-time module
│       │   │   ├── websocket.module.ts
│       │   │   └── websocket.gateway.ts   # Socket.io gateway
│       │   ├── admin/                # Super admin module
│       │   │   ├── admin.module.ts
│       │   │   ├── admin.controller.ts
│       │   │   └── admin.service.ts
│       │   ├── common/               # Shared utilities
│       │   │   ├── decorators/
│       │   │   ├── filters/
│       │   │   ├── interceptors/
│       │   │   ├── pipes/
│       │   │   └── utils/
│       │   └── config/               # App configuration
│       │       ├── database.config.ts
│       │       ├── redis.config.ts
│       │       ├── aws.config.ts
│       │       └── razorpay.config.ts
│       ├── prisma/
│       │   ├── schema.prisma         # Database schema
│       │   ├── migrations/           # Database migrations
│       │   └── seed.ts               # Seed data
│       ├── test/                     # E2E tests
│       ├── nest-cli.json
│       └── tsconfig.json
│
├── packages/
│   └── shared/                       # Shared types & utilities
│       ├── src/
│       │   ├── types/                # Shared TypeScript types
│       │   ├── constants/            # Shared constants
│       │   └── validators/           # Shared validation schemas
│       └── package.json
│
├── infra/                            # Infrastructure as code
│   ├── terraform/                    # AWS infrastructure
│   │   ├── main.tf
│   │   ├── rds.tf                    # PostgreSQL RDS
│   │   ├── elasticache.tf            # Redis
│   │   ├── s3.tf                     # S3 buckets
│   │   ├── cloudfront.tf             # CDN distribution
│   │   ├── ses.tf                    # Email service
│   │   ├── acm.tf                    # SSL certificates
│   │   └── variables.tf
│   └── docker/
│       ├── Dockerfile.web            # Frontend container
│       ├── Dockerfile.api            # Backend container
│       └── docker-compose.yml        # Local dev environment
│
├── docs/                             # Documentation
│   ├── architecture.md               # System architecture
│   ├── api.md                        # API documentation
│   ├── deployment.md                 # Deployment guide
│   └── user-guide.md                 # End user guide
│
├── .github/
│   └── workflows/
│       ├── ci.yml                    # CI pipeline
│       └── deploy.yml                # CD pipeline
│
├── .env.example                      # Environment variables template
├── .gitignore
├── package.json                      # Root package.json (monorepo)
├── turbo.json                        # Turborepo config
├── tsconfig.base.json                # Base TypeScript config
└── README.md
```

---

## Architecture

### High-Level System Architecture

The platform is organized into four layers:

```
┌─────────────────────────────────────────────────────────────────┐
│  CLIENT LAYER                                                    │
│  Marketing Site (SSR)  │  Tenant Dashboard  │  Super Admin  │  BrightSign  │
└─────────────────────────────────┬───────────────────────────────┘
                                  │ HTTPS / WebSocket
┌─────────────────────────────────▼───────────────────────────────┐
│  APPLICATION LAYER — NestJS API                                  │
│  Auth Module  │  Content API  │  Screen API  │  Billing API  │  WebSocket  │
└─────────────────────────────────┬───────────────────────────────┘
                                  │
┌─────────────────────────────────▼───────────────────────────────┐
│  SERVICES LAYER                                                  │
│  Multi-Tenancy  │  White-Label Engine  │  Scheduling  │  Analytics  │
└─────────────────────────────────┬───────────────────────────────┘
                                  │
┌─────────────────────────────────▼───────────────────────────────┐
│  INFRASTRUCTURE — AWS Mumbai (ap-south-1)                        │
│  PostgreSQL (RDS)  │  Redis  │  S3 + CloudFront  │  SES  │  ACM  │
│  Razorpay  │  BrightSign bsn.Control  │  CloudWatch  │  Sentry   │
└─────────────────────────────────────────────────────────────────┘
```

### Content Delivery Flow

```
User Uploads → NestJS Validate → S3 Storage + PostgreSQL Metadata
    → CloudFront CDN → Playlist Builder → Scheduler (day-parting, timezone)
    → Redis Job Queue → BrightSign API Push → Display Screens
    → Proof-of-Play Analytics
```

### Authentication Flow

1. User submits credentials → NestJS Auth validates
2. On success → JWT access token (15 min) + refresh token (7 days in Redis)
3. Every API request → JWT Auth Guard → RBAC Middleware → Controller
4. On token expiry → silent refresh with one-time-use rotation

### Multi-Tenant Data Isolation

- Single PostgreSQL database with `tenant_id` column on every table
- Prisma ORM middleware auto-scopes all queries by `tenant_id`
- Tenant A can never see Tenant B's data

---

## User Roles

| Role | Scope | Permissions |
|---|---|---|
| Super Admin | All tenants | Onboard tenants, view revenue, process refunds, manage platform |
| Tenant Admin | Own tenant | Manage users, content, screens, playlists, schedules, billing, analytics |
| Editor | Own tenant | Upload content, build playlists, push to screens |

---

## Database Schema (Key Tables)

```
users           — id, email, password_hash, role, tenant_id, created_at
tenants         — id, name, domain, logo_url, primary_color, plan, status
content         — id, filename, s3_key, type, size, tags, tenant_id
playlists       — id, name, items (JSON), tenant_id
screens         — id, serial_number, name, location, status, tenant_id
schedules       — id, playlist_id, screen_id, start, end, recurrence, day_part, timezone, tenant_id
subscriptions   — id, razorpay_sub_id, plan, status, trial_end, tenant_id
invoices        — id, amount, gst_breakup, pdf_url, tenant_id
play_logs       — id, screen_id, content_id, started_at, duration, tenant_id
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- PostgreSQL >= 15
- Redis >= 7
- AWS account (S3, SES, CloudFront, ACM)
- Razorpay account
- BrightSign bsn.Control API credentials

### Environment Setup

```bash
# Clone the repository
git clone https://github.com/your-org/rubenius-white-label-signage-saas.git
cd rubenius-white-label-signage-saas

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your credentials

# Run database migrations
npx prisma migrate dev --schema=apps/api/prisma/schema.prisma

# Seed the database
npx prisma db seed --schema=apps/api/prisma/schema.prisma
```

### Running Locally

```bash
# Start all services (frontend + backend)
npm run dev

# Or start individually
npm run dev --filter=web     # Frontend on http://localhost:3000
npm run dev --filter=api     # Backend on http://localhost:4000
```

### Running with Docker

```bash
cd infra/docker
docker-compose up -d
```

---

## Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/rubenius

# Redis
REDIS_URL=redis://localhost:6379

# AWS
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_S3_BUCKET=rubenius-content
AWS_CLOUDFRONT_DOMAIN=d1234567890.cloudfront.net
AWS_SES_FROM_EMAIL=noreply@rubenius.com

# Authentication
JWT_SECRET=your-jwt-secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# Razorpay
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

# BrightSign
BRIGHTSIGN_CLIENT_ID=
BRIGHTSIGN_CLIENT_SECRET=
BRIGHTSIGN_API_URL=https://api.bsn.cloud

# Sentry
SENTRY_DSN=

# App
APP_URL=http://localhost:3000
API_URL=http://localhost:4000
```

---

## API Endpoints

### Auth
```
POST   /api/auth/register          — Register new user
POST   /api/auth/login             — Login, returns JWT pair
POST   /api/auth/refresh           — Refresh token rotation
POST   /api/auth/forgot-password   — Send password reset email
POST   /api/auth/reset-password    — Reset password with token
POST   /api/auth/verify-email      — Verify email address
```

### Content
```
GET    /api/content                — List content library
POST   /api/content/upload         — Upload image/video to S3
GET    /api/content/:id            — Get content details
PUT    /api/content/:id            — Update content metadata
DELETE /api/content/:id            — Delete content
```

### Playlists
```
GET    /api/playlists              — List playlists
POST   /api/playlists              — Create playlist
GET    /api/playlists/:id          — Get playlist details
PUT    /api/playlists/:id          — Update playlist
DELETE /api/playlists/:id          — Delete playlist
POST   /api/playlists/:id/push     — Push playlist to screen
```

### Screens
```
GET    /api/screens                — List screens
POST   /api/screens/register       — Register BrightSign device
GET    /api/screens/:id            — Get screen details
PUT    /api/screens/:id            — Update screen metadata
POST   /api/screens/:id/reboot     — Remote reboot
POST   /api/screens/:id/refresh    — Force content refresh
POST   /api/screens/:id/screenshot — Capture screenshot
```

### Schedules
```
GET    /api/schedules              — List schedules
POST   /api/schedules              — Create schedule
PUT    /api/schedules/:id          — Update schedule
DELETE /api/schedules/:id          — Delete schedule
```

### Billing
```
GET    /api/billing/subscription   — Get current subscription
POST   /api/billing/subscribe      — Create Razorpay subscription
PUT    /api/billing/upgrade        — Upgrade/downgrade plan
GET    /api/billing/invoices       — List invoices
POST   /api/billing/webhook        — Razorpay webhook handler
```

### Tenants (Super Admin)
```
GET    /api/admin/tenants          — List all tenants
POST   /api/admin/tenants          — Create new tenant
PUT    /api/admin/tenants/:id      — Update tenant
DELETE /api/admin/tenants/:id      — Delete tenant
GET    /api/admin/revenue          — Revenue dashboard data
POST   /api/admin/refunds          — Process refund
```

### Analytics
```
GET    /api/analytics/proof-of-play    — Proof-of-play reports
GET    /api/analytics/screen-uptime    — Screen uptime data
GET    /api/analytics/content-metrics  — Content performance
GET    /api/analytics/export           — Export reports (CSV/PDF)
```

---

## Subscription Plans

| Feature | Basic | Pro | Enterprise |
|---|---|---|---|
| Content Library | ✓ | ✓ | ✓ |
| Playlist Builder | ✓ | ✓ | ✓ |
| Screen Limit | Limited | More | Unlimited |
| Day-Part Scheduling | — | ✓ | ✓ |
| White-Label Branding | — | ✓ | ✓ |
| Custom Domain | — | — | ✓ |
| API Access | — | — | ✓ |
| Support | Standard | Priority | Dedicated |
| Free Trial | 14 days | 14 days | 14 days |

All plans billed in INR with GST-compliant invoicing (CGST/SGST/IGST).

---

## BrightSign Integration

The platform communicates with BrightSign media players through the **bsn.Control REST API** using OAuth2.

**Device Registration**: Tenant enters serial number → OAuth2 token exchange → API registers device → Link serial to `tenant_id` in PostgreSQL.

**Content Push Pipeline**: Playlist finalized → Schedule engine confirms timing → Redis job queue → Worker calls bsn.Control API with signed CloudFront CDN URLs → Player downloads and plays.

**Monitoring**: Players send periodic heartbeats → Socket.io broadcasts status to dashboard in real-time → Admins see live green/red indicators.

**Remote Commands**: Reboot, refresh content, capture screenshot — all via bsn.Control API with acknowledgment callbacks.

---

## Scheduling Engine

- **Calendar UI**: Date range picker for start/end dates
- **Recurrence Rules**: Daily, weekly (Mon/Wed/Fri), monthly patterns
- **Day-Parting**: Morning (6 AM–12 PM), afternoon (12–6 PM), evening (6 PM–12 AM)
- **Timezone Resolver**: Converts schedule to local time per screen
- **Conflict Detector**: No conflict (auto-confirm), conflict found (user resolves), priority override
- **Multi-Zone Layouts**: Main content + ticker/sidebar, portrait and landscape support
- **Dispatch**: Redis job scheduler fires at exact time, pushes to single screen or screen group

---

## Deployment

### AWS Infrastructure

The platform runs on AWS Mumbai (ap-south-1):

- **EC2** — Application servers (NestJS + Next.js)
- **RDS** — PostgreSQL database (Multi-AZ for production)
- **ElastiCache** — Redis for caching and job queues
- **S3** — Content storage (organized by tenant)
- **CloudFront** — CDN for fast media delivery to BrightSign players
- **SES** — Transactional emails
- **ACM** — Automated SSL certificates for custom tenant domains
- **CloudWatch** — Infrastructure monitoring and alerting

### CI/CD

GitHub Actions handles continuous integration and deployment:

```bash
# Run tests
npm run test

# Build all packages
npm run build

# Deploy to staging
npm run deploy:staging

# Deploy to production
npm run deploy:production
```

---

## Competitive Positioning

| Feature | Rubenius | BrightSign CC | Yodeck | Pickcel |
|---|---|---|---|---|
| Multi-Tenant White-Label | ✓ (built-in) | Premium add-on | — | Limited |
| INR Pricing | ✓ | USD only | USD only | ✓ |
| GST Invoicing | ✓ | — | — | ✓ |
| Razorpay (UPI, Indian cards) | ✓ | — | — | — |
| Day-Part Scheduling | ✓ | ✓ | ✓ | ✓ |
| Proof-of-Play | ✓ | ✓ | ✓ | ✓ |
| Custom Domain per Tenant | ✓ | — | — | — |
| Local Support (IST) | ✓ | — | — | ✓ |

---

## Future Roadmap

- Templates library (50+ ready-made designs)
- Apps and widgets framework (weather, news, RSS feeds)
- Auto-transcoding pipeline for video formats
- Touch and interactive content support
- 4K and video wall support
- SSO/SAML integration for enterprise clients
- Advanced analytics with heatmaps
- Reseller portal for channel partners
- Public API for third-party integrations
- Mobile native apps (iOS and Android)

---

## Team

Built by **Aivorn Technology & Consulting** for **Ashok Das, Rubenius**.

- 2 Full-Stack Developers
- 3-month build timeline
- AI-assisted development (Claude Code, Cursor)

---

## License

Proprietary. All rights reserved.

---

## Contact

**Aivorn Technology & Consulting**
hello@aivorntech.com