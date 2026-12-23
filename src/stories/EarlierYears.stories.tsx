import type { Meta, StoryObj } from "@storybook/react";
import { EarlierYears } from "../components/ui/EarlierYears";

const meta: Meta<typeof EarlierYears> = {
  title: "UI/EarlierYears",
  component: EarlierYears,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof EarlierYears>;

const row = (year: string, title: string) => (
  <div key={title} className="grid grid-cols-[72px_1fr] gap-x-5 py-2.5 border-b border-border">
    <span className="font-sans font-bold text-[17px] text-fg">{year}</span>
    <span className="font-sans text-[16px] text-fg">{title}</span>
  </div>
);

/** Two recent years in view, three older ones behind the button. */
export const Default: Story = {
  render: () => (
    <div className="max-w-[720px]">
      {row("2026", "Open Source Day")}
      {row("2025", "TDD - Test-Driven Development")}
      <EarlierYears count={3} from="2022" to="2024">
        {row("2024", "Dev/DevRel nel 2024")}
        {row("2023", "Open Source Day")}
        {row("2022", "The first meetup")}
      </EarlierYears>
    </div>
  ),
};

/** A single year behind the button reads as that year, not a span. */
export const OneYear: Story = {
  render: () => (
    <div className="max-w-[720px]">
      {row("2026", "Open Source Day")}
      <EarlierYears count={1} from="2024" to="2024">
        {row("2024", "Dev/DevRel nel 2024")}
      </EarlierYears>
    </div>
  ),
};

/** Nothing older: nothing renders. */
export const Empty: Story = {
  args: { count: 0, from: "", to: "", children: null },
};
