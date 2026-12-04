import React, { useCallback, useEffect, useRef, useState } from "react";
import ParticleText from "../particle-text/ParticleText";
import { usePreloaderEntered } from "./PreloaderContext";
import "./style.css";

const GATHER_READY_MS = 1800;
const DESKTOP_TEXT = "Welcome, I'm Toby";
const MOBILE_TEXT = "Welcome\nI'm Toby";
const DESKTOP_FONT = "clamp(2.53rem, 9.2vw, 7.475rem)";
const MOBILE_FONT = "clamp(3.6rem, 18vw, 6.75rem)";
const MOBILE_QUERY = "(max-width: 767.98px)";

export const Preloader = () => {
  const { markEntered } = usePreloaderEntered();
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [ready, setReady] = useState(false);
  const [burstNonce, setBurstNonce] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(MOBILE_QUERY).matches : false
  );
  const exitingRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const overlayRef = useRef(null);
  const suppressClickRef = useRef(false);
  const touchGestureRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia?.(MOBILE_QUERY);
    reducedMotionRef.current = !!motionQuery?.matches;
    setIsMobile(!!mobileQuery?.matches);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.focus({ preventScroll: true });

    const readyTimer = window.setTimeout(() => {
      setReady(true);
    }, reducedMotionRef.current ? 0 : GATHER_READY_MS);

    const handleMotionChange = (event) => {
      reducedMotionRef.current = event.matches;
    };
    const handleMobileChange = (event) => {
      setIsMobile(event.matches);
    };
    motionQuery?.addEventListener?.("change", handleMotionChange);
    mobileQuery?.addEventListener?.("change", handleMobileChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(readyTimer);
      motionQuery?.removeEventListener?.("change", handleMotionChange);
      mobileQuery?.removeEventListener?.("change", handleMobileChange);
    };
  }, []);

  const beginExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
  }, []);

  const triggerEnter = useCallback(() => {
    if (!ready || exitingRef.current) return;

    if (reducedMotionRef.current) {
      beginExit();
      return;
    }

    setBurstNonce((value) => value + 1);
  }, [beginExit, ready]);

  useEffect(() => {
    if (!visible) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        triggerEnter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerEnter, visible]);

  const handleBurst = useCallback(() => {
    beginExit();
  }, [beginExit]);

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "opacity") return;
    if (!exiting) return;
    document.body.style.overflow = "";
    setVisible(false);
    markEntered();
  };

  const handleClick = (event) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    triggerEnter();
  };

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className={`preloader${exiting ? " preloader--exit" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome, I'm Toby"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          triggerEnter();
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== "touch") return;
        suppressClickRef.current = false;
        touchGestureRef.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY
        };
      }}
      onPointerMove={(event) => {
        const gesture = touchGestureRef.current;
        if (!gesture || gesture.id !== event.pointerId) return;
        const distance = Math.hypot(
          event.clientX - gesture.x,
          event.clientY - gesture.y
        );
        if (distance >= 10) suppressClickRef.current = true;
      }}
      onPointerUp={() => {
        touchGestureRef.current = null;
      }}
      onPointerCancel={() => {
        touchGestureRef.current = null;
      }}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="preloader__stage">
        <ParticleText
          text={isMobile ? MOBILE_TEXT : DESKTOP_TEXT}
          intro="gather"
          trigger="mount"
          clickBurst={ready && !exiting}
          releaseOnBurst
          burstStrength={2.4}
          burstNonce={burstNonce}
          onBurst={handleBurst}
          color="currentColor"
          highlightColor="#3399ff"
          highlightMode="motion"
          shape="circle"
          glow
          particleSize={2}
          density={4}
          scatter={180}
          gatherDuration={1600}
          stagger={420}
          pointerRepel={40}
          repelRadius={120}
          idleDrift={0.45}
          fontSize={isMobile ? MOBILE_FONT : DESKTOP_FONT}
          fontWeight={700}
          fontFamily="Marcellus, serif"
        />
      </div>
      <p className={`preloader__hint${ready ? " preloader__hint--ready" : ""}`}>
        Tap to enter
      </p>
    </div>
  );
};

export default Preloader;
