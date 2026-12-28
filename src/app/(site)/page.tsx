import {
  BuildAndStageSection,
  HeroSection,
  NewsletterSection,
  WritingSection,
} from "../../components/sections";
import { JsonLd } from "../../components/ui/JsonLd";
import { getAllPosts, getAllProjects, getAllTalks } from "../../lib/content";
import { formatDayMonthYear } from "../../lib/dates";
import { pickBuildingProject, pickLatestPosts, pickStageTalks } from "../../lib/home-cards";
import { PERSON_SCHEMA } from "../../lib/schema";
import { TOPICS, topicOf } from "../../lib/topics";

// How many rows each block lists, always that many.
const LATEST_POSTS = 4;
const BUILDING_ROWS = 4;
const STAGE_ROWS = 3;

// Hourly: ON STAGE moves a talk from Next to the past on its own when its day
// passes, without a deploy.
export const revalidate = 3600;

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Davide Imola",
  url: "https://davideimola.dev",
  description:
    "Tech Lead at RedCarbon, building AI agents for cybersecurity. Conference speaker on AI, security, and Go.",
};

// The home answers three questions in order: who I am (HERO), what I write
// (WRITING), what I build and where I say it out loud (BUILDING, ON STAGE), then
// one way to keep in touch (NEWSLETTER).
export default function HomePage() {
  const posts = getAllPosts();
  const projects = getAllProjects();

  const building = pickBuildingProject(projects);
  if (!building) throw new Error("Home: no active project to show under Building.");
  const buildingHref = building.github ?? building.url;
  const others = projects.filter(
    (p) => p !== building && p.status === "active" && (p.group === "open" || p.group === "personal")
  );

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
        <WritingSection
          total={posts.length}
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
        <BuildAndStageSection
          projects={[building, ...others].slice(0, BUILDING_ROWS)}
          stage={pickStageTalks(getAllTalks(), new Date(), STAGE_ROWS)}
        />
        <NewsletterSection />
      </div>
    </>
  );
}
