export type TenantStatus = "active" | "trial" | "suspended" | "past_due";
export type TenantPlan = "Basic" | "Pro" | "Enterprise";

export type Tenant = {
  id: string;
  name: string;
  domain: string;
  plan: TenantPlan;
  status: TenantStatus;
  screens: number;
  mrr: number;
  registeredAt: string;
  contactEmail: string;
  contactName: string;
  storageUsedGb: number;
  storageQuotaGb: number;
  contentItems: number;
  nextBillingAt: string;
};

export const tenants: Tenant[] = [
  {
    id: "phoenix-mall",
    name: "Phoenix Mall",
    domain: "signage.phoenixmall.in",
    plan: "Enterprise",
    status: "active",
    screens: 184,
    mrr: 120000,
    registeredAt: "2024-01-14",
    contactEmail: "ops@phoenixmall.in",
    contactName: "Rohit Mehra",
    storageUsedGb: 412,
    storageQuotaGb: 1000,
    contentItems: 1820,
    nextBillingAt: "2026-06-01",
  },
  {
    id: "genesis-hospitals",
    name: "Genesis Hospitals",
    domain: "screens.genesis.health",
    plan: "Enterprise",
    status: "active",
    screens: 96,
    mrr: 95000,
    registeredAt: "2023-11-02",
    contactEmail: "it@genesis.health",
    contactName: "Dr. Anjali Rao",
    storageUsedGb: 218,
    storageQuotaGb: 500,
    contentItems: 940,
    nextBillingAt: "2026-06-12",
  },
  {
    id: "cafe-bombay",
    name: "Café Bombay",
    domain: "rubenius.app/cafe-bombay",
    plan: "Pro",
    status: "trial",
    screens: 12,
    mrr: 0,
    registeredAt: "2026-05-09",
    contactEmail: "owner@cafebombay.in",
    contactName: "Karan Shah",
    storageUsedGb: 3,
    storageQuotaGb: 50,
    contentItems: 47,
    nextBillingAt: "2026-05-23",
  },
  {
    id: "suresh-motors",
    name: "Suresh Motors",
    domain: "signage.sureshmotors.com",
    plan: "Pro",
    status: "past_due",
    screens: 28,
    mrr: 18000,
    registeredAt: "2024-07-18",
    contactEmail: "admin@sureshmotors.com",
    contactName: "Vinay Suresh",
    storageUsedGb: 38,
    storageQuotaGb: 100,
    contentItems: 312,
    nextBillingAt: "2026-05-18",
  },
  {
    id: "wellness-studio",
    name: "Wellness Studio",
    domain: "rubenius.app/wellness-studio",
    plan: "Basic",
    status: "suspended",
    screens: 4,
    mrr: 3500,
    registeredAt: "2025-03-22",
    contactEmail: "hello@wellnessstudio.in",
    contactName: "Priya Iyer",
    storageUsedGb: 8,
    storageQuotaGb: 20,
    contentItems: 89,
    nextBillingAt: "2026-06-22",
  },
  {
    id: "blueoak-salon",
    name: "BlueOak Salon",
    domain: "rubenius.app/blueoak",
    plan: "Basic",
    status: "active",
    screens: 6,
    mrr: 4200,
    registeredAt: "2025-08-04",
    contactEmail: "manager@blueoak.co",
    contactName: "Neha Pillai",
    storageUsedGb: 6,
    storageQuotaGb: 20,
    contentItems: 124,
    nextBillingAt: "2026-06-04",
  },
  {
    id: "trinity-academy",
    name: "Trinity Academy",
    domain: "signage.trinity.edu.in",
    plan: "Pro",
    status: "active",
    screens: 34,
    mrr: 24000,
    registeredAt: "2024-10-11",
    contactEmail: "facilities@trinity.edu.in",
    contactName: "Dr. Faisal Khan",
    storageUsedGb: 52,
    storageQuotaGb: 100,
    contentItems: 401,
    nextBillingAt: "2026-06-11",
  },
  {
    id: "metro-grocers",
    name: "Metro Grocers",
    domain: "rubenius.app/metro-grocers",
    plan: "Pro",
    status: "active",
    screens: 41,
    mrr: 28500,
    registeredAt: "2025-01-30",
    contactEmail: "tech@metrogrocers.in",
    contactName: "Sandeep Joshi",
    storageUsedGb: 73,
    storageQuotaGb: 100,
    contentItems: 528,
    nextBillingAt: "2026-05-30",
  },
];

export function getTenant(id: string) {
  return tenants.find((t) => t.id === id);
}

export const tenantStatusTone: Record<TenantStatus, "success" | "info" | "warning" | "danger"> = {
  active: "success",
  trial: "info",
  past_due: "warning",
  suspended: "danger",
};

export const tenantStatusLabel: Record<TenantStatus, string> = {
  active: "Active",
  trial: "Trial",
  past_due: "Past due",
  suspended: "Suspended",
};
