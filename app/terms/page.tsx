import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, legalLinkClass, type LegalSection } from "@/components/legal/LegalDocument";

const socialImage = {
  url: "/images/samay-care-social-share.jpg",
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
    id: "what-a-carebuddy-does",
    title: "What a CareBuddy does",
    body: (
      <>
        <p>
          A CareBuddy provides a <strong className={strong}>convenience layer only</strong> &mdash;
          practical help with the logistics of a hospital visit. Within that, and subject to the
          rest of these terms, a CareBuddy may:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>stand in queues for registration, billing, the pharmacy and diagnostics;</li>
          <li>help you find and navigate to the right department, counter or floor;</li>
          <li>fetch drinking water;</li>
          <li>fill in forms and documents using the information and papers you give them;</li>
          <li>collect medicines against a prescription you provide;</li>
          <li>
            help get tests done &mdash; by queuing, submitting the request and collecting reports
            &mdash; while the tests themselves are carried out by the hospital or laboratory; and
          </li>
          <li>keep your family informed of progress.</li>
        </ul>
        <p>
          The service is limited to the above and to what is shown on your booking. A CareBuddy is
          not obliged to do anything outside it, and may decline to.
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
          A CareBuddy is <strong className={strong}>not</strong> a doctor, nurse, paramedic, attendant
          or other medical professional or caregiver, and does not give medical advice, make clinical
          decisions, diagnose, administer or advise on medication or perform any medical procedure.
          Doctors and healthcare professionals provide clinical care; we assist around it.
        </p>
        <p>
          To protect the privacy and dignity of the patient and of the CareBuddy, a CareBuddy will{" "}
          <strong className={strong}>not</strong>:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            help the patient change or remove clothing, or enter a changing room, washroom or toilet
            with the patient;
          </li>
          <li>
            provide personal care of any kind &mdash; bathing, toileting, feeding, dressing or
            hygiene assistance;
          </li>
          <li>
            lift, carry, transfer or physically support the patient, or be responsible for holding the
            patient up or steady;
          </li>
          <li>
            stay in an examination, procedure or treatment room, or enter a ward, ICU or operating
            area, unless the hospital permits it and it is part of what you booked; or
          </li>
          <li>sign consent forms or make decisions on the patient&rsquo;s behalf.</li>
        </ul>
        <p>
          If the patient needs any of this, a family member, the patient&rsquo;s own attendant or
          hospital staff must provide it.
        </p>
        <p>
          <strong className={strong}>
            In an emergency, contact emergency medical services or go to a hospital
          </strong>{" "}
          &mdash; Samay Care is not an emergency response service. If a patient becomes unwell during
          a visit, a CareBuddy may alert hospital staff or your emergency contact, but is not a
          first responder and has no duty to assess, treat or manage the patient&rsquo;s condition.
        </p>
      </>
    ),
  },
  {
    id: "patient-safety-and-mobility",
    title: "Patient safety and mobility",
    body: (
      <>
        <p>
          The patient&rsquo;s physical safety is the responsibility of the patient and of the family
          member or person accompanying them. A CareBuddy is a convenience assistant, not a trained
          care or nursing professional.
        </p>
        <p>
          Samay Care and your CareBuddy are{" "}
          <strong className={strong}>not responsible for any slip, fall, trip, slide or tipping</strong>{" "}
          of the patient &mdash; from a chair, wheelchair, trolley, stretcher or bench, or while
          sitting, standing, getting on or off, walking, or being moved &mdash; even if a CareBuddy
          is nearby or, as a courtesy, is guiding or pushing a wheelchair. Wheelchairs, trolleys and
          other equipment belong to the hospital, and their condition and safe use are the
          hospital&rsquo;s responsibility.
        </p>
        <p>
          If the patient cannot sit, stand or move safely without physical support, you must arrange
          a family member, attendant or hospital staff for that purpose. Please tell us before you
          book about any mobility, balance, cognitive or health condition that is relevant. A
          CareBuddy may decline to guide or move a patient where they believe it is unsafe.
        </p>
      </>
    ),
  },
  {
    id: "hospital-staff-and-disputes",
    title: "Disputes and ending the service early",
    body: (
      <>
        <p>
          A CareBuddy acts only as your assistant. They do not argue, negotiate or advocate for you
          or the patient with hospital staff, doctors, security or anyone else.
        </p>
        <p>
          If the patient, the family or anyone accompanying them argues, quarrels, becomes abusive
          or aggressive with hospital staff, a doctor, security, other patients or a CareBuddy, or
          if a dispute of any kind arises with hospital staff or a doctor, for any reason, a
          CareBuddy may immediately stop, hold their position, and treat the assignment as{" "}
          <strong className={strong}>complete at that stage</strong>. Where that happens:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Samay Care and the CareBuddy are not responsible for the dispute, its cause or its
            consequences &mdash; including any refusal, delay or change in treatment, loss of queue
            position, cancelled appointments or additional costs;
          </li>
          <li>
            the CareBuddy is not required to stay, resume, intervene, mediate or represent anyone,
            and may leave; and
          </li>
          <li>
            the assistance fee remains payable for the booking, and the early end is not treated as a
            failure by Samay Care to deliver the service.
          </li>
        </ul>
        <p>
          A CareBuddy may also stop at any time if they feel unsafe, are asked to do something
          unlawful or outside these terms, or if the patient or family does not follow hospital
          rules or reasonable instructions.
        </p>
      </>
    ),
  },
  {
    id: "documents-medicines-tests",
    title: "Documents, medicines, tests and money",
    body: (
      <>
        <p>
          <strong className={strong}>Forms and documents.</strong> A CareBuddy fills in forms using
          only the information and papers you provide. You are responsible for their accuracy and for
          checking anything before it is submitted. Consent forms must be read and signed by the
          patient or their legal representative &mdash; never by a CareBuddy.
        </p>
        <p>
          <strong className={strong}>Medicines.</strong> A CareBuddy collects what is written on the
          prescription you provide. They do not check the prescription, dosage, substitutes, expiry
          or suitability, and do not advise on medicines. Samay Care is not responsible for the
          quality, effect or suitability of any medicine.
        </p>
        <p>
          <strong className={strong}>Tests and reports.</strong> Tests are performed by the hospital
          or laboratory. Samay Care is not responsible for sample handling, results, accuracy,
          interpretation or delays in reports.
        </p>
        <p>
          <strong className={strong}>Money and personal items.</strong> Please pay hospital and
          pharmacy charges yourself, directly, wherever possible. Never share card details, PINs,
          OTPs or passwords with a CareBuddy. Any cash or item you hand to a CareBuddy is at your own
          risk. Samay Care is not responsible for the loss, theft or damage of belongings, phones,
          valuables or original documents and reports &mdash; keep them with you.
        </p>
      </>
    ),
  },
  {
    id: "hospital-processes",
    title: "Hospital processes and outcomes",
    body: (
      <p>
        Hospitals set their own rules, timings, visitor limits and processes. We do not control
        waiting times, queue positions, doctor availability, appointment slots, admission,
        reports, billing or treatment decisions, and we do not guarantee any particular timing or
        outcome. A CareBuddy may be restricted from entering certain areas, and must follow
        hospital rules. Hospitals are environments where infections occur; if the patient has a
        contagious condition, please tell us before the visit.
      </p>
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
            fault of yours, you are entitled to a full refund of the assistance fee. This does not
            apply where the service ends early, or cannot be delivered, because of a dispute, conduct
            or safety matter described in these terms, or because of the hospital&rsquo;s own
            processes, delays or decisions.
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
      <>
        <p>
          You agree to provide accurate information when booking (including who the visit is for), to
          be reachable and available around the scheduled visit time, and to treat your CareBuddy
          with respect. You also agree to:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            have the patient&rsquo;s consent (or their legal representative&rsquo;s) to be assisted
            and to share their documents and information with a CareBuddy;
          </li>
          <li>
            make sure a minor, or a patient who is confused, sedated or otherwise unable to look
            after themselves, is accompanied by a responsible adult family member throughout;
          </li>
          <li>
            tell us about any mobility, health or contagious condition that is relevant to the visit;
          </li>
          <li>
            follow hospital rules and not ask a CareBuddy to do anything unlawful, unsafe or outside
            the service described in these terms (for example, to skip a queue improperly or to make
            a payment that is not recorded).
          </li>
        </ul>
        <p>
          Samay Care may decline or cancel a booking that appears fraudulent, abusive, or outside the
          scope of a non-clinical assistance service.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          Samay Care and your CareBuddy provide non-clinical coordination and convenience assistance
          only. We are not responsible for the clinical care, treatment, or medical outcomes provided
          by any hospital or healthcare professional &mdash; that responsibility remains with the
          treating hospital and its clinical staff.
        </p>
        <p>
          To the fullest extent permitted by law, Samay Care, its directors, employees and
          CareBuddies are not liable for any loss, injury, harm, damage or cost, whether direct or
          indirect, arising from or connected with:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            a fall, slip or other physical incident involving the patient, as described in Patient
            safety and mobility above;
          </li>
          <li>
            a dispute between the patient or family and hospital staff, a doctor or anyone else, or
            the early end of the service as described above;
          </li>
          <li>
            the patient&rsquo;s medical condition, a change in it, or any act or omission of the
            hospital, laboratory, pharmacy, doctor or other third party;
          </li>
          <li>
            incorrect, incomplete or outdated information or documents provided by you, or forms
            completed from them;
          </li>
          <li>delays, queues, rescheduling, refusals or outcomes beyond our control;</li>
          <li>loss, theft or damage of belongings, money or documents; or</li>
          <li>
            a CareBuddy declining or being unable to do something outside the service or the privacy
            boundaries described in these terms.
          </li>
        </ul>
        <p>
          Our total liability to you for any claim connected with a booking is limited to the
          assistance fee you paid for that booking. Nothing in these terms excludes or limits
          liability that cannot be excluded or limited under Indian law, including liability for
          fraud, wilful misconduct or gross negligence.
        </p>
        <p>
          You agree, to the extent permitted by law, to cover Samay Care for losses and claims by
          third parties (including a hospital or its staff) that arise from your breach of these
          terms, information you gave us that was false, or the conduct of the patient or anyone
          accompanying them.
        </p>
        <p>
          We are not responsible for delay or failure to deliver the service caused by events beyond
          our reasonable control, such as hospital closures or restrictions, strikes, weather,
          traffic, power or network failures, or government orders.
        </p>
      </>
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
    id: "general",
    title: "General",
    body: (
      <p>
        These terms, together with our Refund &amp; Cancellation Policy, Privacy Policy and your
        booking confirmation, are the whole agreement between you and Samay Care for the service. If
        any part of these terms is found to be unenforceable, the rest continues to apply.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India, and any dispute arising from them is subject
        to the exclusive jurisdiction of the courts at Faridabad, Haryana, India. Nothing in these terms limits any right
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
