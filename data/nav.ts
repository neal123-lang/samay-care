export const navLinks = [
  { label: "Why Samay Care", href: "/#why-samay-care" },
  { label: "CareBuddy", href: "/#meet-carebuddy" },
  // wideOnly: the desktop header overflows at 1280px with this link, so it only
  // appears in the desktop bar from 1400px; it is always in the mobile menu.
  { label: "Surgery Care", href: "/surgery-care", wideOnly: true },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Healthcare Journey", href: "/#ipd-journey" },
  { label: "For Partners", href: "/#partner-with-us" },
  { label: "About Us", href: "/#about-us" },
  { label: "Contact", href: "/contact" },
] as const;
