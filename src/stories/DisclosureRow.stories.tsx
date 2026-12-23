import type { Meta, StoryObj } from "@storybook/react";
import { DisclosureRow } from "../components/ui/DisclosureRow";

const meta: Meta<typeof DisclosureRow> = {
  title: "UI/DisclosureRow",
  component: DisclosureRow,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DisclosureRow>;

const row = (year: string, title: string) => (
  <div
    key={title + year}
    className="grid grid-cols-[72px_1fr] gap-x-5 py-2.5 border-b border-border"
  >
    <span className="font-sans font-bold text-[17px] text-fg">{year}</span>
    <span className="font-sans text-[16px] text-fg">{title}</span>
  </div>
);

/** The older years of a list, then another collection: two rows of the same list. */
export const Default: Story = {
  render: () => (
    <div className="max-w-[720px]">
      {row("2026", "Open Source Day")}
      {row("2025", "TDD - Test-Driven Development")}
      <DisclosureRow label="Earlier years" detail="2 more, 2023 to 2024">
        {row("2024", "Dev/DevRel nel 2024")}
        {row("2023", "Open Source Day")}
      </DisclosureRow>
      <DisclosureRow label="Interviews and streams" detail="1">
        {row("2024", "A podcast")}
      </DisclosureRow>
    </div>
  ),
};
