import type { Meta, StoryObj } from "@storybook/react";
import { BuildingSection } from "../components/sections/BuildingSection";
import { HeroSection } from "../components/sections/HeroSection";
import { NewsletterSection } from "../components/sections/NewsletterSection";
import { TalksEventsSection } from "../components/sections/TalksEventsSection";
import { WritingSection } from "../components/sections/WritingSection";
import { coverSvg } from "../drawings/cover-svg";
import { COVERS } from "../drawings/covers";
import type { Project } from "../lib/content";
import type { Day } from "../lib/home-cards";

const meta: Meta = {
  title: "Sections/Home",
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const project = (slug: string, title: string, extra: Partial<Project> = {}): Project => ({
  slug,
  title,
  status: "active",
  period: "2026–present",
  featured: false,
  tags: [],
  description: "",
  ...extra,
});

export const Hero: Story = {
  render: () => <HeroSection flagship={{ slug: "argus", title: "Argus", href: "#" }} />,
};

export const Writing: Story = {
  render: () => (
    <WritingSection
      total={17}
      posts={[
        {
          slug: "ai-agent-sessions-data-store",
          title: "AI Agent Sessions Are a Data Store Nobody Designed",
          cover: "/images/blog/ai-agent-sessions-data-store/cover.svg",
          meta: "14 Oct 2026 · AI and security · 12 min",
        },
        {
          slug: "i-built-a-tool-i-dont-use",
          title: "I Built a Tool I Don't Use",
          cover: "/images/blog/i-built-a-tool-i-dont-use/cover.svg",
          meta: "8 Jul 2026 · Engineering and Go · 7 min",
        },
      ]}
    />
  ),
};

const argus = project("argus", "Argus", {
  flagship: true,
  github: "https://github.com/argusappsec/argus",
  post: "introducing-argus",
  quickstart: "docker run -it ghcr.io/argusappsec/argus",
});

const others = [
  project("agent-skills", "Agent Skills", { url: "/skills", tagline: "Security checks" }),
  project("tsundoku", "tsundoku", { github: "#", tagline: "My reading library, over MCP" }),
  project("bindex", "bindex", { tagline: "My Pokémon card collection" }),
];

export const Building: Story = {
  render: () => (
    <BuildingSection
      argus={argus}
      drawing={{
        light: coverSvg(COVERS["blog/introducing-argus"]),
        dark: null,
        alt: "A peacock's fan of five eyes, the one in the middle red",
      }}
      others={others}
    />
  ),
};

const day = (slug: string, date: string, title: string, meta: string): Day => ({
  slug,
  date,
  title,
  meta,
});
const talksGiven = [
  day("rjs", "2026-11-19", "AI Won't Design Your System. You Have To.", "reactjsday · Verona"),
  day("golab", "2026-11-01", "Securing Go for Production", "GoLab · Bologna"),
  day("ctc", "2026-09-26", "Il security engineer che già AI", "ComeToCode · Pignola"),
];
const eventsRun = [
  day("hack", "2026-06-27", "AI for Security Hackathon", "Hackathon · Turin"),
  day("osd", "2026-04-25", "Open Source Day", "Conference · Florence"),
  day("mollie", "2026-01-28", "SH meets Mollie", "Meetup · Milan"),
];

const talksEvents = {
  onStage: 12,
  stage: {
    lead: day("aip", "2027-02-05", "AI Playground", "Master of Ceremonies · Vicenza"),
    isNext: true,
    before: talksGiven,
  },
  spokenAt: ["WeAreDevelopers World Congress", "KCD Italy"],
  organised: {
    // Only the month is public.
    lead: day("organising", "2027-02", "Verona Devs, first meetup", "Verona"),
    isNext: true,
    before: eventsRun,
  },
  events: 15,
  since: 2023,
  now: { name: "Verona Devs", join: { label: "Join on Telegram", href: "#" } },
};

export const TalksEvents: Story = {
  render: () => <TalksEventsSection {...talksEvents} />,
};

// Nothing scheduled on either side: the latest day takes the poster.
export const BetweenDates: Story = {
  render: () => (
    <TalksEventsSection
      {...talksEvents}
      stage={{ lead: talksGiven[0], isNext: false, before: talksGiven.slice(1) }}
      organised={{ lead: eventsRun[0], isNext: false, before: eventsRun.slice(1) }}
    />
  ),
};

export const Newsletter: Story = {
  render: () => <NewsletterSection />,
};
