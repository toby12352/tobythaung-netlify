import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";
import useGoogleAnalytics from "../../hooks/useGoogleAnalytics ";
import Particles from "../../components/particles/Particles";
import SplitText from "../../components/split-text/SplitText";
import { usePreloaderEntered } from "../../components/preloader/PreloaderContext";

const BUBBLE_PARTICLE_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

const ROLE_HOLD_MS = 1600;

export const Home = () => {
  useGoogleAnalytics("G-ZVC52HVG8Q");
  const { entered } = usePreloaderEntered();

  const roles = useMemo(
    () => [
      introdata.animated.zero,
      introdata.animated.first,
      introdata.animated.second,
      introdata.animated.third,
      introdata.animated.forth,
    ],
    []
  );

  const [roleIndex, setRoleIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(() => {
    try {
      return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return false;
    }
  });
  const holdTimerRef = useRef(null);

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

  useEffect(() => {
    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!motionQuery) return undefined;
    const syncMotion = () => setReduceMotion(!!motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener?.("change", syncMotion);
    return () => motionQuery.removeEventListener?.("change", syncMotion);
  }, []);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const handleRoleComplete = useCallback(() => {
    if (reduceMotion || roles.length < 2) return;
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
    }
    holdTimerRef.current = window.setTimeout(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, ROLE_HOLD_MS);
  }, [reduceMotion, roles.length]);

  const particleProps = {
    particleColors: BUBBLE_PARTICLE_COLORS,
    particleCount: 500,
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

  const activeRole = roles[roleIndex] || roles[0];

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
              <h2 className="intro_title">{introdata.title}</h2>
              <p className="intro_greeting">{introdata.description}</p>
              <div className="intro_roles_wrap">
                {entered ? (
                  <SplitText
                    tag="h1"
                    text={activeRole}
                    className="intro_roles"
                    effect="blur"
                    splitType="chars"
                    delay={45}
                    duration={1.15}
                    staggerFrom="start"
                    trigger="load"
                    textAlign="center"
                    hoverEffect="none"
                    loop={false}
                    onLetterAnimationComplete={handleRoleComplete}
                  />
                ) : (
                  <h1 className="intro_roles intro_roles--placeholder" aria-hidden="true">
                    {roles[0]}
                  </h1>
                )}
              </div>
              <div className="intro_btn-action">
                <Link to="/my-work" className="text_2">
                  <div
                    className="ac_btn btn action-btn"
                    data-tone="green"
                    style={{ fontSize: "1.5rem" }}
                  >
                    My Work
                  </div>
                </Link>
                <Link to="/about">
                  <div
                    className="ac_btn btn action-btn"
                    data-tone="red"
                    style={{ fontSize: "1.5rem" }}
                  >
                    About Me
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
