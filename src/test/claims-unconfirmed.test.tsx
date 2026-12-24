import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import App from "@/App";
import { claimed } from "./all-claims";

vi.mock("@/content/claims", async (original) => {
  const { switchAll } = await import("./all-claims");
  return switchAll(await original<typeof import("@/content/claims")>(), false);
});

it.each(["/", "/services", "/about", "/contact", "/privacy", "/terms"])(
  "%s shows none of the statements that nobody confirmed",
  (address) => {
    window.history.pushState({}, "", address);
    render(<App />);
    expect(document.body).not.toHaveTextContent(claimed);
  },
);

it("Home still has three cards under the title", () => {
  window.history.pushState({}, "", "/");
  render(<App />);
  expect(screen.getByText("Scheduled Pickups").closest(".grid")!.children).toHaveLength(3);
});
