import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Particles from "../particles/Particles";
import "./style.css";

const BOKEH_COLORS = ["#ffd9a8", "#ff9e7a", "#ffffff"];

const isHomePath = (pathname) => pathname === "/" || pathname === "";

const NO_BOKEH_PATHS = new Set([
  "/mudita",
  "/reloop",
  "/enb",
  "/reloop-architecture",
  "/recent-reloop-updates",
  "/enb-developer-page",
  "/resume",
  "/about",
  "/work-timeline",
]);

export const PageBokeh = () => {
  const { pathname } = useLocation();
  const show = !isHomePath(pathname) && !NO_BOKEH_PATHS.has(pathname);

  const [isLight, setIsLight] = useState(() => {
    try {
      return document.documentElement.getAttribute("data-theme") === "light";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => {
      setIsLight(root.getAttribute("data-theme") === "light");
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  if (!show) return null;

  return (
    <div className="page-bokeh" aria-hidden="true">
      <Particles
        particleColors={BOKEH_COLORS}
        particleCount={260}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={140}
        glow={0.9}
        twinkle={0.3}
        moveParticlesOnHover
        hoverEffect="parallax"
        depthOfField={1.1}
        lightMode={isLight}
      />
    </div>
  );
};
