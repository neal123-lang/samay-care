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
          practical help with the logistics of a hospital visit. Within that, and subject to the rest of these terms, a CareBuddy can:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Stand in the queue for registration, billing, the pharmacy and diagnostics.</li>
          <li>Help you find your way to the right department, counter or floor.</li>
          <li>Get you drinking water.</li>
          <li>Help fill in forms and documents using the information and papers you give them.</li>
          <li>Pick up medicines against a prescription you provide.</li>
          <li>
            Help get tests done &mdash; by queuing, submitting the request and collecting reports &mdash; while the tests themselves are carried out by the hospital or laboratory.
          </li>
          <li>Keep your family updated on progress.</li>
        </ul>
        <p>
          The service covers the above and what is shown on your booking. For anything outside it, a CareBuddy may politely decline.
        </p>
      </>
    ),
  },
  {
    id: "what-a-carebuddy-does-not-do",
    title: "What a CareBuddy cannot help with",
    body: (
      <>
        <p>
          A CareBuddy is <strong className={strong}>not</strong> a doctor, nurse, paramedic, attendant
          or other medical professional or caregiver, and does not give medical advice, make clinical
          decisions, diagnose, administer or advise on medication or perform any medical procedure.
          Doctors and healthcare professionals provide clinical care; we assist around it.
        </p>
        <p>
          To protect the privacy and dignity of both the patient and the CareBuddy, a CareBuddy is not able to:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Help the patient change clothes, or go into a changing room, washroom or toilet with the patient.
          </li>
          <li>
            Provide personal care such as bathing, toileting, feeding, dressing or hygiene help.
          </li>
          <li>
            Lift, carry or physically support the patient, or hold the patient steady.
          </li>
          <li>
            Stay in an examination, procedure or treatment room, or enter a ward, ICU or operating area, unless the hospital permits it and it is part of what you booked.
          </li>
          <li>Sign consent forms or make decisions on the patient&rsquo;s behalf.</li>
        </ul>
        <p>
          If the patient needs any of this, please arrange for a family member, the patient&rsquo;s own attendant or hospital staff to help.
        </p>
        <p>
          <strong className={strong}>
            In an emergency, contact emergency medical services or go to a hospital
          </strong>{" "}
          &mdash; Samay Care is not an emergency response service. If a patient becomes unwell during
          a visit, a CareBuddy may try to alert hospital staff or your emergency contact, but is not a first responder and cannot assess, treat or manage the patient&rsquo;s condition.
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
          If the patient cannot sit, stand or move safely without physical support, please arrange a family member, attendant or hospital staff to help with this. Please tell us before you
          book about any mobility, balance, cognitive or health condition that is relevant. A CareBuddy may kindly decline to guide or move a patient if it does not feel safe.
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
          A CareBuddy acts only as your assistant, and does not speak, negotiate or advocate for you or the patient with hospital staff, doctors, security or anyone else.
        </p>
        <p>
          If there is an argument or disagreement between the patient, the family or anyone accompanying them and hospital staff, a doctor, security, other patients or a CareBuddy, or the conduct becomes abusive or aggressive, for any reason, a CareBuddy may pause, step back, and treat the assignment as{" "}
          <strong className={strong}>complete at that stage</strong>. Where that happens:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Samay Care and the CareBuddy cannot take responsibility for the dispute, its cause or its consequences &mdash; including any refusal, delay or change in treatment, loss of queue position, cancelled appointments or additional costs.
          </li>
          <li>
            The CareBuddy does not need to stay on, resume, step in, mediate or represent anyone, and may leave.
          </li>
          <li>
            The assistance fee remains payable for the booking, and the early end is not treated as a
            failure by Samay Care to deliver the service.
          </li>
        </ul>
        <p>
          A CareBuddy may also step back at any time if they feel unsafe, are asked to do something unlawful or outside these terms, or if hospital rules or reasonable instructions are not followed.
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
          pharmacy charges yourself, directly, wherever possible. Please do not share card details, PINs, OTPs or passwords with a CareBuddy. We suggest keeping cash and valuables with you, as any cash or item handed to a CareBuddy is at your own risk. Samay Care is not responsible for the loss, theft or damage of belongings, phones, valuables or original documents and reports.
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
        hospital rules. Hospitals can carry a risk of infection; if the patient has a contagious condition, please let us know before the visit.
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
            or safety matter described in these terms.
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
            Have the patient&rsquo;s consent (or their legal representative&rsquo;s) to be assisted and to share their documents and information with a CareBuddy.
          </li>
          <li>
            Make sure a minor, or a patient who is confused, sedated or otherwise unable to look after themselves, is accompanied by a responsible adult family member throughout.
          </li>
          <li>
            Tell us about any mobility, health or contagious condition that is relevant to the visit.
          </li>
          <li>
            Follow hospital rules, and please do not ask a CareBuddy to do anything unlawful, unsafe or outside
            the service described in these terms (for example, to skip a queue improperly or to make
            a payment that is not recorded).
          </li>
        </ul>
        <p>
          Samay Care may decline or cancel a booking if the details appear incorrect or misleading, the request is abusive, or it falls outside the scope of a non-clinical assistance service.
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
            A fall, slip or other physical incident involving the patient, as described in Patient safety and mobility above.
          </li>
          <li>
            A dispute between the patient or family and hospital staff, a doctor or anyone else, or the early end of the service as described above.
          </li>
          <li>
            The patient&rsquo;s medical condition, a change in it, or any act or omission of the hospital, laboratory, pharmacy, doctor or other third party.
          </li>
          <li>
            Incorrect, incomplete or outdated information or documents provided by you, or forms completed from them.
          </li>
          <li>Delays, queues, rescheduling, refusals or outcomes beyond our control.</li>
          <li>Loss, theft or damage of belongings, money or documents.</li>
          <li>
            A CareBuddy declining or being unable to do something outside the service or the privacy boundaries described in these terms.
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
    <main className="min-h-screen bg-[#f7faf9]">
      {/* Premium hero */}
      <section className="relative isolate overflow-hidden bg-[#082747]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-24 -top-32 h-[430px] w-[430px] rounded-full bg-[#079f9d]/15 blur-[110px]" />
          <div className="absolute -bottom-48 -left-20 h-[380px] w-[380px] rounded-full bg-white/[0.06] blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="mx-auto max-w-[1380px] px-6 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-28 lg:pt-16">
          {/* <div className="mb-12">
            <Breadcrumbs />
          </div> */}

          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#72d3ca]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">
                Clear expectations. Thoughtful assistance.
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Built on clarity.
              <span className="block text-[#72d3ca]">
                Guided by trust.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              These terms explain how Samay Care works, what your CareBuddy
              can help with, and the responsibilities that make every
              assistance experience clearer and more considerate.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Document
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  Terms & Conditions
                </p>
              </div>

              <div className="hidden h-9 w-px bg-white/15 sm:block" />

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Last updated
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  October 2026
                </p>
              </div>

              <div className="hidden h-9 w-px bg-white/15 sm:block" />

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Operated by
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  Samay Invotech Private Limited
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#079f9d] to-transparent opacity-80" />
      </section>

      {/* Terms content */}
      <section className="mx-auto max-w-[1380px] px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          {/* Sticky navigation */}
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-2xl border border-[#e2ebe9] bg-white p-6 shadow-[0_12px_40px_rgba(8,39,71,0.04)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
                Navigate the document
              </p>

              <p className="mt-2 text-lg font-semibold tracking-tight text-[#082747]">
                Terms overview
              </p>

              <nav className="mt-6 space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-start gap-3 rounded-lg px-2.5 py-2.5 text-sm text-[#637482] transition hover:bg-[#eaf5f3] hover:text-[#082747]"
                  >
                    <span className="mt-0.5 w-5 shrink-0 text-[10px] font-semibold tabular-nums text-[#079f9d]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="leading-5">
                      {section.title}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 border-t border-[#e8efed] pt-5">
                <p className="text-xs leading-6 text-[#74838d]">
                  Need clarification about these terms?
                </p>

                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#078f8d] transition hover:gap-3"
                >
                  Contact our team
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main document */}
          <div className="min-w-0">
            {/* Introduction */}
            <div className="mb-10 rounded-2xl border border-[#dcece8] bg-[#eaf5f3] p-6 sm:p-8">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#079f9d] shadow-sm">
                  <span className="text-lg font-semibold">i</span>
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#082747]">
                    Before using Samay Care
                  </p>

                  <p className="mt-2 text-sm leading-7 text-[#526a77]">
                    Please read these terms carefully before using our
                    website or booking platform. They explain the scope
                    of our non-clinical assistance service and the
                    responsibilities of everyone involved.
                  </p>
                </div>
              </div>
            </div>

            {/* Numbered policy sections */}
            <div className="space-y-5">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 rounded-2xl border border-[#e5ecea] bg-white p-6 shadow-[0_8px_30px_rgba(8,39,71,0.025)] transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(8,39,71,0.055)] sm:p-9"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf5f3] text-xs font-bold tabular-nums text-[#079f9d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-xl font-semibold tracking-tight text-[#082747] sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-5 text-[14px] leading-[1.95] text-[#536675] sm:text-[15px] [&_a]:font-semibold [&_a]:text-[#078f8d] [&_a]:underline [&_a]:decoration-[#079f9d]/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-[#079f8d] [&_p+p]:mt-4 [&_strong]:font-semibold [&_strong]:text-[#203244] [&_ul]:my-4 [&_ul]:space-y-3 [&_ul]:pl-5 [&_ol]:my-4 [&_ol]:space-y-3 [&_ol]:pl-5 [&_li]:pl-1 [&_li::marker]:text-[#079f8d]">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            {/* Contact panel */}
            <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#082747] p-7 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#079f9d]/15 blur-[70px]" />

              <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#72d3ca]">
                    We&apos;re here to help
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Have questions about our terms?
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    If you need clarification about a booking, the CareBuddy
                    service or your responsibilities, reach out to our team.
                  </p>

                  <a
                    href="mailto:hello@samaycare.com"
                    className="mt-4 inline-block text-sm font-medium text-[#72d3ca] transition hover:text-white"
                  >
                    hello@samaycare.com
                  </a>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#079f9d] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#078b89]"
                >
                  Contact Samay Care
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Related policies */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5ecea] bg-white px-6 py-5">
              <p className="text-sm text-[#637482]">
                Explore our related policies:
              </p>

              <div className="flex flex-wrap gap-5 text-sm font-semibold">
                <Link
                  href="/privacy"
                  className="text-[#078f8d] transition hover:text-[#082747]"
                >
                  Privacy Policy
                </Link>

                <Link
                  href="/refund-policy"
                  className="text-[#078f8d] transition hover:text-[#082747]"
                >
                  Refund Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

