/**
 * Fetches the live cancellation/refund ladder from the care.samaycare
 * platform's public services endpoint, per Recallium task #2905 — the
 * refund policy page must render from this data, never from hardcoded
 * prose, since an admin can edit the tiers and a hardcoded page would
 * silently go stale.
 *
 * `basePrice` and anything derived from it must stay a string on this
 * page — never parsed into a JS number for arithmetic (money precision).
 * The only permitted display-time math is GST, computed from
 * `rates.gstBasisPoints`, never a hardcoded rate.
 */
const PUBLIC_SERVICES_URL = "https://api.samaycare.com/api/v1/services/public";

export type CancellationTier = {
  minMinutesBefore: number;
  percent: number;
};

export type PublicService = {
  key: string;
  name: string;
  summary?: string;
  description?: string;
  basePrice: string;
  currency: string;
  durationMinutes: number;
  cancellationTiers: CancellationTier[];
};

export type PublicServicesResult = {
  services: PublicService[];
  gstBasisPoints: number;
};

/**
 * The endpoint responds `{ success, data: { services: [...], rates: { gstBasisPoints } } }`.
 * The older bare-array / `data: [...]` shapes are still accepted defensively.
 */
export async function fetchPublicServices(): Promise<PublicServicesResult | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(PUBLIC_SERVICES_URL, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) return null;

    const json = (await res.json()) as {
      data?: { services?: unknown; rates?: { gstBasisPoints?: unknown } } | unknown[];
    } | unknown[];

    const payload = Array.isArray(json) ? json : json?.data;
    const services = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.services)
        ? payload.services
        : null;
    const gst = Array.isArray(payload) ? undefined : payload?.rates?.gstBasisPoints;

    if (!services || typeof gst !== "number") return null;
    return { services: services as PublicService[], gstBasisPoints: gst };
  } catch {
    return null;
  }
}

function formatDuration(minutes: number): string {
  if (minutes % 1440 === 0) {
    const days = minutes / 1440;
    return `${days} day${days === 1 ? "" : "s"}`;
  }
  if (minutes % 60 === 0) {
    const hours = minutes / 60;
    return `${hours} hour${hours === 1 ? "" : "s"}`;
  }
  return `${minutes} minutes`;
}

/**
 * Describes the notice window of tier `index` in a ladder sorted by
 * descending `minMinutesBefore`: the first is "N or more before", the last
 * (minimum 0) is "less than N before", and any middle tier is a range.
 * A cancellation exactly on a boundary belongs to the more generous tier.
 */
export function describeTier(tiers: CancellationTier[], index: number): string {
  const tier = tiers[index];
  const previous = index > 0 ? tiers[index - 1] : undefined;
  if (!previous) return `${formatDuration(tier.minMinutesBefore)} or more before`;
  if (tier.minMinutesBefore <= 0) return `Less than ${formatDuration(previous.minMinutesBefore)} before`;
  return `${formatDuration(tier.minMinutesBefore)} to ${formatDuration(previous.minMinutesBefore)} before`;
}

export function formatGstPercent(gstBasisPoints: number): string {
  return `${(gstBasisPoints / 100).toString()}%`;
}
