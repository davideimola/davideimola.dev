import type { Meta, StoryObj } from "@storybook/react";
import { PostReactions } from "../components/ui/PostReactions";

const meta: Meta<typeof PostReactions> = {
  title: "UI/PostReactions",
  component: PostReactions,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  args: {
    slug: "two-doors-out-of-your-agent",
    title: "Assume the injection succeeds: two doors out of your agent",
  },
};

export default meta;
type Story = StoryObj<typeof PostReactions>;

// A local image: Storybook has no dev.to avatars to fetch.
const avatar = "/images/davide-about-profile.webp";

export const Open: Story = {
  args: {
    discussion: {
      state: "open",
      url: "https://dev.to/playfulprogramming/two-doors-out-of-your-agent",
      reactions: 13,
      comments: 33,
      latest: [
        {
          id: "a",
          url: "https://dev.to/paulprogrammer/comment/a",
          createdAt: "2026-12-06T20:10:23Z",
          excerpt:
            "Allowing agents unbounded egress is always risky, and your approach is solid. It mirrors what I do with a sidecar proxy that only lets the agent reach an allowlist…",
          author: { name: "Paul Williams", username: "paulprogrammer", avatar },
        },
        {
          id: "b",
          url: "https://dev.to/ada/comment/b",
          createdAt: "2026-12-05T09:00:00Z",
          excerpt: "How do you handle tools that need to call arbitrary URLs, like a fetch tool?",
          author: { name: "Ada Rossi", username: "ada", avatar },
        },
      ],
    },
  },
};

export const NoCommentsYet: Story = {
  args: {
    discussion: {
      state: "open",
      url: "https://dev.to/playfulprogramming/two-doors-out-of-your-agent",
      reactions: 1,
      comments: 0,
      latest: [],
    },
  },
};

export const Pending: Story = {
  args: { discussion: { state: "pending", opensOn: "2026-12-18" } },
};

export const ShareOnly: Story = {
  args: { discussion: null },
};
