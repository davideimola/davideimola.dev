import type { Meta, StoryObj } from "@storybook/react";
import { PostComments } from "../components/ui/PostComments";

const meta: Meta<typeof PostComments> = {
  title: "UI/PostComments",
  component: PostComments,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PostComments>;

// A local image: Storybook has no dev.to avatars to fetch.
const avatar = "/images/davide-about-profile.webp";

const people = ["paulprogrammer", "ada", "chen", "kling"].map((username, i) => ({
  name: ["Paul Williams", "Ada Rossi", "chenwinny", "Kling4 AI"][i],
  username,
  avatar,
}));

export const Open: Story = {
  args: {
    discussion: {
      state: "open",
      url: "https://dev.to/playfulprogramming/two-doors-out-of-your-agent",
      reactions: 13,
      comments: 33,
      people,
      quote: {
        url: "https://dev.to/chenwinny/comment/a",
        createdAt: "2026-12-08T10:00:00Z",
        text: "The gap I would close first is the DNS one you leave open at the end.",
        author: people[2],
      },
    },
  },
};

export const ReactionsOnly: Story = {
  args: {
    discussion: {
      state: "open",
      url: "https://dev.to/playfulprogramming/introducing-argus",
      reactions: 3,
      comments: 0,
      people: [],
      quote: null,
    },
  },
};

export const Pending: Story = {
  args: { discussion: { state: "pending", opensOn: "2026-12-18" } },
};

// Giscus is not configured in Storybook (no NEXT_PUBLIC_GISCUS_* env), so
// only the dev.to part renders here; on the site "Leave yours here" follows it.
