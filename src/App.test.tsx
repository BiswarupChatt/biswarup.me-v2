import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { currentJob } from "./data/experience";
import { profile } from "./data/profile";

const scrollTo = vi.fn();

const renderAt = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

const findHeading = (name: RegExp) =>
  screen.findByRole("heading", { level: 1, name }, { timeout: 10000 });

beforeEach(() => {
  localStorage.clear();
  scrollTo.mockClear();
  vi.stubGlobal("scrollTo", scrollTo);
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("App", { timeout: 20000 }, () => {
  it.each([
    ["/", /web apps/i, "Biswarup Chatterjee | Full Stack Developer"],
    ["/about", /from vision to code/i, "About | Biswarup Chatterjee"],
    ["/projects", /stuff i’ve built/i, "Projects | Biswarup Chatterjee"],
    ["/contact", /build something useful/i, "Contact | Biswarup Chatterjee"],
    ["/cv", /curriculum vitae/i, "CV | Biswarup Chatterjee"],
    ["/nope", /page not found/i, "Page not found | Biswarup Chatterjee"],
  ])("renders %s with its heading and title", async (path, heading, title) => {
    renderAt(path);
    await findHeading(heading);
    await waitFor(() => expect(document.title).toBe(title));
  });

  it("shows the availability badge only when available", async () => {
    renderAt("/contact");
    await findHeading(/build something useful/i);
    expect(screen.queryByText("Available for work")).not.toBeNull();
    cleanup();

    profile.availableForWork = false;
    try {
      renderAt("/contact");
      await findHeading(/build something useful/i);
      expect(screen.queryByText("Available for work")).toBeNull();
    } finally {
      profile.availableForWork = true;
    }
  });

  it("names the current job in the About story", async () => {
    renderAt("/about");
    await findHeading(/from vision to code/i);
    await userEvent.click(screen.getByRole("button", { name: "Read More" }));
    const story = screen.getByText(/today, i work as a/i);
    expect(story.textContent).toContain(
      `${currentJob?.title} at ${currentJob?.company}, solving`
    );
  });

  it("filters projects by technology", async () => {
    renderAt("/projects");
    await findHeading(/stuff i’ve built/i);
    expect(screen.queryByText("Rangmashal")).not.toBeNull();

    await userEvent.click(screen.getByRole("button", { name: "MongoDB" }));
    expect(screen.queryByText("My Fitness Hub")).not.toBeNull();
    expect(screen.queryByText("Rangmashal")).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.queryByText("Rangmashal")).not.toBeNull();
  });

  it("scrolls to the top when following a link", async () => {
    renderAt("/");
    await findHeading(/web apps/i);
    expect(scrollTo).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("link", { name: "Contact Me" }));
    await findHeading(/build something useful/i);
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });
});

describe("contact form", { timeout: 20000 }, () => {
  const fillAndSend = async () => {
    renderAt("/contact");
    await findHeading(/build something useful/i);
    await userEvent.type(screen.getByRole("textbox", { name: /name/i }), "Ada");
    await userEvent.type(
      screen.getByRole("textbox", { name: /email/i }),
      "ada@example.com"
    );
    await userEvent.type(
      screen.getByRole("textbox", { name: /message/i }),
      "Hello"
    );
    await userEvent.click(screen.getByRole("button", { name: "Send Message" }));
  };

  it("sends the message with the honeypot unticked", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    vi.stubGlobal("fetch", fetchMock);

    await fillAndSend();

    await screen.findByText(/message sent successfully/i);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      subject: "🚨 IMPORTANT: New portfolio message from Ada",
      from_name: "📩 Portfolio Contact Form",
      name: "Ada",
      email: "ada@example.com",
      message: "Hello",
      botcheck: false,
    });
  });

  it("shows an error and keeps the message when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    await fillAndSend();

    await screen.findByText(/something went wrong/i);
    expect(screen.getByRole("textbox", { name: /message/i })).toHaveProperty(
      "value",
      "Hello"
    );
  });
});
