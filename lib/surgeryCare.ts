/**
 * Premium Surgery Care packages, read from the live catalogue
 * (https://api.samaycare.com/api/v1/services/public — rows with a non-null
 * `package`). Prices, hours, gifts and notice periods are NEVER hard-coded on
 * the marketing pages: they come from here, so the site cannot show a number
 * the booking portal does not serve.
 *
 * Money stays a string end to end (same rule as lib/refundPolicy.ts) — it is
 * only ever reformatted, never parsed into a JS number.
 */
import type { CancellationTier } from "@/lib/refundPolicy";

const PUBLIC_SERVICES_URL = "https://api.samaycare.com/api/v1/services/public";

/** How long the prices on the marketing pages may lag behind the portal. */
export const SURGERY_CARE_REVALIDATE_SECONDS = 3600;

export type SurgeryGift = { code: string; label: string };

export type SurgeryPackage = {
  key: string;
  name: string;
  summary: string;
  description: string;
  /** Pre-GST price exactly as the API serves it, e.g. "4999.00". */
  basePrice: string;
  currency: string;
  days: number;
  hoursPerDay: number;
  totalHours: number;
  gifts: SurgeryGift[];
  minLeadMinutes: number;
  cancellationTiers: CancellationTier[];
};

export type SurgeryCatalogue = {
  packages: SurgeryPackage[];
  gstBasisPoints: number;
};

type RawService = {
  key?: unknown;
  name?: unknown;
  summary?: unknown;
  description?: unknown;
  basePrice?: unknown;
  currency?: unknown;
  minLeadMinutes?: unknown;
  cancellationTiers?: unknown;
  package?: {
    days?: unknown;
    hoursPerDay?: unknown;
    totalHours?: unknown;
    gifts?: unknown;
  } | null;
};

function toPackage(raw: RawService): SurgeryPackage | null {
  const p = raw.package;
  if (!p) return null;
  if (
    typeof raw.key !== "string" ||
    typeof raw.name !== "string" ||
    typeof raw.basePrice !== "string" ||
    typeof raw.currency !== "string" ||
    typeof p.days !== "number" ||
    typeof p.hoursPerDay !== "number" ||
    typeof p.totalHours !== "number"
  ) {
    return null;
  }

  const gifts = Array.isArray(p.gifts)
    ? (p.gifts as SurgeryGift[]).filter(
        (g) => typeof g?.code === "string" && typeof g?.label === "string"
      )
    : [];

  return {
    key: raw.key,
    name: raw.name,
    summary: typeof raw.summary === "string" ? raw.summary : "",
    description: typeof raw.description === "string" ? raw.description : "",
    basePrice: raw.basePrice,
    currency: raw.currency,
    days: p.days,
    hoursPerDay: p.hoursPerDay,
    totalHours: p.totalHours,
    gifts,
    minLeadMinutes: typeof raw.minLeadMinutes === "number" ? raw.minLeadMinutes : 0,
    cancellationTiers: Array.isArray(raw.cancellationTiers)
      ? (raw.cancellationTiers as CancellationTier[])
      : [],
  };
}

/**
 * Returns null when the catalogue can't be read, so pages can degrade to
 * "prices are shown at booking" instead of showing anything stale or invented.
 */
export async function fetchSurgeryCatalogue(): Promise<SurgeryCatalogue | null> {
  try {
    const res = await fetch(PUBLIC_SERVICES_URL, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: SURGERY_CARE_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;

    const json = (await res.json()) as {
      data?: { services?: unknown; rates?: { gstBasisPoints?: unknown } };
    };
    const services = json?.data?.services;
    const gst = json?.data?.rates?.gstBasisPoints;
    if (!Array.isArray(services) || typeof gst !== "number") return null;

    const packages = (services as RawService[])
      .map(toPackage)
      .filter((p): p is SurgeryPackage => p !== null)
      .sort((a, b) => a.days - b.days || a.hoursPerDay - b.hoursPerDay);

    if (packages.length === 0) return null;
    return { packages, gstBasisPoints: gst };
  } catch {
    return null;
  }
}

/** "4999.00" -> "₹4,999" (Indian digit grouping, string-only, no float maths). */
export function formatPrice(basePrice: string, currency = "INR"): string {
  const [whole, fraction = ""] = basePrice.split(".");
  const digits = whole.replace(/\D/g, "");
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}` : lastThree;
  const decimals = /^0*$/.test(fraction) ? "" : `.${fraction}`;
  const symbol = currency === "INR" ? "₹" : `${currency} `;
  return `${symbol}${grouped}${decimals}`;
}

/** Lowest pre-GST price among the packages, compared as exact decimal strings. */
export function cheapestPackage(packages: SurgeryPackage[]): SurgeryPackage {
  const pad = (s: string) => {
    const [w, f = ""] = s.split(".");
    return `${w.padStart(12, "0")}.${f.padEnd(4, "0")}`;
  };
  return packages.reduce((best, p) => (pad(p.basePrice) < pad(best.basePrice) ? p : best));
}

export function noticeHours(minLeadMinutes: number): number {
  return minLeadMinutes / 60;
}

/** Portal URLs. CTAs on the marketing site never carry any user data. */
export const SURGERY_PORTAL_URL = "https://care.samaycare.com/surgery-care";
export const surgeryPackageUrl = (key: string) => `https://care.samaycare.com/services/${key}`;
