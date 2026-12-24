import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import App from "@/App";
import { cleanSiteUrl } from "@/lib/site-url";

const pages = ["/", "/services", "/about", "/contact", "/privacy", "/terms"];
const canonical = () => document.querySelector<HTMLLinkElement>("link[rel=canonical]");

const openPage = (address: string) => {
  cleanup();
  window.history.pushState({}, "", address);
  render(<App />);
};

afterEach(() => vi.unstubAllEnvs());

it("gives every page its own title", () => {
  const titles = pages.map((address) => {
    openPage(address);
    return document.title;
  });
  expect(new Set(titles).size).toBe(pages.length);
});

it("names no web address until one is set, and then the one of each page", () => {
  vi.stubEnv("VITE_SITE_URL", "");
  openPage("/about");
  expect(canonical()).toBeNull();

  vi.stubEnv("VITE_SITE_URL", "https://www.example.co.ke/");
  openPage("/contact?service=recycling");
  expect(canonical()?.href).toBe("https://www.example.co.ke/contact");
});

it("reads a web address with or without https and slash", () => {
  expect(cleanSiteUrl(" www.example.co.ke/ ")).toBe("https://www.example.co.ke");
  expect(cleanSiteUrl(undefined)).toBe("");
});
