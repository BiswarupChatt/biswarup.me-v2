import content from "../content/texts.json";
import { formatYearsInWords } from "../utils/experienceDate";
import { currentJob, experiences } from "./experience";
import { profile } from "./profile";

export const texts = content;

const placeholderValue = (key: string) => {
  if (key.startsWith("years:")) {
    const company = key.slice("years:".length);
    const match = experiences.find((exp) => exp.company === company);
    return match && formatYearsInWords(match);
  }

  const values: Record<string, string | null | undefined> = {
    name: profile.name,
    jobTitle: profile.jobTitle,
    currentTitle: currentJob?.title,
    currentCompany: currentJob?.company,
  };
  return values[key];
};

// Fills {placeholders}. Returns null if one has no value, so a paragraph about
// the current job disappears when there is no current job.
export const fillPlaceholders = (text: string) => {
  let isComplete = true;
  const filled = text.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    const value = placeholderValue(key);
    isComplete &&= Boolean(value);
    return value ?? "";
  });

  return isComplete ? filled : null;
};
