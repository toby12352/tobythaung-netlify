import React, { useCallback, useEffect, useRef, useState } from "react";
import ParticleText from "../particle-text/ParticleText";
import "./style.css";

const GATHER_READY_MS = 1800;

export const Preloader = () => {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [ready, setReady] = useState(false);
  const [burstNonce, setBurstNonce] = useState(0);
  const exitingRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = !!motionQuery?.matches;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.focus({ preventScroll: true });

    const readyTimer = window.setTimeout(() => {
      setReady(true);
    }, reducedMotionRef.current ? 0 : GATHER_READY_MS);

    const handleMotionChange = (event) => {
      reducedMotionRef.current = event.matches;
    };
    motionQuery?.addEventListener?.("change", handleMotionChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(readyTimer);
      motionQuery?.removeEventListener?.("change", handleMotionChange);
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
      onClick={triggerEnter}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          triggerEnter();
        }
      }}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="preloader__stage">
        <ParticleText
          text="Welcome, I'm Toby"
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
          fontSize="clamp(2.53rem, 9.2vw, 7.475rem)"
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
