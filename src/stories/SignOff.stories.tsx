import type { Meta, StoryObj } from "@storybook/react";
import { SignOff } from "../components/ui/SignOff";

const meta: Meta<typeof SignOff> = {
  title: "UI/SignOff",
  component: SignOff,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SignOff>;

export const Default: Story = {};
