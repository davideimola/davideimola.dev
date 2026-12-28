import type { Meta, StoryObj } from "@storybook/react";
import { Command } from "../components/ui/Command";

const meta: Meta<typeof Command> = {
  title: "UI/Command",
  component: Command,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: { children: "npx skills add davideimola/appsec-skills" },
};

export default meta;
type Story = StoryObj<typeof Command>;

export const Default: Story = {};
export const InsideABlock: Story = { args: { field: "bg" } };
