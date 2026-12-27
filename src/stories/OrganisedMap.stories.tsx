import type { Meta, StoryObj } from "@storybook/react";
import { OrganisedMap } from "../components/ui/OrganisedMap";
import hosts from "../content/hosts.json";
import talks from "../content/talks.json";
import type { Host, Talk } from "../lib/content";
import { mapCities } from "../lib/organised-map";

const meta: Meta<typeof OrganisedMap> = {
  title: "UI/OrganisedMap",
  component: OrganisedMap,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof OrganisedMap>;

export const FromTheRecord: Story = {
  args: { cities: mapCities(talks as Talk[], hosts as Host[]), className: "max-w-[440px]" },
};
