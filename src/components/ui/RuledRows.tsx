import type { ReactNode } from "react";

export interface RuledRow {
  label: string;
  body: ReactNode;
}

const LINKS =
  "[&_a]:text-fg [&_a]:border-b [&_a]:border-fg [&_a]:no-underline [&_a:hover]:text-accent [&_a:hover]:border-accent";

/**
 * A page of short answers: the subject in mono on the left, the prose on the
 * right, a hairline between one and the next. Links in the prose are styled
 * here, and paragraphs of one row are spaced here.
 */
export function RuledRows({ rows }: { rows: RuledRow[] }) {
  return (
    <dl className="m-0 mt-10 md:mt-14 border-t border-rule">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-1.5 md:gap-8 py-5 md:py-6 border-b border-border"
        >
          <dt className="font-mono text-[13px] text-fg-subtle md:pt-1">{row.label}</dt>
          <dd
            className={`m-0 max-w-[700px] font-sans text-[17px] md:text-[18px] leading-[1.6] text-fg-body [&_p]:m-0 [&_p+p]:mt-3 ${LINKS}`}
          >
            {row.body}
          </dd>
        </div>
      ))}
    </dl>
  );
}
