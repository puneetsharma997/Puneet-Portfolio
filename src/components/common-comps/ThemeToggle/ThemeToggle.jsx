import { UilMoon, UilSun } from "@iconscout/react-unicons";
import useTheme from "../../../hooks/useTheme";
import "./themeToggle.scss";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="themeToggle"
      onClick={toggleTheme}
      aria-label="Toggle Theme"
    >
      {
        theme === "light"
          ? <UilMoon size="22" />
          : <UilSun size="22" />
      }
    </button>
  );
};

export default ThemeToggle;