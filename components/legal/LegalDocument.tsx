import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LegalToc } from "@/components/legal/LegalToc";

export type LegalSection = { id: string; title: string; body: ReactNode };

/**
 * Shared layout for the legal pages: an index of sections on the left and the
 * text on the right. Clicking an index entry jumps to that section.
 */
export function LegalDocument({
  title,
  breadcrumb,
  updated,
  intro,
  notice,
  sections,
}: {
  title: string;
  breadcrumb: string;
  updated: string;
  intro?: ReactNode;
  notice?: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="py-12 lg:py-20">
      <Container>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: breadcrumb }]} />
        <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-text-muted">{updated}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
          <aside>
            <LegalToc items={sections.map(({ id, title: t }) => ({ id, title: t }))} />
          </aside>

          <article className="max-w-3xl space-y-8 text-base leading-7 text-text">
            {notice ? (
              <div className="rounded-2xl bg-teal-soft p-5 text-sm leading-6 text-text">{notice}</div>
            ) : null}
            {intro ? <div className="space-y-3">{intro}</div> : null}
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="text-xl font-semibold text-navy">
                  {index + 1}. {section.title}
                </h2>
                <div className="mt-2 space-y-3">{section.body}</div>
              </section>
            ))}
          </article>
        </div>
      </Container>
    </div>
  );
}

export const legalLinkClass = "font-medium text-teal hover:text-teal-dark";
