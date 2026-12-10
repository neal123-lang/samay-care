import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, legalLinkClass, type LegalSection } from "@/components/legal/LegalDocument";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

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
    <main className="min-h-screen bg-[#f7faf9]">
      {/* Premium hero */}
      <section className="relative isolate overflow-hidden bg-[#082747]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-[#079f9d]/15 blur-[100px]" />
          <div className="absolute -bottom-48 -left-20 h-[360px] w-[360px] rounded-full bg-white/[0.06] blur-[90px]" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="mx-auto max-w-[1380px] px-6 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-28 lg:pt-16">
          {/* <div className="mb-12">
            <Breadcrumbs />
          </div> */}

          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#079f9d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">
                Your privacy matters
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Privacy, handled
              <span className="block text-[#72d3ca]">with care.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              Transparency is an important part of the care experience.
              Learn how Samay Care collects, uses and protects your
              personal information.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Document
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  Privacy Policy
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

      {/* Main content */}
      <section className="mx-auto max-w-[1380px] px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          {/* Reading guide */}
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-2xl border border-[#e2ebe9] bg-white p-6 shadow-[0_12px_40px_rgba(8,39,71,0.04)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
                On this page
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight text-[#082747]">
                Privacy guide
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
                    <span className="leading-5">{section.title}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 border-t border-[#e8efed] pt-5">
                <p className="text-xs leading-6 text-[#74838d]">
                  Have a question about your information?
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

          {/* Policy document */}
          <div className="min-w-0">
            <div className="mb-10 rounded-2xl border border-[#dcece8] bg-[#eaf5f3] p-6 sm:p-8">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#079f9d] shadow-sm">
                  <span className="text-lg font-semibold">i</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#082747]">
                    An important note about this policy
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[#526a77]">
                    This text is being finalised. It is published so that
                    nothing is hidden while the reviewed wording is prepared.
                    What is described below is what the system actually does
                    today. If anything here matters to a decision you are
                    making, please ask us first.
                  </p>
                </div>
              </div>
            </div>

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

                  <div className="space-y-5 text-[14px] leading-[1.95] text-[#536675] sm:text-[15px] [&_a]:font-semibold [&_a]:text-[#078f8d] [&_a]:underline [&_a]:decoration-[#079f9d]/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-[#079f9d] [&_p+p]:mt-4 [&_strong]:font-semibold [&_strong]:text-[#203244] [&_ul]:my-4 [&_ul]:space-y-3 [&_ul]:pl-5 [&_li]:pl-1 [&_li::marker]:text-[#079f9d]">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            {/* Closing contact panel */}
            <div className="mt-8 overflow-hidden rounded-2xl bg-[#082747] p-7 sm:p-10">
              <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#72d3ca]">
                    We&apos;re here to help
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Questions about your privacy?
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/60">
                    Reach out to our team for questions or requests relating
                    to your personal information.
                  </p>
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
          </div>
        </div>
      </section>
    </main>
  );
}

