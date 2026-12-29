import { AGENT_ON_GUARD } from "./agent-on-guard";
import { getAllPosts, getAllProjects, getAllTalks } from "./content";

export interface SearchItem {
  id: string;
  type: "post" | "talk" | "project" | "page";
  title: string;
  description: string;
  href: string;
  meta?: string;
}

const STATIC_PAGES: SearchItem[] = [
  { id: "page-home", type: "page", title: "Home", description: "davideimola.dev", href: "/" },
  {
    id: "page-about",
    type: "page",
    title: "About",
    description: "Who I am, what I do, and how I got here.",
    href: "/about",
  },
  {
    id: "page-cv",
    type: "page",
    title: "CV",
    description: "The full professional history: employment, freelance work, and community work.",
    href: "/cv",
  },
  {
    id: "page-now",
    type: "page",
    title: "Now",
    description: "What I'm working on and thinking about right now.",
    href: "/now",
  },
  {
    id: "page-ai-security",
    type: "page",
    title: "AI security",
    description:
      "Where to start on securing AI agents: the argument, the series, the tools, the talks.",
    href: "/ai-security",
  },
  {
    id: "page-uses",
    type: "page",
    title: "Uses",
    description: "Hardware, software, and tools I use daily.",
    href: "/uses",
  },
  {
    id: "page-sharing",
    type: "page",
    title: "Talks & events",
    description: "Talks, workshops, and events on AI, security, Go, and open source.",
    href: "/sharing",
  },
  {
    id: "page-blog",
    type: "page",
    title: "Writing",
    description: "Articles on engineering, security, and open source.",
    href: "/blog",
  },
  {
    id: "page-projects",
    type: "page",
    title: "Built",
    description: "Open source tools and side projects.",
    href: "/projects",
  },
  {
    id: "page-newsletter",
    type: "page",
    title: `${AGENT_ON_GUARD.name} (newsletter)`,
    description: AGENT_ON_GUARD.pitch,
    href: AGENT_ON_GUARD.url,
  },
  {
    id: "page-contact",
    type: "page",
    title: "Contact",
    description: "Send me a message or find me online.",
    href: "/contact",
  },
  {
    id: "page-links",
    type: "page",
    title: "Links",
    description: "Profiles, projects, and communities, all in one page.",
    href: "/links",
  },
  {
    id: "page-privacy",
    type: "page",
    title: "Privacy",
    description: "Privacy policy for davideimola.dev.",
    href: "/privacy",
  },
];

export function buildSearchIndex(): SearchItem[] {
  const posts: SearchItem[] = getAllPosts().map((p) => ({
    id: `post-${p.slug}`,
    type: "post",
    title: p.title,
    description: p.excerpt,
    href: `/blog/${p.slug}`,
    meta: p.category,
  }));

  const talks: SearchItem[] = getAllTalks()
    .filter((t) => !!t.session)
    .map((t) => ({
      id: `talk-${t.slug}`,
      type: "talk",
      title: t.session?.title as string,
      description: t.event,
      // Rows on /sharing carry id={slug}, so the result lands on the talk.
      href: `/sharing#${t.slug}`,
      meta: new Date(t.date).getFullYear().toString(),
    }));

  const projects: SearchItem[] = getAllProjects().map((p) => ({
    id: `project-${p.slug}`,
    type: "project",
    title: p.title,
    description: p.description,
    // /projects lists only what Davide builds; the community lives on /sharing.
    href: p.url ?? p.github ?? (p.group === "community" ? "/sharing#organising" : "/projects"),
    meta: p.status,
  }));

  return [...STATIC_PAGES, ...posts, ...talks, ...projects];
}
