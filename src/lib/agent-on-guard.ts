// Agent on Guard, Davide's newsletter on AI and security. It lives on Substack,
// with its own list and archive (ADR-0011): the site only points at it.
// Import-free, so any component can read it.
export const AGENT_ON_GUARD = {
  name: "Agent on Guard",
  url: "https://agentonguard.substack.com",
  subscribeUrl: "https://agentonguard.substack.com/subscribe",
  pitch: "How AI is changing security, and how to secure AI.",
  description:
    "My newsletter on Substack. One topic at a time, about once a month, from someone who builds security agents.",
} as const;
