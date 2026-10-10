import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, legalLinkClass, type LegalSection } from "@/components/legal/LegalDocument";

const socialImage = {
  url: "/images/samay-care-social-share.jpg",
  alt: "Samay Care — Your loved one is not alone. Neither are you.",
};

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Samay Care collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    url: "/privacy",
    title: "Privacy Policy",
    description: "How Samay Care collects, uses, and protects your personal information.",
    images: [{ ...socialImage, width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description: "How Samay Care collects, uses, and protects your personal information.",
    images: [socialImage],
  },
};

const strong = "text-navy";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This policy covers samaycare.com and the Samay Care booking platform at care.samaycare.com,
          both operated by <strong className={strong}>Samay Invotech Private Limited</strong>{" "}
          (&ldquo;Samay Care&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
        </p>
        <p>
          We connect you with a CareBuddy &mdash; a trained, verified, non-clinical healthcare
          assistance professional. We assist; doctors and healthcare professionals provide clinical
          care.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>
          <strong className={strong}>On this website.</strong> If you submit our interest form, we
          collect your name, mobile number, city, optional email address, and the type of assistance
          you&rsquo;re interested in. If you use our contact form, we collect your name, email address,
          phone number and the message you write.
        </p>
        <p>
          <strong className={strong}>On the booking platform.</strong> We collect:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className={strong}>Your email address</strong>, to create your account and send
            you a sign-in code. It is required &mdash; there is no account without it.
          </li>
          <li>
            <strong className={strong}>Patient details you add</strong> (name, date of birth,
            relation, gender), so a CareBuddy can be arranged for the right person. The account
            holder is not always the patient. To register a hospital appointment on your behalf we
            may also need a contact number and address &mdash; the same information a hospital would
            ask you to provide if you registered yourself.
          </li>
          <li>
            <strong className={strong}>Booking details</strong>: the service chosen, date and time,
            and who the visit is for.
          </li>
          <li>
            <strong className={strong}>Emergency contacts you add.</strong> A contact is only shared
            with a CareBuddy when you allow it for that specific contact.
          </li>
          <li>
            <strong className={strong}>Location, if you allow it</strong> during an active visit,
            used only to show your CareBuddy&rsquo;s estimated arrival. Denying it does not stop you
            from using the service.
          </li>
          <li>
            <strong className={strong}>Your IP address and browser</strong>, on sign-in attempts and
            active sessions only. This limits how many codes can be requested and lets you see and
            end your own sessions. It is not used for analytics.
          </li>
        </ul>
        <p>
          We do not collect medical history, clinical records, or government ID numbers (such as
          Aadhaar) as a standard part of using Samay Care.
        </p>
      </>
    ),
  },
  {
    id: "why-we-collect",
    title: "Why we collect it",
    body: (
      <p>
        We use this information to deliver the CareBuddy assistance you book, coordinate your
        appointment with the hospital, process payment for our assistance fee, sign you in, respond
        to your messages and communicate with you about your booking, understand demand in cities we
        haven&rsquo;t yet launched in, and &mdash; only where you&rsquo;ve agreed to receive them
        &mdash; send you relevant updates.
      </p>
    ),
  },
  {
    id: "optional-choices",
    title: "What is optional",
    body: (
      <>
        <p>
          On the booking platform you are asked about each of these separately when you first sign
          in, and you can change any of them at any time from the{" "}
          <strong className={strong}>Privacy choices</strong> link at the bottom of any page.
          Everything in the app works whichever you choose.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className={strong}>Journey analytics.</strong> Which steps you reach &mdash; for
            example that you opened the add-patient form &mdash; so we can see where people get
            stuck. This stays with Samay Care. It never records what you typed.
          </li>
          <li>
            <strong className={strong}>Google Analytics.</strong> Page-view counts sent to Google in
            the United States. Page addresses are stripped of any patient reference first, and your
            name, email and account are never sent. Google does set its own cookie and receives your
            IP address and browser details, so this is not anonymous.
          </li>
          <li>
            <strong className={strong}>Follow-up contact.</strong> Permission for a Samay Care team
            member to contact you if you start something and do not finish it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "who-receives",
    title: "Who else receives your information",
    body: (
      <>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className={strong}>Your CareBuddy</strong> can see the details needed to assist
            you during your visit &mdash; this access ends once your visit is complete. We never
            share your clinical records, payment details, or identity documents with your CareBuddy.
          </li>
          <li>
            <strong className={strong}>The hospital</strong>: where needed to register or coordinate
            your visit, relevant details are shared with the hospital, as they would be if you
            registered yourself.
          </li>
          <li>
            <strong className={strong}>ZeptoMail (Zoho)</strong> delivers our emails &mdash; sign-in
            codes, contact-form messages and replies. It receives your email address and the message
            (which, for sign-in emails, contains your sign-in code).
          </li>
          <li>
            <strong className={strong}>Google Analytics</strong> &mdash; as described above.
          </li>
          <li>
            <strong className={strong}>Google Sign-In</strong> &mdash; only if you choose to sign in
            with Google. It is not available yet.
          </li>
          <li>
            <strong className={strong}>Our payment processor</strong> &mdash; once online payment is
            enabled, to process the assistance fee only.
          </li>
        </ul>
        <p>We do not sell your information and we do not use it for advertising.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        A sign-in cookie, which the app cannot work without and which is not used for analytics. If
        you agree to Google Analytics, Google sets its own cookies; if you later withdraw that, we
        ask Google to stop and clear those cookies.
      </p>
    ),
  },
  {
    id: "how-we-protect",
    title: "How we protect it",
    body: (
      <p>
        We encrypt data in transit, restrict access to sensitive information to those who need it to
        do their job, log and audit that access, and require multi-factor authentication for our own
        administrative access to the platform.
      </p>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <>
        <p>
          Sign-in codes are deleted within minutes of being used or expiring. Your account and the
          patients and contacts you add are kept while your account exists. If you withdraw journey
          analytics, what was already collected is deleted at the same time. Otherwise we keep
          personal information only for as long as it is needed for the purpose it was collected, or
          as required by law, after which it is deleted or anonymised.
        </p>
        <p>
          Retention periods for our security and audit records are still being set with legal advice,
          and this page will say what they are once they are. We would rather tell you that than
          print a number we have not confirmed.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>
          Under India&rsquo;s Digital Personal Data Protection Act, 2023, you have the right to
          access, correct, and request deletion of your personal information, and to withdraw consent
          you&rsquo;ve previously given where our use of it is based on your consent.
        </p>
        <p>
          You can change your privacy choices at any time, see and end your active sessions, and ask
          us what we hold about you or to delete it. To do any of this, write to{" "}
          <a href="mailto:hello@samaycare.com" className={legalLinkClass}>
            hello@samaycare.com
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Samay Care is intended to be used by adults booking assistance for themselves or a family
        member. We do not knowingly collect personal information directly from children.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as Samay Care&rsquo;s service develops. We will post the updated
        policy here with a new &ldquo;last updated&rdquo; date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and grievances",
    body: (
      <p>
        For any privacy request or question, reach us via our{" "}
        <Link href="/contact" className={legalLinkClass}>
          Contact Us
        </Link>{" "}
        page or at{" "}
        <a href="mailto:hello@samaycare.com" className={legalLinkClass}>
          hello@samaycare.com
        </a>
        . We are appointing a named grievance officer and this page will carry their details.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      breadcrumb="Privacy Policy"
      updated="Last updated: October 2026"
      notice={
        <>
          <strong className="font-semibold text-navy">This text is being finalised.</strong> It is
          published so that nothing is hidden while the reviewed wording is prepared. What is
          described below is what the system actually does today. If anything here matters to a
          decision you are making, please ask us first.
        </>
      }
      sections={sections}
    />
  );
}
