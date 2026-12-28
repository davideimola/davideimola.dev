import { CopyIconButton } from "./CopyIconButton";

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
      <CopyIconButton value={children} label="Copy the command" />
    </div>
  );
}
