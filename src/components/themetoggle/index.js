import React, { useEffect, useState } from "react";
import { WiMoonAltWaningCrescent4 } from "react-icons/wi";

const Themetoggle = ({ className }) => {
  const [theme, settheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });
  const themetoggle = () => {
    settheme(theme === "light" ? "dark" : "light");
  };
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage errors (e.g. private browsing).
    }
  }, [theme]);
  return (
    <button
      type="button"
      className={className || "nav_ac"}
      onClick={themetoggle}
      aria-label="Toggle color theme"
      style={className ? undefined : { backgroundColor: "rgba(0, 0, 0, 0)" }}
    >
      <WiMoonAltWaningCrescent4 />
    </button>
  );
};

export default Themetoggle;
