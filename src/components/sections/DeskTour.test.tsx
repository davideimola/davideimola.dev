import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { drawDesk } from "../../drawings/desk";
import { HARDWARE } from "../../lib/uses";
import { DeskTour } from "./DeskTour";

const parts = drawDesk();
const keyboard = HARDWARE.find((h) => h.thing === "keyboard")?.name ?? "";

it("paints the thing whose row is pointed at, and lets it go", () => {
  const { container } = render(<DeskTour parts={parts} items={HARDWARE} />);
  const red = () => container.querySelectorAll("svg .fill-accent").length;
  const row = screen.getByText(keyboard).closest("li") as HTMLElement;
  expect(red()).toBe(0);
  fireEvent.pointerEnter(row, { pointerType: "mouse" });
  expect(red()).toBeGreaterThan(0);
  expect(screen.getByText(keyboard)).toHaveClass("text-accent");
  fireEvent.pointerLeave(row);
  expect(red()).toBe(0);
});

it("goes to the row of the thing clicked on the desk", () => {
  window.matchMedia = vi.fn().mockReturnValue({ matches: true });
  const went: (string | undefined)[] = [];
  Element.prototype.scrollIntoView = function (this: HTMLElement) {
    went.push(this.dataset.thing);
  };
  const { container } = render(<DeskTour parts={parts} items={HARDWARE} />);
  fireEvent.click(container.querySelector('[data-part="keyboard"]') as Element);
  expect(went).toEqual(["keyboard"]);
});
