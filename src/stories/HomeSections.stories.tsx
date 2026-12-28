import type { Meta, StoryObj } from "@storybook/react";
import { BuildAndStageSection } from "../components/sections/BuildAndStageSection";
import { HeroSection } from "../components/sections/HeroSection";
import { NewsletterSection } from "../components/sections/NewsletterSection";
import { WritingSection } from "../components/sections/WritingSection";
import type { Project, Talk } from "../lib/content";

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

const talk = (
  slug: string,
  date: string,
  event: string,
  title: string,
  location: string
): Talk => ({
  slug,
  event,
  type: "Conference",
  date,
  location,
  tags: [],
  session: { title, format: "Talk" },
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

const projects = [
  project("argus", "Argus", { flagship: true, tagline: "AI security review agent · Go" }),
  project("agent-skills", "Agent Skills", { url: "/skills", tagline: "Security checks" }),
  project("tsundoku", "tsundoku", { tags: ["Next.js", "MCP"] }),
];

const stage = (upcoming: boolean[]) =>
  [
    talk(
      "golab",
      "2026-11-01",
      "GoLab 2026",
      "Securing Go for Production: Best Practices, Supply Chain, Testing",
      "Bologna, Italy"
    ),
    talk(
      "reactjsday",
      "2026-11-19",
      "reactjsday 2026",
      "AI Won't Design Your System. You Have To.",
      "Verona, Italy"
    ),
    talk(
      "ctc",
      "2026-09-26",
      "ComeToCode 2026",
      "Il security engineer che già AI",
      "Pignola, Italy"
    ),
  ].map((t, i) => ({ talk: t, upcoming: upcoming[i] }));

export const BuildAndStage: Story = {
  render: () => <BuildAndStageSection projects={projects} stage={stage([true, true, false])} />,
};

// Nothing scheduled: the same rows, all from the archive.
export const BetweenTalks: Story = {
  render: () => <BuildAndStageSection projects={projects} stage={stage([false, false, false])} />,
};

export const Newsletter: Story = {
  render: () => <NewsletterSection />,
};
