import type { Meta, StoryObj } from "@storybook/react";
import { SubscribeCTA } from "../components/ui/SubscribeCTA";

const meta: Meta<typeof SubscribeCTA> = {
  title: "UI/SubscribeCTA",
  component: SubscribeCTA,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SubscribeCTA>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[520px] max-w-full">
      <SubscribeCTA {...args} />
    </div>
  ),
};
