import type { Meta, StoryObj } from "@storybook/react";
import { CopyIconButton } from "../components/ui/CopyIconButton";

const meta: Meta<typeof CopyIconButton> = {
  title: "UI/CopyIconButton",
  component: CopyIconButton,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: { value: "hello@davideimola.dev", label: "Copy the email address" },
};

export default meta;
type Story = StoryObj<typeof CopyIconButton>;

export const Default: Story = {};
