import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CONTENT_DIR, readContentJson } from "./content-json";
import { readingTimeLabel } from "./reading-time";
import { isFeedbackOpen, type TalkFeedback } from "./talk-feedback";

// ── Types ──────────────────────────────────────────────────────────────────

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string; // mapped from publishDate
  readingTime: string;
  draft?: boolean;
  heroImage?: string;
  heroImageAlt?: string;
  /** Editorial topic for the blog and the home WRITING block; see src/lib/topics.ts. */
  topic?: string;
  /** `false` keeps the post off dev.to (ADR-0007). */
  syndicate?: boolean;
  /** The four dev.to tags, when the post's own tags would not pick them well. */
  devtoTags?: string[];
  content: string;
}

export interface TalkSession {
  title: string;
  format: "Talk" | "Workshop" | "Interview" | "Panel" | "Lightning Talk";
  abstract?: string; // short, 1–2 sentences — rendered as a collapsible row
  coSpeaker?: string;
  slides?: string;
  video?: string;
}

export interface Talk {
  slug: string;
  event: string;
  type: "Conference" | "Meetup" | "Hackathon" | "Podcast/Stream";
  date: string;
  eventDateRange?: string;
  location: string;
  organizer?: boolean;
  /**
   * Who an organised event belongs to: a project slug ("schrodinger-hat") or
   * an employer ("redcarbon"). The home COMMUNITY block lists only the events
   * of the association it names.
   */
  host?: string;
  mc?: boolean;
  session?: TalkSession;
  /**
   * Where the audience rates this session, and for how long. Set it once when
   * the talk is added: the rating blocks appear and disappear on their own.
   */
  feedback?: TalkFeedback;
  tags: string[];
}

/**
 * The organisation an organised event was run for (CONTEXT.md, "Host"). The
 * period is Davide's time organising under it, not the organisation's life:
 * no `to` means he still does.
 */
export interface Host {
  /** What `Talk.host` names. */
  slug: string;
  name: string;
  /** Employers are Hosts too, but only communities make the /sharing legend. */
  kind: "community" | "employer";
  /** His role there: "Co-founder", "Organiser". */
  role: string;
  from: number;
  to?: number;
  /** One sentence on what it is or was: every community has one, for the legend. */
  lead?: string;
  link?: { label: string; href: string };
  /** Where a local community meets: the red city on the /sharing map while it is active. */
  city?: string;
  /**
   * What comes next before it has a date, with its month (YYYY-MM) once that
   * is public; once dated it is a talk instead.
   */
  upcoming?: { title: string; city: string; month?: string };
}

export interface Project {
  slug: string;
  title: string;
  role?: string; // e.g. "Tech Lead" — shown when the project is a workplace, not something you built
  status: "active" | "coming-soon" | "archived";
  url?: string;
  github?: string;
  period: string;
  featured: boolean;
  /** Why it exists, the grouping on /projects. */
  group?: "open" | "work" | "personal" | "community";
  /** The one project /projects leads with, and the home BUILDING card prefers. */
  flagship?: boolean;
  /** The project this one belongs to: Open Source Day is Schrodinger Hat's. */
  partOf?: string;
  /** Three short facts /projects lists under the flagship. */
  highlights?: string[];
  /** A one-line way to try it, shown under the flagship. */
  quickstart?: string;
  /** Slug of the post that introduces it. */
  post?: string;
  tags: string[];
  /** A few words for the home BUILDING row; the tags stand in when it is missing. */
  tagline?: string;
  description: string;
}

