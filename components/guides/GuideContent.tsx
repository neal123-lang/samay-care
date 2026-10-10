import Link from "next/link";
import type { ReactNode } from "react";
import type { GuideBlock } from "@/data/guides";

const linkClass = "font-medium text-teal hover:text-teal-dark";

/** Renders the small inline markup used in guide text: **bold** and [label](/path). */
export function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      parts.push(
        <strong key={key++} className="text-navy">
          {match[1]}
        </strong>
      );
    } else {
      const href = match[3];
      parts.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href} className={linkClass}>
            {match[2]}
          </Link>
        ) : (
          <a key={key++} href={href} className={linkClass}>
            {match[2]}
          </a>
        )
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function GuideBlocks({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={index} id={block.id} className="scroll-mt-24 pt-4 text-2xl font-semibold tracking-tight text-navy">
                {block.text}
              </h2>
            );
          case "p":
            return <p key={index}>{renderInline(block.text)}</p>;
          case "ul":
            return (
              <ul key={index} className="list-disc space-y-2 pl-5">
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index} className="list-decimal space-y-2 pl-5">
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <aside key={index} className="rounded-2xl bg-teal-soft p-5 text-sm leading-6 text-text">
                <p className="font-semibold text-navy">{block.title}</p>
                <p className="mt-1">{renderInline(block.text)}</p>
              </aside>
            );
        }
      })}
    </>
  );
}
