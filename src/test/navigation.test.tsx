import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { services } from "@/content/services";

const openPage = (address: string) => {
  cleanup();
  window.history.pushState({}, "", address);
  return render(<App />);
};

const linksInside = () =>
  [...document.querySelectorAll("a[href^='/']")].map((link) => link.getAttribute("href")!);

const toTop = vi.fn();
const toSection = vi.fn();

beforeEach(() => {
  toTop.mockReset();
  toSection.mockReset();
  window.scrollTo = toTop;
  Element.prototype.scrollIntoView = function () {
    toSection(this.id);
  };
});

describe("links", () => {
  it("all lead to a page, and to a section when they name one", () => {
    const seen = new Set<string>();
    const waiting = ["/"];
    while (waiting.length) {
      const address = waiting.shift()!;
      if (seen.has(address)) continue;
      seen.add(address);
      openPage(address);
      expect(screen.queryByText(/page not found/i), address).toBeNull();
      const section = address.split("#")[1];
      if (section) expect(document.getElementById(section), address).not.toBeNull();
      waiting.push(...linksInside());
    }
    expect(seen).toContain("/contact");
  });

  it("have a name for people who cannot see the icon", () => {
    openPage("/contact");
    for (const link of screen.getAllByRole("link")) expect(link).toHaveAccessibleName();
  });

  it("lead back from an address that does not exist", () => {
    openPage("/no-such-page");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/not found/i);
    fireEvent.click(within(screen.getByRole("main")).getByRole("link", { name: /home/i }));
    expect(window.location.pathname).toBe("/");
  });
});

describe("opening a page", () => {
  it("starts at the top, also after the back button", async () => {
    openPage("/");
    toTop.mockReset();
    fireEvent.click(within(screen.getByRole("main")).getByRole("link", { name: /get free quote/i }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/contact/i);
    expect(toTop).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));

    toTop.mockReset();
    window.history.back();
    await waitFor(() => expect(toTop).toHaveBeenCalledWith(expect.objectContaining({ top: 0 })));
    expect(window.history.scrollRestoration).toBe("manual");
  });

  it.each(services.map((service) => [service.name, service.id]))(
    "goes to the section of %s from the footer",
    (name, id) => {
      openPage("/about");
      fireEvent.click(within(screen.getByRole("contentinfo")).getByRole("link", { name }));
      expect(toSection).toHaveBeenLastCalledWith(id);
    },
  );
});

describe("quote buttons", () => {
  it.each(services.map((service) => [service.name, service.id]))(
    "bring %s along to the form",
    (name, id) => {
      openPage("/services");
      const section = document.getElementById(id)!;
      fireEvent.click(within(section).getByRole("link", { name: /request a quote/i }));
      expect(screen.getByLabelText(/service interested/i)).toHaveTextContent(name);
    },
  );

  it("leave the choice open when the address names an unknown service", () => {
    openPage("/contact?service=unknown");
    expect(screen.getByLabelText(/service interested/i)).toHaveTextContent(/select a service/i);
  });
});

it("closes the phone menu after every choice", () => {
  openPage("/about");
  const menu = () => screen.getByRole("button", { name: /menu/i });
  fireEvent.click(menu());
  expect(menu()).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(within(screen.getByRole("banner")).getAllByRole("link", { name: /get quote/i }).at(-1)!);
  expect(window.location.pathname).toBe("/contact");
  expect(menu()).toHaveAttribute("aria-expanded", "false");
});

it("shows the company's place on a map, with a link to open it", () => {
  openPage("/contact");
  expect(document.querySelector("iframe")).toHaveAccessibleName(/bamburi/i);
  const link = screen.getByRole("link", { name: /google maps/i }) as HTMLAnchorElement;
  expect(new URL(link.href).searchParams.get("query")).toContain("Bamburi");
});
