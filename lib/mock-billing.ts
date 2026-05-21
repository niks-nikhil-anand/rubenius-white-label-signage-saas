export type InvoiceStatus = "paid" | "due" | "overdue" | "refunded";

export type Invoice = {
  id: string;
  number: string;
  issuedAt: string;
  amount: number;
  status: InvoiceStatus;
  period: string;
};

export const subscription = {
  plan: "Enterprise" as const,
  billingCycle: "Monthly" as const,
  seats: 18,
  seatsUsed: 12,
  screens: 200,
  screensUsed: 184,
  storageGb: 1000,
  storageUsedGb: 412,
  nextInvoiceAt: "2026-06-01",
  nextInvoiceAmount: 120000,
  paymentMethod: "HDFC •••• 4421",
};

export const invoices: Invoice[] = [
  {
    id: "inv-2605",
    number: "INV-2026-05",
    issuedAt: "2026-05-01",
    amount: 120000,
    status: "paid",
    period: "May 2026",
  },
  {
    id: "inv-2604",
    number: "INV-2026-04",
    issuedAt: "2026-04-01",
    amount: 120000,
    status: "paid",
    period: "Apr 2026",
  },
  {
    id: "inv-2603",
    number: "INV-2026-03",
    issuedAt: "2026-03-01",
    amount: 115000,
    status: "paid",
    period: "Mar 2026",
  },
  {
    id: "inv-2602-add",
    number: "INV-2026-02-A",
    issuedAt: "2026-02-18",
    amount: 8500,
    status: "paid",
    period: "Add-on · 16 screens",
  },
  {
    id: "inv-2602",
    number: "INV-2026-02",
    issuedAt: "2026-02-01",
    amount: 100000,
    status: "paid",
    period: "Feb 2026",
  },
  {
    id: "inv-2601",
    number: "INV-2026-01",
    issuedAt: "2026-01-01",
    amount: 100000,
    status: "refunded",
    period: "Jan 2026",
  },
];

export const invoiceStatusLabel: Record<InvoiceStatus, string> = {
  paid: "Paid",
  due: "Due",
  overdue: "Overdue",
  refunded: "Refunded",
};

export const invoiceStatusTone: Record<InvoiceStatus, "success" | "info" | "danger" | "neutral"> = {
  paid: "success",
  due: "info",
  overdue: "danger",
  refunded: "neutral",
};
