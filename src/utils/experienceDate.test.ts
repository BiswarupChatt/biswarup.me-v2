import { afterEach, describe, expect, it, vi } from "vitest";
import {
  formatExperienceDate,
  formatTotalYearsInWords,
  formatYearsInWords,
  parseMonth,
  sortNewestFirst,
} from "./experienceDate";

afterEach(() => vi.useRealTimers());

describe("experience dates", () => {
  it("uses local time, so every timezone shows the same month", () => {
    const date = parseMonth("2025-03");
    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([
      2025, 2, 1,
    ]);
  });

  it("formats a finished role", () => {
    expect(formatExperienceDate("2019-01", "2024-04")).toBe(
      "Jan 2019 - Apr 2024 (5 yrs 3 mos)"
    );
  });

  it("treats a role without an end month as current", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 3, 15));
    expect(formatExperienceDate("2025-03")).toBe(
      "Mar 2025 - Present (1 yr 1 mo)"
    );
  });

  it("writes whole years in words", () => {
    expect(
      formatYearsInWords({ startMonth: "2019-01", endMonth: "2024-04" })
    ).toBe("over five years");
    expect(
      formatYearsInWords({ startMonth: "2019-01", endMonth: "2024-01" })
    ).toBe("five years");
    expect(
      formatYearsInWords({ startMonth: "2023-12", endMonth: "2024-07" })
    ).toBe("less than a year");
  });

  it("totals jobs without counting overlaps or gaps", () => {
    expect(
      formatTotalYearsInWords([
        { startMonth: "2020-01", endMonth: "2021-01" },
        { startMonth: "2020-06", endMonth: "2021-01" },
        { startMonth: "2022-01", endMonth: "2023-01" },
      ])
    ).toBe("two years");
  });

  it("sorts newest first and keeps the order of ties", () => {
    const sorted = sortNewestFirst([
      { id: "old", startMonth: "2019-01" },
      { id: "tie-a", startMonth: "2023-12" },
      { id: "new", startMonth: "2025-03" },
      { id: "tie-b", startMonth: "2023-12" },
    ]);
    expect(sorted.map(({ id }) => id)).toEqual([
      "new",
      "tie-a",
      "tie-b",
      "old",
    ]);
  });
});
