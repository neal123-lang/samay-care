/**
 * Copy for the Premium Surgery Care landing page (/surgery-care).
 *
 * Wording rules (Recallium task #3436, product-owner decisions):
 *  - "CareBuddy" is the only term for the support person; never the old
 *    acronym, never "nurse"/"nursing".
 *  - No clinical claims, and no promises about things the hospital or insurer
 *    controls (beds, admission, TPA approval, claim payment, estimates,
 *    discharge timing, clinical priority).
 *  - Numbers (prices, hours, gifts, notice) are NOT written here — they come
 *    from lib/surgeryCare.ts (the live catalogue).
 */
import {
  cheapestPackage,
  formatPrice,
  noticeHours,
  type SurgeryCatalogue,
} from "@/lib/surgeryCare";
import { describeTier, formatGstPercent } from "@/lib/refundPolicy";

export const SURGERY_CITIES = ["Delhi", "Noida", "Gurugram", "Ghaziabad", "Faridabad"] as const;

/** Verbatim sentence from the task — do not reword. */
export const TRAVEL_SENTENCE =
  "You arrange and pay for travel to and from the hospital — this package does not include a vehicle, an ambulance or a driver.";

export const CAREBUDDY_DEFINITION =
  "a trained, verified, non-clinical healthcare assistance professional";

export const surgeryHero = {
  eyebrow: "Premium Surgery Care",
  positioning: "From Home → Hospital → Back Home",
  h1: "You care for your loved one. We coordinate the hospital hassles.",
  tagline: "Your Surgery Journey, Supported at Every Step.",
};

export const surgeryJourney = [
  {
    title: "Before Admission",
    text: "Choose a package and a start date on the booking portal. Bookings need at least 4 hours’ notice.",
  },
  {
    title: "During Hospital Stay",
    text: "Your CareBuddy stays with the patient at the hospital for 8 or 12 hours a day: the admission desk, paperwork, errands, company, and help when the patient moves between wards.",
  },
  {
    title: "Discharge",
    text: "Your CareBuddy follows up with the hospital’s billing, insurance/TPA and discharge desks, and keeps your family updated.",
  },
  {
    title: "Back Home",
    text: "We can help you plan pickup and drop-off for the journey home. Travel itself is arranged and paid for by you.",
  },
] as const;

export const surgeryProblems = [
  "Admission formalities and paperwork at the hospital desk.",
  "Repeated follow-ups with billing, insurance/TPA and discharge desks.",
  "Finding your way when the patient is moved between wards.",
  "Errands and company for the patient through the day.",
  "Keeping the rest of the family in the loop while work and home carry on.",
] as const;

export const surgeryIncluded = [
  "Admission desk and paperwork.",
  "Follow-ups with the hospital’s billing, insurance/TPA and discharge desks.",
  "Help when the patient is moved between wards.",
  "Errands and company during the hospital stay.",
  "Updates to the family throughout.",
] as const;

export const surgeryNotIncluded = [
  "Clinical care and medical decisions. These stay with the hospital’s own doctors and nurses.",
  `Travel. ${TRAVEL_SENTENCE}`,
  "Hospital charges. These are paid to the hospital directly; our price is the Samay Care assistance fee only.",
  "Outcomes the hospital or insurer controls. We follow up, but we do not guarantee bed availability or allocation, admission, insurance/TPA approval, claim payment, estimate accuracy, discharge timing or clinical priority.",
] as const;

export const surgeryHowItWorks = [
  {
    title: "Choose a package",
    text: "Pick 3 or 5 days, and 8 or 12 hours a day.",
  },
  {
    title: "Book on the portal",
    text: "Booking and payment happen on care.samaycare.com. GST is added at checkout.",
  },
  {
    title: "Your CareBuddy stays with the patient",
    text: "Every booked day, for the booked hours, at the hospital.",
  },
  {
    title: "Your family stays informed",
    text: "You receive updates throughout, so you are not guessing from a distance.",
  },
] as const;

export const surgeryWhy = [
  {
    title: "Human assistance",
    text: "A real person at the hospital, not a helpline.",
  },
  {
    title: "Structured support",
    text: "Fixed days, fixed hours and a clear list of what is and is not included.",
  },
  {
    title: "Family convenience",
    text: "Updates through the stay, so family members can focus on their loved one.",
  },
  {
    title: "Clear boundaries",
    text: "Non-clinical by design. The hospital’s staff make every medical decision.",
  },
] as const;

export const surgeryGiftNotes = {
  heading: "Complimentary with your 3-day package",
  voucher:
    "₹599 is the voucher’s face value. It is not a discount off the price.",
};

