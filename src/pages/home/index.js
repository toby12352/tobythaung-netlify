import React, { useEffect, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";
import useGoogleAnalytics from "../../hooks/useGoogleAnalytics ";
import Particles from "../../components/particles/Particles";

const BUBBLE_PARTICLE_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

export const Home = () => {
  useGoogleAnalytics("G-ZVC52HVG8Q");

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

  const particleProps = {
    particleColors: BUBBLE_PARTICLE_COLORS,
    particleCount: 1140,
    particleSpread: 9.5,
    speed: 0.28,
    particleBaseSize: 175,
    glow: 2,
    twinkle: 0.3,
    sizeRandomness: 2,
    moveParticlesOnHover: true,
    hoverEffect: "parallax",
    lightMode: isLight,
  };

  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title> {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <div className="intro_sec">
          <div className="intro_particles" aria-hidden="true">
            <div className="intro_particles__panel intro_particles__panel--left">
              <Particles {...particleProps} />
            </div>
            <div className="intro_particles__panel intro_particles__panel--right">
              <Particles {...particleProps} variation={1} />
            </div>
          </div>
          <div className="intro_content">
            <div className="intro mx-auto">
              <h2 className="mb-1x" style={{ fontSize: "2.5rem" }}>
                {introdata.title}
              </h2>
              <h1 className="fluidz-48 mb-1x" style={{ fontSize: "2rem" }}>
                <Typewriter
                  options={{
                    strings: [
                      introdata.animated.zero,
                      introdata.animated.first,
                      introdata.animated.second,
                      introdata.animated.third,
                    ],
                    autoStart: true,
                    loop: true,
                    deleteSpeed: 10,
                    typeSpeed: 0.1,
                  }}
                />
              </h1>
              <p className="mb-1x" style={{ fontSize: "1.75rem" }}>
                {introdata.description}
              </p>
              <p className="mb-1x" style={{ fontSize: "1.75rem" }}>
                {introdata.description2}
              </p>
              <div className="intro_btn-action pb-5">
                <Link to="/my-work" className="text_2">
                  <div
                    id="button_h"
                    className="ac_btn btn"
                    style={{ fontSize: "1.5rem" }}
                  >
                    My Work
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </div>
                </Link>
                <Link to="/about">
                  <div
                    id="button_h"
                    className="ac_btn btn"
                    style={{ fontSize: "1.5rem" }}
                  >
                    About Me
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </HelmetProvider>
  );
};
