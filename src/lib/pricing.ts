/**
 * Single source of truth for plans and prices, used by the homepage and /pricing.
 * Every feature listed here must exist in the product today. Check before adding one.
 */

export const ANNUAL_DISCOUNT = 0.2;
export const FREE_RESIDENT_LIMIT = 8;
export const SALES_EMAIL = "sales@curacareplatform.co.uk";

export type PlanId = "free" | "essentials" | "professional" | "enterprise";

export interface Plan {
  id: PlanId;
  name: string;
  desc: string;
  /** Monthly price per resident in pounds, excluding VAT. null = quoted. 0 = free. */
  perResident: number | null;
  priceNote: string;
  cta: string;
  href: string;
  highlight?: boolean;
  includesFrom?: string;
  features: string[];
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    desc: "For very small homes and pilots. No time limit.",
    perResident: 0,
    priceNote: `up to ${FREE_RESIDENT_LIMIT} residents`,
    cta: "Start for free",
    href: "/#demo",
    features: [
      "Care plans and risk assessments",
      "eMAR with allergy and dose checks",
      "Incidents and handover",
      "1 admin user",
      "Email support",
    ],
  },
  {
    id: "essentials",
    name: "Essentials",
    desc: "For homes getting started with digital care records.",
    perResident: 4,
    priceNote: "per resident a month",
    cta: "Start 30-day trial",
    href: "/#demo",
    includesFrom: "Everything in Free, plus",
    features: [
      "Unlimited residents and staff",
      "Shift rota builder",
      "Document storage",
      "Tasks and handover notes",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    desc: "For homes that want compliance and reporting in one place.",
    perResident: 7,
    priceNote: "per resident a month",
    cta: "Start 30-day trial",
    href: "/#demo",
    highlight: true,
    includesFrom: "Everything in Essentials, plus",
    features: [
      "CQC readiness dashboard",
      "Staff, HR and recruitment",
      "Safeguarding and incident reports",
      "AI care plan drafts and summaries",
      "Phone and chat support",
    ],
  },
  {
    id: "enterprise",
    name: "Group",
    desc: "For operators running more than one home.",
    perResident: null,
    priceNote: "priced for your group",
    cta: "Talk to us",
    href: `mailto:${SALES_EMAIL}?subject=Cura for our group`,
    includesFrom: "Everything in Professional, plus",
    features: [
      "Group oversight across homes",
      "API access for your systems",
      "Named contact for onboarding",
      "Annual or bespoke contract",
    ],
  },
];

export type Cell = boolean | string;

export interface ComparisonGroup {
  title: string;
  rows: { label: string; values: Record<PlanId, Cell> }[];
}

const all = (v: Cell): Record<PlanId, Cell> => ({ free: v, essentials: v, professional: v, enterprise: v });
const from = (start: PlanId): Record<PlanId, Cell> => {
  const order: PlanId[] = ["free", "essentials", "professional", "enterprise"];
  const i = order.indexOf(start);
  return Object.fromEntries(order.map((p, j) => [p, j >= i])) as Record<PlanId, Cell>;
};

export const comparison: ComparisonGroup[] = [
  {
    title: "Care",
    rows: [
      { label: "Residents", values: { free: `Up to ${FREE_RESIDENT_LIMIT}`, essentials: "Unlimited", professional: "Unlimited", enterprise: "Across homes" } },
      { label: "Care plans and risk assessments", values: all(true) },
      { label: "Care notes, incidents and handover", values: all(true) },
      { label: "Body maps, falls and vital signs", values: from("essentials") },
    ],
  },
  {
    title: "Medication",
    rows: [
      { label: "eMAR and PRN records", values: all(true) },
      { label: "Allergy, duplicate-dose and PRN limit checks", values: all(true) },
      { label: "Missed-dose alerts", values: all(true) },
    ],
  },
  {
    title: "Staff and compliance",
    rows: [
      { label: "Shift rota", values: from("essentials") },
      { label: "Document storage", values: from("essentials") },
      { label: "CQC readiness dashboard", values: from("professional") },
      { label: "Staff, HR, training and recruitment", values: from("professional") },
      { label: "Safeguarding reports", values: from("professional") },
      { label: "Full change history on records", values: all(true) },
    ],
  },
  {
    title: "AI and integrations",
    rows: [
      { label: "AI care plan drafts and summaries", values: from("professional") },
      { label: "Group oversight dashboard", values: from("enterprise") },
      { label: "API access", values: from("enterprise") },
    ],
  },
  {
    title: "Contract and support",
    rows: [
      { label: "Contract", values: { free: "None", essentials: "Monthly rolling", professional: "Monthly rolling", enterprise: "Annual or bespoke" } },
      { label: "Support", values: { free: "Email", essentials: "Email", professional: "Phone and chat", enterprise: "Named contact" } },
    ],
  },
];

/** Monthly cost in pounds for a number of residents, or null when the plan is quoted or doesn't fit. */
export function monthlyCost(plan: Plan, residents: number, annual: boolean): number | null {
  if (plan.perResident === null) return null;
  if (plan.perResident === 0) return residents <= FREE_RESIDENT_LIMIT ? 0 : null;
  const rate = annual ? plan.perResident * (1 - ANNUAL_DISCOUNT) : plan.perResident;
  return Math.round(rate * residents * 100) / 100;
}

export function formatPounds(n: number): string {
  return n.toLocaleString("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: n % 1 ? 2 : 0 });
}
