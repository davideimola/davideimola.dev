import { AGENT_ON_GUARD } from "../../lib/agent-on-guard";
import { AgentOnGuardButton } from "./AgentOnGuardButton";
import { Tape } from "./Tape";

interface SubscribeCTAProps {
  className?: string;
}

/**
 * The way to Agent on Guard at the end of an archived issue: the same white card as the home
 * NewsletterSection, with its tape on the edge, at the width of a reading column.
 */
export function SubscribeCTA({ className = "" }: SubscribeCTAProps) {
  return (
    <section
      className={`relative bg-surface border border-border px-[18px] pt-8 pb-6 sm:px-8 sm:pt-10 sm:pb-8 ${className}`}
    >
      <Tape tilt={1} className="absolute -left-1.5 sm:-left-2.5 -top-3.5">
        {AGENT_ON_GUARD.name}
      </Tape>
      <h2 className="m-0 font-sans font-bold text-fg text-[24px] sm:text-[30px] leading-[1.1] tracking-[-0.035em]">
        {AGENT_ON_GUARD.pitch}
      </h2>
      <p className="mt-2.5 mb-5 font-sans text-[16px] sm:text-[18px] leading-[1.55] text-fg-body">
        {AGENT_ON_GUARD.description}
      </p>
      <AgentOnGuardButton />
    </section>
  );
}
