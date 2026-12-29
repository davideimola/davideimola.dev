import type { Metadata } from "next";
import {
  BuildingSection,
  HeroSection,
  NewsletterSection,
  TalksEventsSection,
  WritingSection,
} from "../../components/sections";
import { JsonLd } from "../../components/ui/JsonLd";
import { pageAlternates } from "../../lib/alternates";
import { seriesInProgress } from "../../lib/blog-index";
import {
  getAllHosts,
  getAllPosts,
  getAllProjects,
  getAllTalks,
  getPostBySlug,
} from "../../lib/content";
import { loadDrawableCover } from "../../lib/cover-files";
import { formatDayMonthYear } from "../../lib/dates";
import {
  type DaySide,
  pickBuildingProject,
  pickDays,
  pickLatestPosts,
  pickSpokenAt,
} from "../../lib/home-cards";
import { PERSON_SCHEMA } from "../../lib/schema";
import { getAllSeries } from "../../lib/series";
import { legendHosts, sharingStats } from "../../lib/sharing";
import { TOPICS, topicOf } from "../../lib/topics";

const LATEST_POSTS = 4;

// Title, description and card are the root layout's.
export const metadata: Metadata = { alternates: pageAlternates("/") };

// Hourly: when a day passes the next one takes its poster on its own, without a
// deploy.
export const revalidate = 3600;

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Davide Imola",
  url: "https://davideimola.dev",
  description:
    "Tech Lead at RedCarbon, building AI agents for cybersecurity. Conference speaker on AI, security, and Go.",
};

const slugsOf = ({ lead, before }: DaySide) => [lead, ...before].flatMap((d) => d?.slug ?? []);

// The home answers in order: who I am (HERO), what I build, which is what the
// headline claims (BUILDING), what I write (WRITING), the stages I speak on
// and the rooms I run for others (TALKS & EVENTS), then one way to keep in touch
// (NEWSLETTER).
export default function HomePage() {
  const posts = getAllPosts();
  const projects = getAllProjects();
  const talks = getAllTalks();
  const hosts = getAllHosts();
  const today = new Date();

  const building = pickBuildingProject(projects);
  const cover = building?.post && getPostBySlug(building.post)?.heroImage;
  const drawing = cover ? loadDrawableCover(cover) : null;
  // BUILDING is written about Argus and draws it: a new flagship needs its own.
  if (building?.slug !== "argus" || !drawing)
    throw new Error("Home: BUILDING tells Argus, which is not the flagship or has no cover.");
  const buildingHref = building.github ?? building.url;
  const others = projects.filter(
    (p) => p !== building && p.status === "active" && (p.group === "open" || p.group === "personal")
  );

  const stats = sharingStats(talks);
  const days = pickDays(talks, hosts, today);
  const community = legendHosts(hosts).find((h) => h.to === undefined);

  return (
    <>
      <JsonLd data={PERSON_SCHEMA} />
      <JsonLd data={WEBSITE_SCHEMA} />
      {/* clip, not hidden: the pile of covers peels over its box's edge */}
      <div className="overflow-x-clip">
        <HeroSection
          flagship={
            buildingHref ? { slug: building.slug, title: building.title, href: buildingHref } : null
          }
        />
        <BuildingSection
          argus={building}
          drawing={{ ...drawing, alt: "A peacock's fan of five eyes, the one in the middle red" }}
          others={others}
        />
        <WritingSection
          total={posts.length}
          series={seriesInProgress(getAllSeries())}
          posts={pickLatestPosts(posts, topicOf, LATEST_POSTS).map((p) => ({
            slug: p.slug,
            title: p.title,
            cover: p.heroImage ?? "",
            meta: [
              formatDayMonthYear(p.date),
              TOPICS.find((t) => t.slug === topicOf(p))?.label,
              p.readingTime.replace(" read", ""),
            ].join(" · "),
          }))}
        />
        <TalksEventsSection
          onStage={stats.onStage}
          stage={days.stage}
          spokenAt={pickSpokenAt(talks, today, slugsOf(days.stage))}
          organised={days.organised}
          events={stats.organised}
          since={stats.since}
          now={community ? { name: community.name, join: community.link } : null}
        />
        <NewsletterSection />
      </div>
    </>
  );
}
