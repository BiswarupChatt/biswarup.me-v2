import { afterEach, describe, expect, it, vi } from "vitest";
import { loadGitHubSummary } from "./gitHub";

afterEach(() => vi.unstubAllGlobals());

const reply = (stars: number, language: string, pushed: string) => ({
  ok: true,
  json: async () => ({ stargazers_count: stars, language, pushed_at: pushed }),
});

describe("loadGitHubSummary", () => {
  it("combines repositories and requests each only once", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(reply(2, "TypeScript", "2024-05-15T12:00:00Z"))
      .mockResolvedValueOnce(reply(1, "JavaScript", "2025-03-15T12:00:00Z"));
    vi.stubGlobal("fetch", fetchMock);
    const links = ["https://github.com/a/fe", "https://github.com/a/be"];
    const expected = "3 stars · TypeScript · JavaScript · Updated Mar 2025";

    expect(await loadGitHubSummary(links)).toBe(expected);
    expect(await loadGitHubSummary(links)).toBe(expected);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("returns null without repositories or when GitHub refuses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 403 })
    );
    expect(await loadGitHubSummary([null, undefined])).toBeNull();
    expect(
      await loadGitHubSummary(["https://github.com/a/limited"])
    ).toBeNull();
  });
});