export interface OssContribution {
  name: string;
  description: string;
  github: string;
  url?: string;
  tags: string[];
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

// ── Blog ──────────────────────────────────────────────────────────────────

const BLOG_DIR = path.join(CONTENT_DIR, "blog");

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractToc(content: string): TocItem[] {
  const toc: TocItem[] = [];
  for (const line of content.split("\n")) {
    const h2 = line.match(/^## (.+)$/);
    const h3 = line.match(/^### (.+)$/);
    if (h2) {
      const text = h2[1].replace(/[*_`[\]]/g, "").trim();
      toc.push({ id: slugify(text), text, level: 2 });
    } else if (h3) {
      const text = h3[1].replace(/[*_`[\]]/g, "").trim();
      toc.push({ id: slugify(text), text, level: 3 });
    }
  }
  return toc;
}

function parsePost(slug: string): BlogPost {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title,
    excerpt: data.excerpt ?? "",
    category: data.category ?? "General",
    tags: data.tags ?? [],
    // An unquoted YAML date arrives as a Date: keep it the same YYYY-MM-DD string.
    date:
      data.publishDate instanceof Date
        ? data.publishDate.toISOString().slice(0, 10)
        : data.publishDate,
    readingTime: readingTimeLabel(content),
    draft: data.draft ?? false,
    heroImage: data.heroImage,
    heroImageAlt: data.heroImageAlt,
    topic: data.topic,
    syndicate: data.syndicate ?? true,
    devtoTags: data.devtoTags,
    content,
  };
}

/** Today's date in Rome as YYYY-MM-DD, the calendar the publish dates are written in. */
export function romeToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(now);
}

/**
 * Whether a post is on the site. Development shows every post; production
 * hides drafts and every post whose publishDate is still ahead, so a post
 * merged early goes live on its date. Every page and feed that lists posts
 * revalidates hourly, so the post appears within the hour after midnight in
 * Rome with no deploy.
 */
export function isPublished(post: BlogPost, now: Date = new Date()): boolean {
  if (process.env.NODE_ENV === "development") return true;
  return !post.draft && post.date <= romeToday(now);
}

export function getAllPosts(): BlogPost[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parsePost(f.replace(".mdx", "")))
    .filter((p) => isPublished(p))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const post = parsePost(slug);
  return isPublished(post) ? post : null;
}

export function getRecentPosts(count = 3): BlogPost[] {
  return getAllPosts().slice(0, count);
}

export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const all = getAllPosts();
  const current = all.find((p) => p.slug === slug);
  if (!current) return [];

  return all
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const sharedTags = p.tags.filter((t) => current.tags.includes(t)).length;
      const sameCategory = p.category === current.category ? 1 : 0;
      return { post: p, score: sharedTags * 2 + sameCategory };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ post }) => post);
}

export function getPrevNextPosts(slug: string): { prev: BlogPost | null; next: BlogPost | null } {
  const all = getAllPosts(); // sorted newest first
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: all[idx + 1] ?? null, // older
    next: all[idx - 1] ?? null, // newer
  };
}

// ── Talks ─────────────────────────────────────────────────────────────────

function loadTalks(): Talk[] {
  return readContentJson<Talk[]>("talks.json");
}

export function getRecentTalks(count = 3): Talk[] {
  return loadTalks()
    .filter((t) => !!t.session)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export function getAllTalks(): Talk[] {
  return loadTalks().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Future engagements, soonest first — drives the forward-looking "Upcoming" modules.
export function getUpcomingTalks(): Talk[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return loadTalks()
    .filter((t) => new Date(t.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

// Talks whose rating link is live today, soonest first. Drives every "rate
// this talk" surface, so none of them has a date rule of its own.
export function getFeedbackOpenTalks(now: Date = new Date()): Talk[] {
  return loadTalks()
    .filter((t) => isFeedbackOpen(t, now))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

// ── Hosts ─────────────────────────────────────────────────────────────────

export function getAllHosts(): Host[] {
  return readContentJson<Host[]>("hosts.json");
}

// ── Projects ──────────────────────────────────────────────────────────────

function loadProjects(): Project[] {
  return readContentJson<Project[]>("projects.json");
}

export function getAllProjects(): Project[] {
  const order = { active: 0, "coming-soon": 1, archived: 2 };
  return loadProjects().sort((a, b) => order[a.status] - order[b.status]);
}

export function getFeaturedProjects(): Project[] {
  return loadProjects().filter((p) => p.featured);
}

// ── OSS Contributions ─────────────────────────────────────────────────────

export function getOssContributions(): OssContribution[] {
  return readContentJson<OssContribution[]>("oss-contributions.json");
}
