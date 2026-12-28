"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useState } from "react";

interface CommandProps {
  children: string;
  /** Block background: `surface` on the page ground, `bg` (and tighter) inside a white block. */
  field?: "surface" | "bg";
}

const FIELDS = {
  surface: "bg-surface pl-5 pr-2 py-2 text-[14px]",
  bg: "bg-bg pl-4 pr-1 py-0.5 text-[13px]",
};

/** One shell command to run, with a button that copies it (never the prompt). */
export function Command({ children, field = "surface" }: CommandProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
    } catch {
      // Clipboard refused: the command is still there to select.
    }
  }

  const Icon = copied ? IconCheck : IconCopy;
  return (
    <div
      className={`flex items-center gap-3 border border-border font-mono leading-[1.6] text-fg ${FIELDS[field]}`}
    >
      <pre className="m-0 flex-1 min-w-0 py-2 whitespace-pre-wrap break-words">
        <span className="text-fg-subtle select-none" aria-hidden="true">
          ${" "}
        </span>
        {children}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy the command"
        className="shrink-0 size-11 inline-flex items-center justify-center text-fg-subtle hover:text-fg transition-colors duration-150 cursor-pointer"
      >
        <Icon size={18} stroke={1.75} aria-hidden="true" />
      </button>
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
    </div>
  );
}
