import Link from "next/link";
import { Mail, Phone, Globe as GlobeIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/site/Logo";
import { footerColumns } from "@/data/footer";

const contactDetails = [
  { icon: Phone, label: "+91-7065000703", href: "tel:+917065000703" },
  { icon: Mail, label: "hello@samaycare.com", href: "mailto:hello@samaycare.com" },
  { icon: GlobeIcon, label: "www.samaycare.com", href: "https://samaycare.com" },
];

type SocialLink = { label: string; href: string; path: string };

/** Simple brand glyphs (24x24, fill). lucide-react no longer ships brand icons. */
const socialLinks: SocialLink[] = [
  {
    label: "Samay Care on Instagram",
    href: "https://www.instagram.com/samaycare/",
    path: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0-2.2C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.700 0 15.300 0 12 0Zm0 5.8a6.200 6.200 0 1 0 0 12.400A6.200 6.200 0 0 0 12 5.800Zm0 10.200a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.400-11.800a1.400 1.400 0 1 0 0 2.900 1.400 1.400 0 0 0 0-2.900Z",
  },
  {
    label: "Samay Care on Facebook",
    href: "https://www.facebook.com/profile.php?id=61596852765916",
    path: "M24 12.070C24 5.410 18.630 0 12 0S0 5.400 0 12.070C0 18.100 4.390 23.100 10.130 24v-8.440H7.080v-3.490h3.050V9.410c0-3.020 1.790-4.690 4.530-4.690 1.310 0 2.690.240 2.690.240v2.970h-1.510c-1.490 0-1.960.930-1.960 1.880v2.260h3.330l-.530 3.490h-2.800V24C19.610 23.100 24 18.100 24 12.070Z",
  },
  {
    label: "Samay Care on LinkedIn",
    href: "https://www.linkedin.com/company/samay-care/",
    path: "M20.450 20.450h-3.560v-5.570c0-1.330-.020-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.410v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460v6.280ZM5.340 7.430a2.060 2.060 0 1 1 0-4.130 2.060 2.060 0 0 1 0 4.130ZM7.120 20.450H3.560V9h3.560v11.450ZM22.230 0H1.770C.790 0 0 .770 0 1.730v20.540C0 23.230.790 24 1.770 24h20.460c.980 0 1.770-.770 1.770-1.730V1.730C24 .770 23.210 0 22.230 0Z",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white text-text">
      <Container className="py-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr_0.9fr_0.9fr_0.9fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-3 text-sm font-medium text-text-muted">Making Healthcare Convenient.</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-text-muted">
              India&rsquo;s Healthcare Convenience Platform making healthcare journeys simple,
              supported and stress-free.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.id} id={column.id}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-navy">
                {column.heading}
              </h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted hover:text-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-navy">Contact Us</h2>
            <ul className="mt-4 space-y-3">
              {contactDetails.map((contact) => (
                <li key={contact.label} className="flex items-center gap-2.5">
                  <contact.icon className="h-5 w-5 shrink-0 text-text-muted" strokeWidth={2} aria-hidden="true" />
                  <a
                    href={contact.href}
                    className="text-sm text-text-muted hover:text-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded"
                  >
                    {contact.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-teal-soft p-5 text-sm leading-6 text-text">
          <strong className="font-semibold text-navy">CareBuddy is a non-clinical assistance service.</strong>{" "}
          For medical emergencies, contact emergency medical services or your hospital immediately.
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Samay Care. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p>Now live in Delhi NCR. Expanding across India.</p>
            <ul className="flex items-center gap-2" aria-label="Samay Care on social media">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-teal hover:text-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
