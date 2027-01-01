import { describe, expect, it } from "vitest";
import { assetUrl } from "../utils/assets";
import { experiences } from "./experience";
import { profile } from "./profile";
import { projects } from "./projects";
import { technologies } from "./technologies";
import { fillPlaceholders, texts } from "./texts";

// Catches mistakes in src/content, including edits made in the online editor.
describe("content files", () => {
  it.each([
    profile.photo,
    profile.cv,
    ...projects.map((project) => project.image),
    ...technologies.map((technology) => technology.icon),
  ])("%s exists", (path) => {
    expect(assetUrl(path)).toBeTruthy();
  });

  it("uses YYYY-MM for every month", () => {
    experiences.forEach(({ startMonth, endMonth }) => {
      expect(startMonth).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      expect(endMonth || startMonth).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    });
  });

  it("fills known placeholders and rejects unknown ones", () => {
    expect(fillPlaceholders("{name}")).toBe(profile.name);
    expect(fillPlaceholders("{unknown}")).toBeNull();
    expect(fillPlaceholders(texts.homeIntro)).not.toBeNull();
    expect(fillPlaceholders(texts.aboutStory[0])).not.toBeNull();
  });
});
