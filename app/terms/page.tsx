import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, legalLinkClass, type LegalSection } from "@/components/legal/LegalDocument";

const socialImage = {
  url: "/images/samay-care-social-share.png",
  alt: "Samay Care — Your loved one is not alone. Neither are you.",
};

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use Samay Care and book a CareBuddy.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "/terms",
    title: "Terms & Conditions",
    description: "The terms that apply when you use Samay Care and book a CareBuddy.",
    images: [{ ...socialImage, width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions",
    description: "The terms that apply when you use Samay Care and book a CareBuddy.",
    images: [socialImage],
  },
};

const strong = "text-navy";

const sections: LegalSection[] = [
  {
    id: "what-samay-care-is",
    title: "What Samay Care is",
    body: (
      <>
        <p>
          Samay Care is a healthcare convenience platform. A <strong className={strong}>CareBuddy</strong>{" "}
          is a trained, verified, non-clinical healthcare assistance professional who can meet you at
          the hospital or accompany you from home, and help with the practical side of a hospital
          visit &mdash; registration, navigation, queues, departments, paperwork, and keeping your
          family informed.
        </p>
        <p>
          Samay Care and the CareBuddy service are operated by{" "}
          <strong className={strong}>Samay Invotech Private Limited</strong> (&ldquo;Samay Care&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;). These terms apply to this website (samaycare.com) and to the
          Samay Care booking platform (care.samaycare.com). By using either, you agree to the
          following.
        </p>
      </>
    ),
  },
  {
    id: "what-a-carebuddy-does-not-do",
    title: "What a CareBuddy does not do",
    body: (
      <>
        <p>
          A CareBuddy is <strong className={strong}>not</strong> a doctor, nurse, paramedic or other
          medical professional or caregiver, and does not give medical advice, make clinical
          decisions, diagnose, administer medication or perform any medical procedure. Doctors and
          healthcare professionals provide clinical care; we assist around it.
        </p>
        <p>
          <strong className={strong}>
            In an emergency, contact emergency medical services or go to a hospital
          </strong>{" "}
          &mdash; Samay Care is not an emergency response service.
        </p>
      </>
    ),
  },
  {
    id: "service-area",
    title: "Service area and availability",
    body: (
      <p>
        Samay Care is currently available in Delhi NCR. We are expanding to other Indian cities over
        time; submitting your interest for a city where we have not yet launched does not create a
        booking or guarantee a launch date.
      </p>
    ),
  },
  {
    id: "your-account",
    title: "Your account",
    body: (
      <>
        <p>
          You sign in with a one-time code sent to your email. Keep access to that email address
          secure &mdash; anyone who can read it can sign in as you. You can see and end your active
          sessions at any time.
        </p>
        <p>
          You are responsible for the accuracy of the patient and contact details you add, and for
          having the authority to add another person&rsquo;s details.
        </p>
      </>
    ),
  },
  {
    id: "booking",
    title: "Booking a CareBuddy",
    body: (
      <p>
        Bookings are made through our booking platform at{" "}
        <a href="https://care.samaycare.com" className={legalLinkClass}>
          care.samaycare.com
        </a>
        . As part of the assistance you book, your CareBuddy may help register or coordinate your
        appointment directly in the hospital&rsquo;s own system. This is a practical, non-clinical
        coordination service &mdash; it is not a guaranteed booking, and remains subject to the
        hospital&rsquo;s own availability and processes.
      </p>
    ),
  },
  {
    id: "hospitals-and-clinicians",
    title: "Hospitals and clinicians",
    body: (
      <p>
        Where we help arrange an appointment, the clinical relationship is between you and the
        hospital or clinician. We do not provide, supervise or take responsibility for the clinical
        care you receive.
      </p>
    ),
  },
  {
    id: "fees-and-payment",
    title: "Fees and payment",
    body: (
      <>
        <p>
          You pay Samay Care only for the <strong className={strong}>CareBuddy assistance fee</strong>,
          shown to you before you confirm a booking, plus applicable GST (currently 18%). We are
          enabling online payment in phases; where it is not yet available for your booking, our team
          will contact you to arrange payment.
        </p>
        <p>
          <strong className={strong}>
            Samay Care does not collect, hold, or process payment for any hospital charge
          </strong>{" "}
          &mdash; doctor&rsquo;s fees, diagnostics, medicines, or any other hospital bill. Those are
          paid by you directly to the hospital or provider, exactly as they would be without a
          CareBuddy.
        </p>
      </>
    ),
  },
  {
    id: "cancellations-and-refunds",
    title: "Cancellations and refunds",
    body: (
      <>
        <p>
          Cancelling a booking may incur a cancellation charge depending on how much notice you give
          before your scheduled visit &mdash; see our{" "}
          <Link href="/refund-policy" className={legalLinkClass}>
            Refund &amp; Cancellation Policy
          </Link>{" "}
          for the current tiers, also shown to you on the booking platform before you confirm. The
          following always applies, regardless of notice:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            If Samay Care or your CareBuddy is unable to deliver the assistance you booked through no
            fault of yours, you are entitled to a full refund of the assistance fee.
          </li>
          <li>
            Exceptional circumstances outside the standard policy may be reviewed and approved at
            Samay Care&rsquo;s discretion, including after your scheduled visit time.
          </li>
          <li>
            Every refund is reviewed and approved by a member of our finance team other than whoever
            handled your booking.
          </li>
          <li>
            Once a refund is approved, banks typically take 5&ndash;7 working days to credit it back
            to your original payment method. We will not describe a refund as complete until your
            bank has confirmed it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-responsibilities",
    title: "Your responsibilities",
    body: (
      <p>
        You agree to provide accurate information when booking (including who the visit is for), to
        be reachable and available around the scheduled visit time, and to treat your CareBuddy with
        respect. Samay Care may decline or cancel a booking that appears fraudulent, abusive, or
        outside the scope of a non-clinical assistance service.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    body: (
      <p>
        Samay Care and your CareBuddy provide non-clinical coordination and companionship only. We
        are not responsible for the clinical care, treatment, or medical outcomes provided by any
        hospital or healthcare professional &mdash; that responsibility remains with the treating
        hospital and its clinical staff.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms as Samay Care&rsquo;s service develops. We will post the updated
        terms here with a new &ldquo;last updated&rdquo; date; continuing to use Samay Care after a
        change means you accept the updated terms.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India, and any dispute arising from them is subject
        to the jurisdiction of the competent courts in India. Nothing in these terms limits any right
        you have under Indian law.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms can be sent to us via our{" "}
        <Link href="/contact" className={legalLinkClass}>
          Contact Us
        </Link>{" "}
        page or at{" "}
        <a href="mailto:hello@samaycare.com" className={legalLinkClass}>
          hello@samaycare.com
        </a>
        . See also our{" "}
        <Link href="/privacy" className={legalLinkClass}>
          Privacy Policy
        </Link>
        .
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms & Conditions"
      breadcrumb="Terms & Conditions"
      updated="Last updated: October 2026"
      notice={
        <>
          <strong className="font-semibold text-navy">This text is being finalised.</strong> It is
          published so that nothing is hidden while the reviewed wording is prepared. What is
          described below is what the system actually does today. The full terms &mdash; including
          payment, cancellation, liability and dispute resolution &mdash; are being prepared with
          legal advice. If anything here matters to a decision you are making, please ask us first.
        </>
      }
      sections={sections}
    />
  );
}
