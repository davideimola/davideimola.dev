import { AGENT_ON_GUARD } from "../../lib/agent-on-guard";
import { EVENTS, eventAttributes } from "../../lib/analytics";
import { ButtonLink } from "./Button";

/** The one way from the site to the newsletter: Substack's own subscribe page. */
export function AgentOnGuardButton() {
  return (
    <ButtonLink
      size="lg"
      href={AGENT_ON_GUARD.subscribeUrl}
      target="_blank"
      rel="noopener noreferrer"
      {...eventAttributes(EVENTS.newsletterVisit)}
    >
      Subscribe on Substack
    </ButtonLink>
  );
}
