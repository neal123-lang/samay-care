"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export type TocItem = { id: string; title: string };

/**
 * Left-hand index for legal pages. Plain #anchor links (so they work without
 * JS and update the URL), with the section currently in view highlighted.
 * Desktop: sticky sidebar. Mobile: collapsible "On this page" list.
 */
export function LegalToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      // Active band sits just under the sticky header.
      { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
    );
    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const closeMobileList = () => {
    document.querySelector<HTMLDetailsElement>("details[data-legal-toc]")?.removeAttribute("open");
  };

  const list = (onNavigate?: () => void) => (
    <ol className="space-y-0.5">
      {items.map((item, index) => {
        const isActive = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => {
                setActiveId(item.id);
                onNavigate?.();
              }}
              className={`flex gap-2 rounded-lg px-3 py-1.5 text-sm leading-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal ${
                isActive
                  ? "bg-teal-light font-semibold text-teal-dark"
                  : "text-text-muted hover:bg-teal-soft hover:text-navy"
              }`}
            >
              <span className="w-5 shrink-0 tabular-nums text-text-muted/70">{index + 1}.</span>
              <span>{item.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Mobile: collapsible */}
      <details data-legal-toc className="group mb-8 rounded-2xl border border-border bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-navy">
          On this page
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <nav aria-label="On this page" className="border-t border-border p-2">
          {list(closeMobileList)}
        </nav>
      </details>

      {/* Desktop: sticky sidebar */}
      <nav
        aria-label="On this page"
        className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-border bg-white p-3 lg:block"
      >
        <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-teal">Contents</p>
        {list()}
      </nav>
    </>
  );
}
