export type GuideBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type GuideConfig = {
  slug: string;
  cluster: "Hospital Visit" | "Family & Remote Support" | "Hospital Process";
  seoTitle: string;
  metaDescription: string;
  h1: string;
  /** Content-planning only — never rendered as a meta keywords tag. */
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  takeaways: string[];
  published: string; // ISO date
  modified: string; // ISO date
  body: GuideBlock[];
  related: string[]; // other guide slugs
};

// Inline markup supported in text fields: **bold** and [label](/path).
// Per docs/samay-care-seo-metadata-keyword-guide.md §13 (Blog / SEO content
// strategy). Educational and non-clinical — no medical advice.
export const guides: GuideConfig[] = [
  {
    slug: "how-to-prepare-for-a-hospital-opd-visit-in-india",
    cluster: "Hospital Visit",
    seoTitle: "How to Prepare for a Hospital OPD Visit in India | Samay Care",
    metaDescription:
      "A practical guide to preparing for an OPD visit in India: confirming the appointment, documents, registration, queues, questions to ask and what to do afterwards.",
    h1: "How to Prepare for a Hospital OPD Visit in India",
    primaryKeyword: "how to prepare for hospital OPD visit",
    secondaryKeywords: ["OPD visit checklist", "OPD appointment India", "hospital visit preparation", "OPD assistance"],
    intro:
      "An OPD (outpatient department) visit looks simple — see the doctor, go home — but in a busy Indian hospital it usually means registration, a billing counter, a waiting area, possibly tests, and a pharmacy. A little preparation removes most of the stress. This guide walks through what to do before, during and after the visit.",
    takeaways: [
      "Confirm the doctor, department, timing and fees before you leave home.",
      "Carry identity proof, earlier reports and a list of current medicines.",
      "Write your questions down — consultations are short.",
      "Allow extra time: registration, billing, tests and the pharmacy all have their own queues.",
      "If you cannot go along, arrange someone who can handle the practical steps.",
    ],
    published: "2026-10-10",
    modified: "2026-10-10",
    related: ["what-to-carry-for-a-hospital-appointment", "what-to-do-when-you-cannot-accompany-a-parent-to-the-hospital"],
    body: [
      { type: "h2", id: "what-an-opd-visit-involves", text: "What an OPD visit actually involves" },
      {
        type: "p",
        text: "OPD means the patient is seen and goes home the same day, without being admitted. (If admission is likely, see [OPD vs IPD: what is the difference?](/guides/opd-vs-ipd-difference).) In most hospitals the journey has the same few stops, though the order and names vary:",
      },
      {
        type: "ol",
        items: [
          "Appointment or walk-in token, and registration at the front desk.",
          "The consultation fee or billing counter.",
          "Waiting near the doctor's room until your number is called.",
          "The consultation itself.",
          "Any tests the doctor advises — blood tests, imaging or other diagnostics — each with its own counter and queue.",
          "The pharmacy, and sometimes a follow-up appointment desk.",
        ],
      },
      { type: "h2", id: "before-the-day", text: "Before the day" },
      {
        type: "ul",
        items: [
          "**Confirm the appointment.** Check the doctor's name, department, date, time and the hospital branch. Many hospitals take bookings by phone, website or app; a short call to confirm timings avoids a wasted trip.",
          "**Ask about fees and payment modes.** Find out the consultation fee and whether cards or UPI are accepted at the counter.",
          "**Gather documents.** Photo ID, the appointment confirmation, any earlier prescriptions, test reports and discharge summaries, and insurance details if relevant. Our [hospital appointment checklist](/guides/what-to-carry-for-a-hospital-appointment) has the full list.",
          "**List current medicines.** Names, doses and how often they are taken. A photo of each strip or a photo of the latest prescription works well.",
          "**Write your questions.** Symptoms, what has changed since the last visit, and what you want to understand. Consultations are short and it is easy to forget things once you are in the room.",
          "**Plan the journey.** Check traffic, parking or pick-up points, and whether the patient needs a wheelchair or help getting around.",
        ],
      },
      { type: "h2", id: "on-the-day", text: "On the day" },
      {
        type: "ul",
        items: [
          "**Allow extra time.** Registration and billing queues can be long at large hospitals, especially in the morning. Reach early rather than exactly on the appointment time.",
          "**Follow any instructions the hospital gave** — for example, if you were asked to come in a particular state for a test. Ask the hospital if you are unsure; do not guess.",
          "**Keep documents together** in one folder or bag so they are easy to hand over.",
          "**Note down what the doctor says.** Use a notebook or phone notes, or ask the doctor to write key points. If the patient is elderly or anxious, a second person taking notes helps.",
          "**Before leaving the room,** make sure you know what tests are advised, which medicines to take, and when to come back.",
        ],
      },
      { type: "h2", id: "after-the-visit", text: "After the visit" },
      {
        type: "ul",
        items: [
          "Collect every paper — prescription, bills, test requests and receipts — and photograph them before filing.",
          "Complete the tests and pharmacy purchase if they are needed, and book the follow-up.",
          "Share a short summary with family: what the doctor said, what was advised, and the next date.",
          "Keep everything in one place, in order of date, so the next visit starts from a clean record.",
        ],
      },
      { type: "h2", id: "when-someone-cannot-go-along", text: "If you cannot go along" },
      {
        type: "p",
        text: "Many families cannot be at the hospital — work, distance, or care for someone else gets in the way. An elderly patient going alone can find the queues, forms and corridors exhausting. Options include a relative or friend who can go, or a trained companion. A Samay Care [CareBuddy](/carebuddy) provides [OPD assistance](/services/opd-assistance) in [Delhi NCR](/locations/delhi-ncr): they help with registration, queues, finding departments and counters, paperwork and keeping the family informed.",
      },
      {
        type: "callout",
        title: "A note on scope",
        text: "A CareBuddy is a non-clinical assistant. They do not give medical advice or take part in the consultation — that stays between the patient and the doctor. This guide is general information, not medical advice.",
      },
    ],
  },
  {
    slug: "what-to-carry-for-a-hospital-appointment",
    cluster: "Hospital Visit",
    seoTitle: "Hospital Appointment Checklist: What to Carry | Samay Care",
    metaDescription:
      "A printable-style checklist of what to carry for a hospital or OPD appointment — IDs, reports, medicines, insurance, payment and practical items for senior family members.",
    h1: "Hospital Appointment Checklist: What to Carry",
    primaryKeyword: "what to carry for hospital appointment",
    secondaryKeywords: ["hospital visit checklist", "OPD checklist", "documents for hospital visit", "hospital appointment checklist for seniors"],
    intro:
      "Forgetting one report can mean a repeated test or a second trip. Use this checklist the evening before a hospital or OPD appointment. Tick off what applies and ignore the rest.",
    takeaways: [
      "Identity proof, appointment details and earlier reports come first.",
      "Carry a current medicine list — or a photo of the latest prescription.",
      "Pack for a long day: water, snacks, charger, glasses and any aids the patient uses.",
      "Keep everything in one folder and photograph key papers as a backup.",
    ],
    published: "2026-10-10",
    modified: "2026-10-10",
    related: ["how-to-prepare-for-a-hospital-opd-visit-in-india", "what-to-do-when-you-cannot-accompany-a-parent-to-the-hospital"],
    body: [
      { type: "h2", id: "identity-and-registration", text: "Identity and registration" },
      {
        type: "ul",
        items: [
          "Photo ID of the patient (and of the attendant, if the hospital asks for it).",
          "Appointment confirmation, token or booking reference.",
          "The hospital registration or patient ID, if the patient has visited before.",
          "Some hospitals can use or link an ABHA (Ayushman Bharat Health Account) ID for records — if the patient has one, carry the number and ask the hospital whether it helps.",
        ],
      },
      { type: "h2", id: "medical-papers", text: "Medical papers" },
      {
        type: "ul",
        items: [
          "Earlier prescriptions and doctors' notes, in date order.",
          "Test reports and scans from the last year or so, or whatever the doctor asked you to bring. Carry the actual films or discs if they were given, not only the report.",
          "Discharge summaries from any recent hospital stay.",
          "A short written history: the main condition, past surgeries, known allergies, and anything that changed recently.",
        ],
      },
      { type: "h2", id: "medicines", text: "Medicines" },
      {
        type: "ul",
        items: [
          "A written list of current medicines with doses and timings.",
          "A photo of the latest prescription and of the medicine strips.",
          "Any medicine the patient may need to take during a long wait, as already prescribed.",
        ],
      },
      { type: "h2", id: "insurance-and-payment", text: "Insurance and payment" },
      {
        type: "ul",
        items: [
          "Health insurance card or policy number, and the insurer's helpline.",
          "Cash, cards and UPI — counters differ, and a payment app that is not working is a common delay.",
          "A way to keep receipts together: a plain folder or zip pouch.",
        ],
      },
      { type: "h2", id: "practical-items", text: "Practical items for a long day" },
      {
        type: "ul",
        items: [
          "Phone, power bank and charger.",
          "Water and a light snack, if the patient is allowed to eat or drink before the visit.",
          "Spectacles, hearing aid, dentures or walking aid, if used.",
          "A notebook and pen for the doctor's instructions.",
          "A shawl or jacket — waiting areas are often air-conditioned.",
          "Wet wipes or sanitiser, and a mask if the patient prefers one.",
        ],
      },
      { type: "h2", id: "for-senior-family-members", text: "Extra points for senior family members" },
      {
        type: "ul",
        items: [
          "Check whether a wheelchair is available at the entrance, and ask for it in advance if mobility is limited.",
          "Plan comfortable seating for waiting and a restroom stop before the consultation.",
          "Agree beforehand who will speak to the doctor, and who will take notes.",
          "If family cannot go along, share the checklist and documents digitally with whoever is accompanying — and consider a [hospital companion service](/services/hospital-companion).",
        ],
      },
      {
        type: "callout",
        title: "Keep a digital copy",
        text: "Photograph every paper before the visit and again after. A shared folder on the phone means family anywhere can see the same documents.",
      },
    ],
  },
  {
    slug: "what-to-do-when-you-cannot-accompany-a-parent-to-the-hospital",
    cluster: "Family & Remote Support",
    seoTitle: "Can't Accompany Your Parent to the Hospital? What to Do",
    metaDescription:
      "Cannot take your parent to the hospital? Practical steps for families — preparing documents, arranging an accompanying person, staying informed and following up.",
    h1: "What to Do When You Cannot Accompany a Parent to the Hospital",
    primaryKeyword: "someone to accompany parent to hospital",
    secondaryKeywords: ["hospital companion for parents", "family cannot accompany patient to hospital", "hospital support for outstation families", "hospital companion when family is not available"],
    intro:
      "Work, distance or other responsibilities mean many sons and daughters cannot be at their parent's hospital visit. It is a common situation — and worrying. The good news is that most of the stress comes from a handful of practical gaps that you can close in advance. This guide sets out how.",
    takeaways: [
      "Do the preparation remotely: appointment, documents, questions, transport.",
      "Arrange a reliable person to be with your parent — family, friend or a trained companion.",
      "Agree how and when you will be updated during the visit.",
      "Hold a short debrief afterwards and keep the records in one place.",
    ],
    published: "2026-10-10",
    modified: "2026-10-10",
    related: ["how-families-stay-updated-during-a-hospital-visit", "how-to-prepare-for-a-hospital-opd-visit-in-india"],
    body: [
      { type: "h2", id: "start-with-your-parent", text: "Start with your parent" },
      {
        type: "p",
        text: "Talk through the visit with them before the day: what they are comfortable doing alone, what worries them, and who they would like beside them. Respecting their wishes matters as much as the logistics, and an anxious parent is easier to support when they know the plan.",
      },
      { type: "h2", id: "prepare-remotely", text: "Prepare everything you can remotely" },
      {
        type: "ul",
        items: [
          "Confirm the appointment details with the hospital — doctor, department, date, time and fees.",
          "Collect earlier reports and prescriptions and organise them in one folder; see our [hospital appointment checklist](/guides/what-to-carry-for-a-hospital-appointment).",
          "Write down the questions you would have asked, and share them with whoever is going.",
          "Arrange transport both ways, with a plan for waiting time.",
          "Share your parent's current medicine list with the person who will accompany them.",
        ],
      },
      { type: "h2", id: "choose-who-goes-along", text: "Choose who goes along" },
      {
        type: "p",
        text: "Having another person present helps with carrying papers, finding counters, standing in queues and noting the doctor's instructions. The usual options:",
      },
      {
        type: "ul",
        items: [
          "**A relative, neighbour or family friend** who knows your parent and lives nearby. Ask early, and be specific about what you need from them.",
          "**The hospital's own patient-assistance or help desk**, where one exists. Ask what it covers — it is usually guidance, not accompaniment through the visit.",
          "**A trained non-clinical companion.** A Samay Care [CareBuddy](/carebuddy) can meet your parent at the hospital or accompany them from home across [Delhi NCR](/locations/delhi-ncr), help with registration, queues, department navigation, paperwork and diagnostics or pharmacy coordination, and keep you informed. See [how it works](/how-it-works).",
        ],
      },
      { type: "h2", id: "agree-on-updates", text: "Agree on updates" },
      {
        type: "p",
        text: "Decide in advance when you want to hear: registration done, doctor seen, tests advised, bill paid, leaving the hospital. A short message at each step is more reassuring than a long call at the end. Our guide on [how families can stay updated during a hospital visit](/guides/how-families-stay-updated-during-a-hospital-visit) goes into this in detail.",
      },
      { type: "h2", id: "after-the-visit", text: "After the visit" },
      {
        type: "ul",
        items: [
          "Call your parent the same day, once they are home and rested.",
          "Ask the person who accompanied them for the key points: what the doctor said, tests and medicines advised, next appointment.",
          "Photograph prescriptions and reports and keep them in a shared folder.",
          "Set reminders for tests, medicine refills and the follow-up date.",
        ],
      },
      {
        type: "callout",
        title: "Where emergencies are concerned",
        text: "If your parent's condition worsens, contact emergency medical services or the hospital directly — do not wait on a message. CareBuddy is a non-clinical assistance service and does not provide emergency or clinical care.",
      },
    ],
  },
  {
    slug: "opd-vs-ipd-difference",
    cluster: "Hospital Process",
    seoTitle: "OPD vs IPD: What Is the Difference? | Samay Care",
    metaDescription:
      "OPD vs IPD explained simply: what outpatient and inpatient care mean, how billing and insurance usually differ, and what families should prepare for each.",
    h1: "OPD vs IPD: What Is the Difference?",
    primaryKeyword: "OPD vs IPD",
    secondaryKeywords: ["OPD meaning", "IPD meaning", "outpatient vs inpatient India", "hospital admission process"],
    intro:
      "If you have heard the doctor say \"we may need to admit\" or seen OPD and IPD on hospital signs and forms, here is what they mean and why the difference matters for planning, paperwork and cost.",
    takeaways: [
      "OPD (outpatient department): the patient is seen and goes home the same day.",
      "IPD (inpatient department): the patient is admitted and stays in the hospital, usually overnight or longer.",
      "IPD involves more paperwork, deposits and, often, insurance approval; OPD is quicker but has its own queues.",
      "Day-care procedures sit between the two — ask the hospital how they will be handled.",
    ],
    published: "2026-10-10",
    modified: "2026-10-10",
    related: ["how-to-prepare-for-a-hospital-opd-visit-in-india", "what-to-do-when-you-cannot-accompany-a-parent-to-the-hospital"],
    body: [
      { type: "h2", id: "opd-meaning", text: "What is OPD?" },
      {
        type: "p",
        text: "OPD stands for outpatient department. In OPD care the patient comes to the hospital, is seen by a doctor, may have tests, and goes home the same day. Consultations, follow-ups and many check-ups happen this way. See [how to prepare for a hospital OPD visit](/guides/how-to-prepare-for-a-hospital-opd-visit-in-india).",
      },
      { type: "h2", id: "ipd-meaning", text: "What is IPD?" },
      {
        type: "p",
        text: "IPD stands for inpatient department. The patient is admitted to a bed or room and stays in the hospital for treatment, a procedure, observation or recovery — usually at least overnight. Admission is decided by the treating doctor, not by the patient or family.",
      },
      { type: "h2", id: "key-differences", text: "Key differences at a glance" },
      {
        type: "ul",
        items: [
          "**Stay:** OPD — same day; IPD — admitted, typically overnight or longer.",
          "**Process:** OPD — registration, consultation, tests, pharmacy; IPD — admission desk, room allotment, documentation, daily care and finally discharge.",
          "**Paperwork and cost:** OPD bills are per visit and per test; IPD bills are usually larger, may start with a deposit or an estimate, and are settled at discharge.",
          "**Insurance:** health insurance often covers hospitalisation, with cashless admission typically needing prior approval (pre-authorisation) from the insurer; OPD cover depends on the individual policy. Check your own policy and ask the hospital's insurance desk.",
          "**Family involvement:** OPD can be managed by one person for a few hours; IPD involves many decisions, documents and updates over days.",
        ],
      },
      { type: "h2", id: "day-care", text: "Where day-care fits" },
      {
        type: "p",
        text: "Some procedures are done as \"day care\": the patient is admitted for a few hours and discharged the same day. Hospitals may handle the paperwork like an admission even though the patient goes home that evening. If a doctor advises a procedure, ask whether it is OPD, day care or IPD and what documents and deposits that involves.",
      },
      { type: "h2", id: "what-to-prepare", text: "What families should prepare" },
      {
        type: "ul",
        items: [
          "**For OPD:** documents, medicine list, questions for the doctor, and extra time for queues.",
          "**For IPD:** identity and insurance documents, contact numbers of family members who will be reachable, a bag of essentials for the patient, a plan for who will stay, and a named person to receive updates and take decisions with the family.",
          "**For both:** keep every bill and report, and photograph them as you go.",
        ],
      },
      { type: "h2", id: "how-samay-care-helps", text: "How a CareBuddy can help" },
      {
        type: "p",
        text: "Samay Care offers non-clinical assistance for both kinds of visit in [Delhi NCR](/locations/delhi-ncr). For OPD, a [CareBuddy](/carebuddy) helps with registration, queues, finding departments and keeping the family informed; see [OPD assistance](/services/opd-assistance). For a planned admission, a CareBuddy can help with the admission desk, paperwork and finding the ward. Current fees and cancellation terms are on the [refund and cancellation policy](/refund-policy) page.",
      },
      {
        type: "callout",
        title: "General information only",
        text: "Hospital processes, deposits and insurance rules differ between hospitals and insurers. Confirm the specifics with your hospital and insurer. This guide is not medical or insurance advice.",
      },
    ],
  },
  {
    slug: "how-families-stay-updated-during-a-hospital-visit",
    cluster: "Family & Remote Support",
    seoTitle: "How Families Can Stay Updated During a Hospital Visit",
    metaDescription:
      "How to stay informed when a family member is at the hospital and you are not: who updates you, when, what to ask for, and how to keep records without overload.",
    h1: "How Families Can Stay Updated During a Hospital Visit",
    primaryKeyword: "how to stay updated during hospital visit",
    secondaryKeywords: ["family updates hospital visit", "hospital support for families living away", "remote family hospital support", "supporting a family member hospital visit"],
    intro:
      "When you cannot be at the hospital, silence is the hardest part. Equally, a stream of scattered calls and messages can leave everyone more confused. A simple plan — who updates whom, at which points, with what information — makes remote support calmer for the patient and for you.",
    takeaways: [
      "Choose one person at the hospital to give updates, and one person at home to receive and share them.",
      "Agree update points up front: arrival, registration, doctor seen, tests, bill, leaving.",
      "Ask for facts, not guesses: what the doctor advised, which tests, which medicines, what date.",
      "Keep one shared record of notes and photos of papers.",
    ],
    published: "2026-10-10",
    modified: "2026-10-10",
    related: ["what-to-do-when-you-cannot-accompany-a-parent-to-the-hospital", "how-to-prepare-for-a-hospital-opd-visit-in-india"],
    body: [
      { type: "h2", id: "pick-one-point-of-contact", text: "Pick one point of contact on each side" },
      {
        type: "p",
        text: "Whoever is with the patient — a relative, friend or companion — should be the single person sending updates. At home, one family member receives them and passes them on, so the person at the hospital is not answering five people at once. This keeps the patient's visit calm and the information consistent.",
      },
      { type: "h2", id: "agree-update-points", text: "Agree the update points" },
      {
        type: "ol",
        items: [
          "Reached the hospital.",
          "Registration and billing done, token received.",
          "Seen the doctor — and the main points from the consultation.",
          "Tests advised, and when and where they will be done.",
          "Medicines bought and the next appointment date.",
          "Left the hospital and reached home.",
        ],
      },
      { type: "h2", id: "what-to-ask", text: "What to ask for in an update" },
      {
        type: "ul",
        items: [
          "What did the doctor say, in the doctor's own words where possible?",
          "Which tests were advised, and are any needed urgently?",
          "Which medicines were prescribed or changed, and a photo of the prescription.",
          "What is the next step, and when — the follow-up date and any instructions from the hospital?",
          "Any bills paid and the amount, with a photo of the receipt.",
        ],
      },
      { type: "h2", id: "keep-one-record", text: "Keep one shared record" },
      {
        type: "p",
        text: "Use a shared note or folder on the phone for the appointment details, documents, prescription photos and the visit summary. Anyone in the family can then see the same information, and the next visit starts with a complete history. See also our [hospital appointment checklist](/guides/what-to-carry-for-a-hospital-appointment).",
      },
      { type: "h2", id: "respect-privacy", text: "Respect privacy and comfort" },
      {
        type: "ul",
        items: [
          "Share medical details only with the people your parent or patient is comfortable informing.",
          "Ask before photographing reports or prescriptions, and store them safely.",
          "Avoid calling the patient repeatedly while they wait — a message is easier to answer.",
        ],
      },
      { type: "h2", id: "when-a-carebuddy-helps", text: "How a CareBuddy helps with updates" },
      {
        type: "p",
        text: "Where the family cannot be present, a Samay Care [CareBuddy](/carebuddy) can be the person at the hospital: they help with registration, queues and navigation, and keep the family informed at the key points of the visit. This is non-clinical assistance — the medical decisions remain with the patient, the family and the doctor. Learn more about [hospital companion service](/services/hospital-companion) in [Delhi NCR](/locations/delhi-ncr), or see [how it works](/how-it-works).",
      },
      {
        type: "callout",
        title: "In an emergency",
        text: "If the situation is urgent, call emergency services or the hospital directly rather than relying on updates. This guide is general information, not medical advice.",
      },
    ],
  },
];

export function getGuide(slug: string): GuideConfig | undefined {
  return guides.find((g) => g.slug === slug);
}

/** Rough reading time at 200 words per minute, minimum 1. */
export function readingTimeMinutes(guide: GuideConfig): number {
  const words = [
    guide.intro,
    ...guide.takeaways,
    ...guide.body.flatMap((b) => {
      if (b.type === "ul" || b.type === "ol") return b.items;
      if (b.type === "callout") return [b.title, b.text];
      return [b.text];
    }),
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
