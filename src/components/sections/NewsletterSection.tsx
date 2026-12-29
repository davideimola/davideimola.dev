import { AGENT_ON_GUARD } from "../../lib/agent-on-guard";
import { AgentOnGuardButton } from "../ui/AgentOnGuardButton";
import { Tape } from "../ui/Tape";

// The one newsletter block on the home page: a white card with its tape on
// the edge, the pitch on the left and the way to Substack on the right.
export function NewsletterSection() {
  return (
    <section className="max-w-[1136px] mx-auto px-4 sm:px-8 mt-12 md:mt-16">
      <div className="relative bg-surface border border-border px-[18px] pt-8 pb-6 md:p-14 lg:px-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-6 lg:gap-14 items-center">
        <Tape tilt={0} className="absolute -left-1.5 md:-left-2.5 -top-3.5">
          {AGENT_ON_GUARD.name}
        </Tape>
        <div className="flex flex-col gap-3 md:gap-3.5">
          <h2 className="m-0 font-sans font-bold text-fg text-[26px] md:text-[40px] leading-[1.05] tracking-[-0.04em]">
            {AGENT_ON_GUARD.pitch}
          </h2>
          <p className="m-0 font-sans text-[16px] md:text-[19px] leading-[1.55] text-fg-body">
            {AGENT_ON_GUARD.description}
          </p>
        </div>
        <div>
          <AgentOnGuardButton />
        </div>
      </div>
    </section>
  );
}
