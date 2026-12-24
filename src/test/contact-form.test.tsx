import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { site } from "@/config/site";
import Contact from "@/pages/Contact";

const open = vi.fn();
const fetchMock = vi.fn();
const whatsapp = site.whatsapp;

const showPage = (address = "/contact?service=recycling") =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <Contact />
    </MemoryRouter>,
  );

const type = (label: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const fillIn = () => {
  type(/first name/i, "Jane");
  type(/last name/i, "Wanjiku");
  type(/phone number/i, "0712 345 678");
  type(/email/i, "jane@example.com");
  type(/^message/i, "Two bins & a skip\nevery week");
};

const sendButton = () => document.querySelector<HTMLButtonElement>("button[type=submit]")!;
const outcome = () => screen.getByRole("status");
const answer = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

beforeEach(() => {
  vi.stubGlobal("open", open);
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  open.mockReset();
  fetchMock.mockReset();
  site.whatsapp = whatsapp;
});

describe("contact form without a form service", () => {
  it("opens WhatsApp with everything that was typed, addressed to the company", () => {
    showPage();
    fillIn();
    fireEvent.click(sendButton());

    const link = new URL(open.mock.calls[0][0]);
    expect(link.origin + link.pathname).toBe(`https://wa.me/${site.whatsapp}`);
    const message = link.searchParams.get("text");
    for (const text of ["Jane Wanjiku", "0712 345 678", "Recycling Programs", "Two bins & a skip\nevery week"]) {
      expect(message).toContain(text);
    }
  });

  it("does not claim that the message was sent, keeps the text and offers other ways", () => {
    showPage();
    expect(outcome()).toBeEmptyDOMElement();
    fillIn();
    fireEvent.click(sendButton());

    expect(outcome()).not.toHaveTextContent(/\bsent\b|thank you/i);
    expect(screen.getByLabelText(/first name/i)).toHaveValue("Jane");
    const ways = within(outcome()).getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(ways).toContain(open.mock.calls[0][0]);
    expect(ways).toContain(site.phoneLink);
    const mail = ways.find((href) => href?.startsWith(`mailto:${site.email}`));
    expect(decodeURIComponent(mail!)).toContain("Jane Wanjiku");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("does nothing while a needed field is empty or holds only spaces", () => {
    showPage();
    fireEvent.click(sendButton());
    fillIn();
    type(/first name/i, "   ");
    fireEvent.click(sendButton());
    type(/first name/i, "Jane");
    type(/^message/i, " \n ");
    fireEvent.click(sendButton());
    type(/^message/i, "Hello");
    type(/phone number/i, "call me");
    fireEvent.click(sendButton());
    expect(open).not.toHaveBeenCalled();
  });

  it("opens WhatsApp once on a double click", () => {
    showPage();
    fillIn();
    fireEvent.click(sendButton());
    fireEvent.click(sendButton());
    expect(open).toHaveBeenCalledTimes(1);
  });

  it("leaves out what was left empty", () => {
    showPage("/contact?service=unknown");
    fillIn();
    fireEvent.click(sendButton());
    const message = new URL(open.mock.calls[0][0]).searchParams.get("text");
    expect(message).not.toMatch(/company|service:/i);
  });

  it("uses email when the company has no WhatsApp number", () => {
    site.whatsapp = "";
    showPage();
    fillIn();
    fireEvent.click(sendButton());
    expect(open.mock.calls[0][0]).toMatch(new RegExp(`^mailto:${site.email}\\?`));
    expect(document.querySelector('a[href*="wa.me"]')).toBeNull();
  });
});

describe("contact form with a form service", () => {
  beforeEach(() => vi.stubEnv("VITE_FORM_ENDPOINT", "https://forms.example/f/1"));

  it("says thank you only after the service confirmed, and then empties the form", async () => {
    let confirm: (response: Response) => void;
    fetchMock.mockReturnValue(new Promise<Response>((resolve) => (confirm = resolve)));
    showPage();
    fillIn();
    fireEvent.click(sendButton());
    expect(outcome()).toBeEmptyDOMElement();

    await act(async () => confirm(answer({ ok: true })));
    await waitFor(() => expect(outcome()).toHaveTextContent(/has been sent/i));
    expect(screen.getByLabelText(/first name/i)).toHaveValue("");
    expect(open).not.toHaveBeenCalled();

    const [address, request] = fetchMock.mock.calls[0];
    expect(address).toBe("https://forms.example/f/1");
    expect(JSON.parse(request.body)).toMatchObject({
      name: "Jane Wanjiku",
      phone: "0712 345 678",
      service: "Recycling Programs",
    });
  });

  it.each([
    ["an error", () => Promise.resolve(answer({ error: "no" }, 500))],
    ["a refusal with status 200", () => Promise.resolve(answer({ success: false }))],
    ["an error with status 200", () => Promise.resolve(answer({ error: "Form not found" }))],
    ["a list of errors with status 200", () => Promise.resolve(answer({ errors: [{ message: "no" }] }))],
    ["a web page in place of an answer", () => Promise.resolve(new Response("<!doctype html>"))],
    ["no connection", () => Promise.reject(new TypeError("Failed to fetch"))],
  ])("keeps the text and offers another way after %s", async (_name, reply) => {
    fetchMock.mockImplementation(reply);
    showPage();
    fillIn();
    fireEvent.click(sendButton());
    await waitFor(() => expect(outcome()).not.toBeEmptyDOMElement());

    expect(outcome()).not.toHaveTextContent(/has been sent|thank you/i);
    expect(screen.getByLabelText(/^message/i)).toHaveValue("Two bins & a skip\nevery week");
    expect(outcome().querySelector('a[href^="https://wa.me/"]')).toBeInTheDocument();
  });

  it("stops waiting for a service that does not answer", async () => {
    vi.useFakeTimers();
    fetchMock.mockImplementation(
      (_address, { signal }) =>
        new Promise((_resolve, reject) => signal.addEventListener("abort", () => reject(signal.reason))),
    );
    showPage();
    fillIn();
    fireEvent.click(sendButton());
    await act(() => vi.advanceTimersByTimeAsync(60_000));
    expect(outcome()).not.toBeEmptyDOMElement();
    expect(outcome()).not.toHaveTextContent(/has been sent|thank you/i);
    expect(screen.getByLabelText(/first name/i)).toHaveValue("Jane");
  });

  it("sends once on a double click", async () => {
    fetchMock.mockResolvedValue(answer({ ok: true }));
    showPage();
    fillIn();
    fireEvent.click(sendButton());
    fireEvent.click(sendButton());
    await waitFor(() => expect(outcome()).not.toBeEmptyDOMElement());
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("does not send what a robot filled in, and does not claim it did", async () => {
    showPage();
    fillIn();
    fireEvent.change(document.querySelector("input[name=second_contact]")!, { target: { value: "x" } });
    fireEvent.click(sendButton());
    await waitFor(() => expect(outcome()).not.toBeEmptyDOMElement());
    expect(fetchMock).not.toHaveBeenCalled();
    expect(outcome()).not.toHaveTextContent(/has been sent|thank you/i);
  });
});
