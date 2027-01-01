import content from "../content/experience.json";
import { sortNewestFirst } from "../utils/experienceDate";

// Optional values may be missing, blank or null, depending on how the
// content file was edited.
export interface Experience {
  title: string;
  company?: string | null;
  startMonth: string; // "YYYY-MM"
  endMonth?: string | null; // "YYYY-MM"; empty for a current role
  description?: string | null;
  icon?: string | null;
  isDeveloperJob?: boolean | null; // counts towards total experience
}

const entries: Experience[] = content;

// Newest first; entries that start in the same month keep the file's order.
export const experiences = sortNewestFirst(entries);

export const currentJob = experiences.find((exp) => !exp.endMonth);

export const developerJobs = experiences.filter((exp) => exp.isDeveloperJob);
