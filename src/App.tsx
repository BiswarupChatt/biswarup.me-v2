import { useState } from "react";
import {
  ThemeProvider,
  CssBaseline,
  Container,
  Fade,
  Box,
} from "@mui/material";
import { darkTheme, lightTheme } from "./theme/theme";
import Navbar from "./components/Navbar";
import { BrowserRouter } from "react-router-dom";
import AppRoute from "./route/AppRoute";
import Footer from "./components/Footer";
import ScrollToTop from "./global/components/ScrollToTop";
import { useThemeMode } from "./utils/useThemeMode";

function App() {
  const { isDarkMode, toggleMode } = useThemeMode();
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const toggleTheme = (): void => {
    setIsTransitioning(true);
    setTimeout(() => {
      toggleMode();
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <BrowserRouter>
      <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
        <CssBaseline enableColorScheme />
        <ScrollToTop />
        <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <Fade in={!isTransitioning} timeout={300}>
          <Container
            component="main"
            maxWidth="lg"
            sx={{
              mx: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              pt: 5,
              backgroundColor: (theme) => theme.palette.background.paper,
            }}
          >
            <Box sx={{ mt: 10 }}></Box>
            <AppRoute />
          </Container>
        </Fade>
        <Footer />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
