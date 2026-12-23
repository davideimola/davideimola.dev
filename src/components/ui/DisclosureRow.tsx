import type { ReactNode } from "react";

// A row of a ruled list that holds more rows (docs/design-system.md,
// "Usability"). It reads as part of the list, not as a link to another page:
// full width, on the same hairline, with a plus that turns into a minus. The
// row stays when open, so it also closes. A native <details>: no JavaScript.

interface DisclosureRowProps {
  /** What is inside, as a noun: it has to read right open and closed. */
  label: string;
  /** How much is inside, e.g. "8 more, 2023 to 2024". */
  detail: string;
  children: ReactNode;
}

export function DisclosureRow({ label, detail, children }: DisclosureRowProps) {
  return (
    <details className="group">
      <summary className="flex items-baseline gap-x-4 py-4 border-b border-border cursor-pointer list-none [&::-webkit-details-marker]:hidden text-fg hover:text-accent transition-colors duration-150">
        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 min-w-0 flex-1">
          <span className="font-sans font-semibold text-[16px]">{label}</span>
          <span className="font-mono text-[13px] text-fg-subtle">{detail}</span>
        </span>
        <span aria-hidden="true" className="font-mono text-[20px] leading-none">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      {children}
    </details>
  );
}
