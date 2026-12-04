import React, { useEffect, useRef, useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import "./style.css";

const DEFAULT_FONT = "marcellus";
const ALLOWED = new Set(["vt323", "raleway", "marcellus"]);

const FONT_OPTIONS = [
  {
    value: "marcellus",
    label: "Marcellus",
    family: "'Marcellus', serif",
    tone: "blue",
  },
  {
    value: "raleway",
    label: "Raleway",
    family: "'Raleway', sans-serif",
    tone: "green",
  },
  {
    value: "vt323",
    label: "Pixelated",
    family: "'VT323', monospace",
    tone: "amber",
  },
];

const readSavedFont = () => {
  try {
    const saved = localStorage.getItem("font");
    return ALLOWED.has(saved) ? saved : DEFAULT_FONT;
  } catch {
    return DEFAULT_FONT;
  }
};

const applyDocumentFont = (nextFont) => {
  const safeFont = ALLOWED.has(nextFont) ? nextFont : DEFAULT_FONT;
  document.documentElement.setAttribute("data-font", safeFont);
  try {
    localStorage.setItem("font", safeFont);
  } catch {
    // Ignore storage errors (e.g. private browsing).
  }
  return safeFont;
};

const FontDropdown = ({ className }) => {
  const [font, setFont] = useState(readSavedFont);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const rootRef = useRef(null);
  const closeTimerRef = useRef(null);

  const activeOption =
    FONT_OPTIONS.find((option) => option.value === font) || FONT_OPTIONS[0];

  const openMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsVisible(true);
    // Next frame so the enter transition can run from the closed styles.
    requestAnimationFrame(() => setIsOpen(true));
  };

  const closeMenu = () => {
    setIsOpen(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setIsVisible(false);
      closeTimerRef.current = null;
    }, 200);
  };

  const toggleMenu = () => {
    if (isOpen) closeMenu();
    else openMenu();
  };

  const selectFont = (value) => {
    const safeFont = applyDocumentFont(value);
    setFont(safeFont);
    closeMenu();
  };

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) closeMenu();
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    // BubbleMenu adds `ovhidden` to body while the full-screen menu is open.
    const bodyObserver = new MutationObserver(() => {
      if (document.body.classList.contains("ovhidden")) closeMenu();
    });
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      bodyObserver.disconnect();
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Keep in sync if something else changes data-font.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const next = root.getAttribute("data-font");
      if (ALLOWED.has(next)) setFont(next);
    };
    const observer = new MutationObserver(sync);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-font"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={["font-dropdown", className].filter(Boolean).join(" ")}
      data-state={isOpen ? "open" : "closed"}
    >
      <button
        type="button"
        className="font-dropdown__trigger action-btn"
        data-tone="violet"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Change site font"
        onClick={toggleMenu}
      >
        <span
          className="font-dropdown__label"
          style={{ fontFamily: activeOption.family }}
        >
          {activeOption.label}
        </span>
        <HiChevronDown
          className={`font-dropdown__chevron${isOpen ? " is-open" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isVisible && (
        <div
          className={`font-dropdown__panel${isOpen ? " is-open" : ""}`}
          role="listbox"
          aria-label="Font options"
        >
          {FONT_OPTIONS.map((option, index) => {
            const selected = option.value === font;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                className={`font-dropdown__option action-btn${selected ? " is-selected" : ""}`}
                data-tone={option.tone}
                style={{
                  fontFamily: option.family,
                  transitionDelay: isOpen ? `${index * 30}ms` : "0ms",
                }}
                onClick={() => selectFont(option.value)}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FontDropdown;
