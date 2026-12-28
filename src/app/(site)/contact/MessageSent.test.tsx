import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { drawLetter } from "../../../drawings/letter";
import { MessageSent } from "./MessageSent";

it("says the message is on its way, with the sealed envelope beside it", () => {
  const { container } = render(<MessageSent envelope={drawLetter("ink")} />);
  expect(screen.getByRole("status")).toHaveTextContent("I'll get back to you");
  expect(screen.getByRole("button", { name: "Send another" })).toBeInTheDocument();
  expect(container.querySelector("svg path[data-draw]")).not.toBeNull();
  expect(container.querySelector(".fill-accent")).toBeNull();
});
