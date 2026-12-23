import type { ReactNode } from "react";

// The older part of a dated list (docs/design-system.md, "Usability"): the
// recent years stay in view and the rest waits behind one button that says
// what it holds, opening on the same page, in place, so nothing scrolls
// away. Not numbered pages: a reader looking for 2023 would lose 2026 to
// find it. A native <details>, so it works without JavaScript and prints
// open like any other disclosure.

interface EarlierYearsProps {
  /** How many entries wait behind the button. */
  count: number;
  /** The oldest and newest year behind it, e.g. "2022" and "2024". */
  from: string;
  to: string;
  children: ReactNode;
}

export function EarlierYears({ count, from, to, children }: EarlierYearsProps) {
  if (count === 0) return null;
  const span = from === to ? from : `${from} to ${to}`;
  return (
    <details className="group">
      <summary className="mt-[22px] cursor-pointer list-none font-sans font-semibold text-[16px] text-fg group-open:hidden">
        <span className="border-b border-fg pb-0.5 hover:text-accent hover:border-accent">
          Show earlier years
        </span>
        <span className="ml-2.5 font-mono font-normal text-[13px] text-fg-subtle">
          {count} more, {span}
        </span>
      </summary>
      {children}
    </details>
  );
}
