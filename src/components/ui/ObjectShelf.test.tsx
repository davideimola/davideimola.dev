import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ObjectShelf } from "./ObjectShelf";

const drawing = (d: string) => ({ strokes: [{ tone: "ink" as const, d }], fills: [] });
const items = [
  {
    thing: "laptop" as const,
    label: "Work",
    title: "Work",
    text: "The job.",
    drawing: drawing("M0 0L1 1"),
  },
  {
    thing: "d20" as const,
    label: "D&D",
    title: "Tabletop",
    text: "The dice.",
    drawing: drawing("M2 2L3 3"),
  },
];

beforeAll(() => {
  // Never in view: this is the drawing alone, as without WebGL.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    }
  );
});

describe("ObjectShelf", () => {
  it("shows nothing picked, then says what the picked thing is and turns only that one red", () => {
    const { container } = render(<ObjectShelf items={items} />);
    const reds = () => container.querySelectorAll("svg .stroke-accent").length;
    expect(reds()).toBe(0);

    const dice = screen.getByRole("button", { name: "D&D" });
    fireEvent.click(dice);
    expect(dice).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Work" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("The dice.").className).not.toContain("invisible");
    expect(screen.getByText("The job.").className).toContain("invisible");
    expect(reds()).toBe(1);
  });
});
