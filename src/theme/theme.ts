import { createTheme, Theme, ThemeOptions } from "@mui/material/styles";

// Extend the Palette and PaletteOptions interfaces
declare module "@mui/material/styles" {
  interface CustomPaletteColor {
    main: string;
    light?: string;
    lighter?: string;
    dark?: string;
    darker?: string;
    text?: string; // readable as text on the current background
  }

  interface Palette {
    custom: {
      coral: CustomPaletteColor;
      blue: CustomPaletteColor;
      purple: CustomPaletteColor;
      orange: CustomPaletteColor;
      teal: CustomPaletteColor;
      magenta: CustomPaletteColor;
    };
  }

  interface PaletteOptions {
    custom?: {
      coral?: CustomPaletteColor;
      blue?: CustomPaletteColor;
      purple?: CustomPaletteColor;
      orange?: CustomPaletteColor;
      teal?: CustomPaletteColor;
      magenta?: CustomPaletteColor;
    };
  }
}

const typography: ThemeOptions["typography"] = {
  fontFamily: '"Poppins", "Roboto", sans-serif',
  h1: {
    fontSize: "3.5rem",
    "@media (max-width:900px)": {
      fontSize: "2.75rem",
    },
    "@media (max-width:600px)": {
      fontSize: "2.25rem",
    },
  },
  h2: {
    fontSize: "3rem",
    "@media (max-width:900px)": {
      fontSize: "2.5rem",
    },
    "@media (max-width:600px)": {
      fontSize: "2rem",
    },
  },
  h3: {
    fontSize: "2.75rem",
    "@media (max-width:900px)": {
      fontSize: "2.25rem",
    },
    "@media (max-width:600px)": {
      fontSize: "1.75rem",
    },
  },
  h4: {
    fontSize: "2.25rem",
    "@media (max-width:900px)": {
      fontSize: "1.75rem",
    },
    "@media (max-width:600px)": {
      fontSize: "1.5rem",
    },
  },
  h5: {
    fontSize: "1.75rem",
    "@media (max-width:900px)": {
      fontSize: "1.5rem",
    },
    "@media (max-width:600px)": {
      fontSize: "1.25rem",
    },
  },
  h6: {
    fontSize: "1.25rem",
    "@media (max-width:900px)": {
      fontSize: "1rem",
    },
    "@media (max-width:600px)": {
      fontSize: "1rem",
    },
  },
  subtitle1: {
    fontSize: "1.125rem",
    "@media (max-width:600px)": {
      fontSize: "1rem",
    },
  },
  subtitle2: {
    fontSize: "1rem",
  },
  body1: {
    fontSize: "1rem",
  },
  body2: {
    fontSize: "0.875rem",
  },
  caption: {
    fontSize: "0.75rem",
  },
  overline: {
    fontSize: "0.75rem",
  },
  button: {
    fontSize: "0.875rem",
    textTransform: "none",
  },
};

const customColors = {
  coral: {
    main: "#F06292",
    light: "#F48FB1",
    lighter: "#FFBCD9",
    dark: "#D81B60",
    darker: "#AD1457",
  },
  blue: {
    main: "#1E44A7",
    light: "#4A6BCF",
    lighter: "#839BF7",
    dark: "#162F7A",
    darker: "#0E1A4D",
  },
  purple: {
    main: "#AB47BC",
    light: "#CE93D8",
    lighter: "#E1BEE7",
    dark: "#8E24AA",
    darker: "#6A1B9A",
  },
  orange: {
    main: "#FF7043",
    light: "#FF9E7D",
    lighter: "#FFCCBC",
    dark: "#F4511E",
    darker: "#D84315",
  },
  teal: {
    main: "#26A69A",
    light: "#4DD0E1",
    lighter: "#80DEEA",
    dark: "#00897B",
    darker: "#00695C",
  },
  magenta: {
    main: "#EC407A",
    light: "#F06292",
    lighter: "#F8BBD0",
    dark: "#D81B60",
    darker: "#AD1457",
  },
};

const lightTheme: Theme = createTheme({
  typography,
  palette: {
    mode: "light",
    primary: {
      main: "#000000",
      light: "#333333",
      dark: "#1a1a1a",
    },
    secondary: {
      main: "#ffffff",
      light: "#f5f5f5",
      dark: "#e0e0e0",
    },
    background: {
      default: "#ffffff",
      paper: "#f5f5f5",
    },
    text: {
      primary: "#000000",
      secondary: "#333333",
    },
    custom: {
      ...customColors,
      blue: { ...customColors.blue, text: customColors.blue.main },
    },
  },
});

const darkTheme: Theme = createTheme({
  typography,
  palette: {
    mode: "dark",
    primary: {
      main: "#ffffff",
      light: "#f5f5f5",
      dark: "#e0e0e0",
    },
    secondary: {
      main: "#000000",
      light: "#333333",
      dark: "#1a1a1a",
    },
    background: {
      default: "#000000",
      paper: "#18181b",
    },
    text: {
      primary: "#ffffff",
      secondary: "#e0e0e0",
    },
    custom: {
      ...customColors,
      blue: { ...customColors.blue, text: customColors.blue.lighter },
    },
  },
});

export { lightTheme, darkTheme };
