import { useState } from "react";
import { useMediaQuery } from "@mui/material";

type Mode = "light" | "dark";

// Holds only a choice the visitor made. The older "theme" key was also written
// automatically on the first visit, so it can't be trusted as a choice.
const STORAGE_KEY = "theme-choice";

const readChoice = (): Mode | null => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : null;
};

// Follows the system setting, live, until the visitor picks the other mode.
// Switching back to the system's mode makes the site follow the system again.
export const useThemeMode = () => {
  const systemMode: Mode = useMediaQuery("(prefers-color-scheme: dark)", {
    noSsr: true,
  })
    ? "dark"
    : "light";
  const [choice, setChoice] = useState(readChoice);
  const mode = choice ?? systemMode;

  const toggleMode = () => {
    const next: Mode = mode === "dark" ? "light" : "dark";

    if (next === systemMode) {
      localStorage.removeItem(STORAGE_KEY);
      setChoice(null);
    } else {
      localStorage.setItem(STORAGE_KEY, next);
      setChoice(next);
    }
  };

  return { isDarkMode: mode === "dark", toggleMode };
};
