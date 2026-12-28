import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Command } from "./Command";

it("copies the command without its prompt, and says so", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  render(<Command>npx skills add davideimola/appsec-skills</Command>);
  fireEvent.click(screen.getByRole("button", { name: "Copy the command" }));
  expect(await screen.findByText("Copied")).toBeInTheDocument();
  expect(writeText).toHaveBeenCalledWith("npx skills add davideimola/appsec-skills");
  vi.unstubAllGlobals();
});
