import { render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import App from "@/App";
import { claims } from "@/content/claims";

vi.mock("@/content/claims", async (original) => {
  const { switchAll } = await import("./all-claims");
  return switchAll(await original<typeof import("@/content/claims")>(), true);
});

const { stats, testimonial, answerTime } = claims;

it.each([
  ["/", [stats.years.value, stats.clients.value, stats.recycled.value, testimonial.text, "Trusted by", "WWF Kenya"]],
  ["/services", ["Hazardous waste handling certification", "Real-time tracking", "24/7 emergency", "certificates"]],
  ["/about", ["Our Impact", stats.programs.value, "hundreds of", "WWF Kenya Partnership"]],
  ["/contact", [answerTime.usual, answerTime.officeHours, "24/7 Emergency"]],
])("%s shows the statements once they are confirmed", (address, statements) => {
  window.history.pushState({}, "", address);
  render(<App />);
  for (const statement of statements) expect(document.body).toHaveTextContent(statement);
});
