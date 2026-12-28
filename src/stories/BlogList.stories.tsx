import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "storybook/test";
import { BlogList } from "../components/sections/BlogList";
import { topicCounts } from "../lib/blog-index";

const meta: Meta<typeof BlogList> = {
  title: "Sections/BlogList",
  component: BlogList,
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BlogList>;

const mockPosts = [
  {
    slug: "securing-secrets-in-the-gitops-era",
    title: "Securing Secrets in the GitOps Era",
    excerpt: "How to handle secrets safely in a GitOps workflow using Sealed Secrets and SOPS.",
    category: "Technical",
    tags: ["GitOps", "Kubernetes", "Security"],
    date: "2024-03-15",
    readingTime: "6 min read",
    content: "",
  },
  {
    slug: "ai-will-not-secure-your-codebase",
    title: "AI will not secure your codebase",
    excerpt: "Why AI tools are not a silver bullet for security and what you should do instead.",
    category: "Technical",
    tags: ["AI", "Security", "Git"],
    date: "2025-03-10",
    readingTime: "7 min read",
    content: "",
  },
  {
    slug: "2025-retrospective-2026-outlook",
    title: "2025 Retrospective & 2026 Outlook",
    excerpt: "Looking back at 2025 and what I want to focus on in 2026.",
    category: "Personal",
    tags: ["Retrospective", "Year Review", "Career"],
    date: "2025-12-31",
    readingTime: "8 min read",
    content: "",
  },
];

export const Default: Story = {
  args: {
    posts: mockPosts,
    topics: topicCounts(mockPosts),
    startHere: [{ post: mockPosts[0], why: "Where to begin." }],
  },
  parameters: {
    nextjs: { navigation: { query: {} } },
  },
};

const part = (number: number, slug: string | null, date: string) => ({
  number,
  title: `Part ${number}`,
  short: `What part ${number} is about`,
  date,
  slug,
});

export const WithSeriesInProgress: Story = {
  args: {
    ...Default.args,
    series: [
      {
        slug: "a-series",
        title: "A series in progress",
        parts: [
          part(1, mockPosts[0].slug, "2024-03-15"),
          part(2, mockPosts[1].slug, "2025-03-10"),
          part(3, null, "2027-01-14"),
          part(4, null, "2027-01-28"),
        ],
      },
    ],
  },
  parameters: {
    nextjs: { navigation: { query: {} } },
  },
  play: async ({ canvas }) => {
    // One line for the series: its parts are already on the page.
    await expect(canvas.getByRole("link", { name: "A series in progress" })).toBeVisible();
    await expect(canvas.getByText("2 of 4 out · next 14 Jan")).toBeVisible();
    // The latest post is the feature, not the first row of the archive too.
    const archive = within(canvas.getByRole("region", { name: "Archive" }));
    await expect(archive.queryByText(mockPosts[0].title)).toBeNull();
    await expect(archive.getByText(mockPosts[1].title)).toBeVisible();
  },
};

export const FilteredBySeries: Story = {
  args: WithSeriesInProgress.args,
  parameters: {
    nextjs: { navigation: { query: { series: "a-series" } } },
  },
  play: async ({ canvas }) => {
    const upcoming = within(canvas.getByRole("region", { name: "Still to come" }));
    await expect(upcoming.getAllByRole("listitem")).toHaveLength(2);
    await expect(upcoming.getByText("Part 3 of 4 · 14 Jan 2027")).toBeVisible();
  },
};

export const FilteredByTag: Story = {
  args: {
    posts: mockPosts,
    topics: topicCounts(mockPosts),
    startHere: [{ post: mockPosts[0], why: "Where to begin." }],
  },
  parameters: {
    nextjs: { navigation: { query: { tag: "security" } } },
  },
};

export const FilteredByTopic: Story = {
  args: {
    posts: mockPosts,
    topics: topicCounts(mockPosts),
    startHere: [{ post: mockPosts[0], why: "Where to begin." }],
  },
  parameters: {
    nextjs: { navigation: { query: { topic: "ai-security" } } },
  },
};

export const FilteredByCategory: Story = {
  args: {
    posts: mockPosts,
    topics: topicCounts(mockPosts),
    startHere: [{ post: mockPosts[0], why: "Where to begin." }],
  },
  parameters: {
    nextjs: { navigation: { query: { category: "Technical" } } },
  },
};

export const NoResults: Story = {
  args: {
    posts: mockPosts,
    topics: topicCounts(mockPosts),
    startHere: [{ post: mockPosts[0], why: "Where to begin." }],
  },
  parameters: {
    nextjs: { navigation: { query: { tag: "typescript" } } },
  },
};
