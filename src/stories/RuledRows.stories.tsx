import type { Meta, StoryObj } from "@storybook/react";
import { RuledRows } from "../components/ui/RuledRows";

const meta: Meta<typeof RuledRows> = {
  title: "UI/RuledRows",
  component: RuledRows,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof RuledRows>;

export const Default: Story = {
  args: {
    rows: [
      { label: "Type", body: "Schibsted Grotesk for the titles and the reading." },
      {
        label: "Code",
        body: (
          <>
            <p>
              The <a href="https://github.com/davideimola/davideimola.dev">source is public</a>.
            </p>
            <p>A row can hold more than one paragraph.</p>
          </>
        ),
      },
    ],
  },
};
