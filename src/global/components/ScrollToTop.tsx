import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Starts new pages at the top; back/forward keeps the browser's own position.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
}
