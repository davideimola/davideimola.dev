import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DeskTour } from "../components/sections/DeskTour";
import { drawDesk } from "../drawings/desk";
import { HARDWARE } from "../lib/uses";

const meta: Meta<typeof DeskTour> = {
  title: "Sections/DeskTour",
  component: DeskTour,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof DeskTour>;

export const Default: Story = {
  args: { parts: drawDesk(), items: HARDWARE },
  render: (args) => (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pb-20">
      <DeskTour {...args} />
    </div>
  ),
};
