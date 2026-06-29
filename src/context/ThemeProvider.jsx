import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./ThemeContext";

/**
 * =========================================================
 * THEME PROVIDER
 * ---------------------------------------------------------
 * Handles:
 * - light/dark mode state
 * - localStorage persistence
 * - body dataset updates
 * - global theme access
 * =========================================================
 */

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "light";
  });

  // UPDATE HTML DATA ATTRIBUTE
  // Ex - <html data-theme="dark">
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    localStorage.setItem(
      "portfolio-theme",
      theme
    );
  }, [theme]);

  // function to toggle theme
  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "light"
        ? "dark"
        : "light"
    );
  };

  const value = useMemo(() => ({
    theme, toggleTheme,
  }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;