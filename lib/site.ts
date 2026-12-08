export const site = {
  name: "Samay Care",
  url: "https://samaycare.com",
  phone: "+91-7065000703",
  phoneLink: "+917065000703",
  email: "hello@samaycare.com",
  bookingUrl: "https://care.samaycare.com",
  tagline: "Time. Care. Always.",
};

export const navigation = [
  { label: "Why Samay Care", href: "/why-samay-care" },
  { label: "CareBuddy", href: "/carebuddy" },
  { label: "How It Works", href: "/how-it-works" },
   {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Surgery Care",
        href: "/services/surgery-care",
      },
      {
        label: "OPD Assistance",
        href: "/services/opd-assistance",
      },
      {
        label: "IPD Assistance",
        href: "/services/ipd-assistance",
      },
    ],
  },
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const faqs = [
  ["What is Samay Care?", "Samay Care is a healthcare convenience platform that helps patients and families navigate the OPD and IPD journey with CareBuddy assistance."],
  ["What is a CareBuddy?", "A CareBuddy is a trained and verified, non-clinical human assistant who can accompany a patient, help navigate hospital processes and keep the family informed."],
  ["Can a CareBuddy meet me at the hospital?", "Yes. Meet at Hospital is one of the two booking modes currently available in Delhi NCR."],
  ["Can a CareBuddy accompany me from home?", "Yes. With Accompany from Home, your CareBuddy meets you at home and accompanies you through the hospital journey."],
  ["Is a CareBuddy a doctor or nurse?", "No. CareBuddies provide non-clinical assistance only. Diagnosis, treatment and clinical decisions remain with qualified healthcare professionals."],
  ["Which cities does Samay Care currently serve?", "Samay Care is currently live in Delhi NCR, including Delhi, Gurugram, Noida and Faridabad. You can register interest from other cities."],
  ["Can I book a CareBuddy for my parent?", "Yes. A family member can arrange a CareBuddy for a parent or another loved one."],
  ["How do I book a CareBuddy?", "In Delhi NCR, book through care.samaycare.com, choose the assistance you need and select a suitable time. For other cities, submit an interest request."],
  ["How much does a CareBuddy cost?", "Published starting prices are approximately ₹799 for an OPD visit and ₹1,499 for IPD or admission support, excluding GST. The booking platform displays the applicable price before confirmation."],
];

export const servicePages = {
  "opd-assistance": {
    eyebrow: "OUTPATIENT SUPPORT",
    title: "A more considered way to navigate your OPD visit.",
    description: "From registration and queues to diagnostics and pharmacy coordination, a Samay Care CareBuddy helps simplify the non-clinical parts of an outpatient hospital visit in Delhi NCR.",
    keyword: "OPD assistance in Delhi NCR",
    points: [
      ["Before you arrive", "Organise the visit and understand the practical steps involved in reaching the right hospital department."],
      ["Registration & queues", "Get practical assistance with registration counters, tokens, queues and hospital navigation."],
      ["Diagnostics & pharmacy", "Coordinate movement between diagnostic departments and pharmacy counters where required."],
      ["Reports & next steps", "Help collect relevant reports and keep the family informed about the journey."],
    ],
  },
  "ipd-assistance": {
    eyebrow: "INPATIENT JOURNEY SUPPORT",
    title: "A steadier presence through the hospital stay.",
    description: "Hospital admission brings many moving parts. A CareBuddy helps coordinate the non-clinical journey and keeps family members informed through important steps.",
    keyword: "IPD patient assistance in Delhi NCR",
    points: [
      ["Admission formalities", "Practical support as you navigate admission counters, documents and initial arrangements."],
      ["Room & department navigation", "Help find the right rooms, departments and service counters as the journey progresses."],
      ["Coordination & reports", "Assist with navigating diagnostics, consultations, pharmacy-related tasks and report collection."],
      ["Discharge & follow-up", "Help organise discharge formalities, documents and the next practical steps."],
    ],
  },
  "hospital-companion": {
    eyebrow: "HOSPITAL COMPANION",
    title: "A trusted companion when you need someone by your side.",
    description: "A hospital companion service for patients and families who would value practical, non-clinical assistance during a hospital visit in Delhi NCR.",
    keyword: "hospital companion service in Delhi NCR",
    points: [
      ["Meet at the hospital", "Your CareBuddy meets you at the hospital and helps navigate the visit."],
      ["Accompany from home", "Your CareBuddy meets you at home and accompanies you through the journey."],
      ["Navigate the process", "Get help with registration, queues, departments, diagnostics and pharmacy coordination."],
      ["Keep family informed", "Stay connected to relevant journey updates, subject to the service and available technology."],
    ],
  },
  "patient-companion": {
    eyebrow: "PATIENT COMPANION",
    title: "Thoughtful support for the person making the visit.",
    description: "Patient companion assistance for individuals and families who need an extra pair of hands navigating the practical side of a hospital visit.",
    keyword: "patient companion service in Delhi NCR",
    points: [
      ["Support for family visits", "Arrange practical assistance for a parent, relative or loved one."],
      ["Hospital navigation", "Find registration counters, departments, diagnostics and pharmacy locations."],
      ["A more organised visit", "Coordinate the non-clinical steps that can make a hospital visit feel overwhelming."],
      ["Family connection", "Help family members stay informed about important journey milestones."],
    ],
  },
  "premium-surgery-care": {
    eyebrow: "SURGERY JOURNEY COORDINATION",
    title: "More clarity around the practical side of surgery.",
    description: "A dedicated information and coordination layer for the non-clinical tasks around a planned hospital procedure. Clinical decisions and care remain with the treating medical team.",
    keyword: "surgery journey assistance in Delhi NCR",
    points: [
      ["Before admission", "Help organise practical information, documents and the hospital arrival process."],
      ["During the hospital journey", "Navigate departments, counters, diagnostics and family communication."],
      ["Discharge coordination", "Help keep documents and practical next steps organised."],
      ["Family updates", "Support communication with family members, subject to consent and available service features."],
    ],
  },
} as const;

export type ServiceSlug = keyof typeof servicePages;
