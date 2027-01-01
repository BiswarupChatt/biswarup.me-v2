// Months are "YYYY-MM" and built in local time. Parsing "YYYY-MM-DD" with
// new Date() uses UTC, which shows the previous month west of Greenwich.
export const parseMonth = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
};

const formatDate = (date: Date) =>
  date.toLocaleString("en-US", { month: "short", year: "numeric" });

const monthsBetween = (startDate: Date, endDate: Date) =>
  (endDate.getFullYear() - startDate.getFullYear()) * 12 +
  endDate.getMonth() -
  startDate.getMonth();

const formatDuration = (startDate: Date, endDate: Date) => {
  const totalMonths = monthsBetween(startDate, endDate);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];

  if (years) {
    parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  }

  if (months) {
    parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  }

  return parts.length ? parts.join(" ") : "1 mo";
};

// Without an end month, the role is treated as current.
const parseEndMonth = (endMonth?: string | null) =>
  endMonth ? parseMonth(endMonth) : new Date();

export const formatExperienceDate = (
  startMonth: string,
  endMonth?: string | null
) => {
  const start = parseMonth(startMonth);
  const end = parseEndMonth(endMonth);
  const endLabel = endMonth ? formatDate(end) : "Present";

  return `${formatDate(start)} - ${endLabel} (${formatDuration(start, end)})`;
};

const numberWords = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
];

// For prose, e.g. "over five years" or, for an exact number, "five years".
const monthsInWords = (totalMonths: number) => {
  const years = Math.floor(totalMonths / 12);

  if (years < 1) {
    return "less than a year";
  }

  const label = `${numberWords[years] ?? years} ${years === 1 ? "year" : "years"}`;
  return totalMonths % 12 ? `over ${label}` : label;
};

interface Period {
  startMonth: string;
  endMonth?: string | null;
}

export const formatYearsInWords = ({ startMonth, endMonth }: Period) =>
  monthsInWords(monthsBetween(parseMonth(startMonth), parseEndMonth(endMonth)));

// Adds up several periods, counting overlapping months once and skipping gaps.
export const formatTotalYearsInWords = (periods: Period[]) => {
  const months = new Set<number>();

  periods.forEach(({ startMonth, endMonth }) => {
    const start = parseMonth(startMonth);
    const first = start.getFullYear() * 12 + start.getMonth();
    const count = monthsBetween(start, parseEndMonth(endMonth));

    for (let i = 0; i < count; i++) {
      months.add(first + i);
    }
  });

  return monthsInWords(months.size);
};

// "YYYY-MM" sorts correctly as text.
export const sortNewestFirst = <T extends Period>(periods: T[]) =>
  [...periods].sort((a, b) => b.startMonth.localeCompare(a.startMonth));
