import React, { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { WiMoonAltWaningCrescent4 } from "react-icons/wi";

const TRANSITION_MS = 2000;
const TRANSITION_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const prefersReducedMotion = () => {
  try {
    return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

const persistTheme = (nextTheme) => {
  document.documentElement.setAttribute("data-theme", nextTheme);
  try {
    localStorage.setItem("theme", nextTheme);
  } catch {
    // Ignore storage errors (e.g. private browsing).
  }
};

const Themetoggle = ({ className }) => {
  const [theme, settheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    persistTheme(theme);
  }, [theme]);

  const applyTheme = useCallback((nextTheme) => {
    flushSync(() => {
      settheme(nextTheme);
    });
    persistTheme(nextTheme);
  }, []);

  const themetoggle = useCallback(
    (event) => {
      if (isTransitioningRef.current) return;

      const nextTheme = theme === "light" ? "dark" : "light";
      const canAnimate =
        typeof document.startViewTransition === "function" &&
        !prefersReducedMotion();

      if (!canAnimate) {
        applyTheme(nextTheme);
        return;
      }

      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      isTransitioningRef.current = true;

      let unlockTimer = 0;
      const unlock = () => {
        if (!isTransitioningRef.current) return;
        isTransitioningRef.current = false;
        if (unlockTimer) {
          window.clearTimeout(unlockTimer);
          unlockTimer = 0;
        }
      };

      // Safety net if the View Transition finished promise stalls.
      unlockTimer = window.setTimeout(unlock, TRANSITION_MS + 150);

      let transition;
      try {
        transition = document.startViewTransition(() => {
          applyTheme(nextTheme);
        });
      } catch {
        unlock();
        applyTheme(nextTheme);
        return;
      }

      transition.ready
        .then(() => {
          const animation = document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: TRANSITION_MS,
              easing: TRANSITION_EASING,
              // backwards avoids a full-screen flash of the new theme before
              // the circle expands; avoid forwards/both so the transition can
              // tear down cleanly when the animation ends.
              fill: "backwards",
              pseudoElement: "::view-transition-new(root)",
            }
          );
          return animation.finished;
        })
        .catch(() => {
          // Transition may be skipped; theme is already applied.
        });

      transition.finished.finally(unlock);
    },
    [applyTheme, theme]
  );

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