/** "More than 1 day before: full refund; …" built from the API's tiers. */
export function cancellationSummary(catalogue: SurgeryCatalogue | null): string {
  const tiers = catalogue?.packages[0]?.cancellationTiers;
  if (!tiers || tiers.length === 0) {
    return "The refund you receive depends on how much notice you give. The exact terms are shown at booking.";
  }
  const sorted = [...tiers].sort((a, b) => b.minMinutesBefore - a.minMinutesBefore);
  const parts = sorted.map((tier, i) => {
    const when = describeTier(sorted, i).replace(/^\w/, (c) => c.toLowerCase());
    return `${when}: ${tier.percent === 100 ? "full refund" : `${tier.percent}% refund`}`;
  });
  return `${parts.join("; ")}; once the start time has passed: no refund.`;
}

export type SurgeryFaq = { question: string; answer: string };

/**
 * FAQs are built from the live catalogue so every price, hour and notice
 * figure in the answers matches the cards above them. The same strings feed
 * the visible FAQ list and the FAQPage JSON-LD.
 */
export function buildSurgeryFaqs(catalogue: SurgeryCatalogue | null): SurgeryFaq[] {
  const cities = "Delhi, Noida, Gurugram, Ghaziabad and Faridabad";
  const gst = catalogue ? formatGstPercent(catalogue.gstBasisPoints) : "GST";

  const packageList = catalogue
    ? catalogue.packages
        .map(
          (p) =>
            `${p.name}: ${p.days} days, ${p.hoursPerDay} hours a day (${p.totalHours} hours in total), ${formatPrice(p.basePrice, p.currency)} + GST`
        )
        .join("; ") + "."
    : "The current packages and prices are shown on the booking page.";

  const notice = catalogue
    ? `Bookings need at least ${noticeHours(cheapestPackage(catalogue.packages).minLeadMinutes)} hours’ notice.`
    : "Bookings need advance notice; the minimum is shown at booking.";

  return [
    {
      question: "What is Premium Surgery Care?",
      answer: `Premium Surgery Care is a Samay Care assistance package for a planned hospital stay. A CareBuddy, ${CAREBUDDY_DEFINITION}, stays with the patient at the hospital for 8 or 12 hours a day, on 3 or 5 consecutive days. It covers non-clinical help only: the admission desk, paperwork, follow-ups, errands, company and family updates.`,
    },
    {
      question: "What is included, and what is not?",
      answer:
        "Included: admission desk and paperwork; follow-ups with the hospital’s billing, insurance/TPA and discharge desks; help when the patient is moved between wards; errands and company; and updates to the family. Not included: clinical care and medical decisions (the hospital’s staff handle these), travel, hospital charges, and any outcome the hospital or insurer controls.",
    },
    {
      question: "How is a CareBuddy different from a nurse?",
      answer:
        "A CareBuddy does non-clinical tasks only. The hospital’s nurses and doctors do all clinical care and make every medical decision.",
    },
    {
      question: "Does the CareBuddy give medicines or medical advice?",
      answer:
        "No. A CareBuddy does not give medicines, take part in clinical care or give medical advice. Those stay with the hospital’s own staff.",
    },
    {
      question: "What is the difference between 8 and 12 hours a day?",
      answer:
        "It is how long the CareBuddy stays with the patient each day: 8 hours in the Essential packages, 12 hours in the Extended packages. The Extended packages cost more because they cover more hours.",
    },
    {
      question: "What is the difference between 3 and 5 days?",
      answer: `The number of consecutive days the CareBuddy stays with the patient. ${packageList}`,
    },
    {
      question: "How much does Premium Surgery Care cost?",
      answer: catalogue
        ? `${packageList} Prices are before GST; ${gst} GST is added at checkout. The price is the Samay Care assistance fee only. Hospital charges are paid to the hospital directly.`
        : `${packageList} Prices are before GST, which is added at checkout. The price is the Samay Care assistance fee only. Hospital charges are paid to the hospital directly.`,
    },
    {
      question: "Is GST included in the price?",
      answer: catalogue
        ? `No. The listed prices are before GST. ${gst} GST is added at checkout.`
        : "No. The listed prices are before GST, which is added at checkout.",
    },
    {
      question: "Are the complimentary gifts included in every package?",
      answer:
        "No. The 3-day packages come with a Tea & Coffee Voucher (₹599 face value, not a discount), a Welcome Kit (fruit basket and a book) and a Get Well Soon Kit. The 5-day packages do not include these gifts.",
    },
    {
      question: "Is travel to the hospital included?",
      answer: TRAVEL_SENTENCE,
    },
    {
      question: "Which cities is it available in?",
      answer: `Premium Surgery Care is available at hospitals across Delhi NCR: ${cities}. No other city is live yet. ${notice}`,
    },
    {
      question: "What happens if I cancel?",
      answer: `${cancellationSummary(catalogue)} “Start” means the start of the first day, and unused days after that are not refunded. The live tiers are on the refund policy page.`,
    },
    {
      question: "Do you guarantee a bed, admission or insurance approval?",
      answer:
        "No. A CareBuddy follows up with the hospital’s desks, but bed availability or allocation, admission, insurance/TPA approval, claim payment, estimate accuracy, discharge timing and clinical priority are decided by the hospital or insurer. We cannot promise them.",
    },
  ];
}
