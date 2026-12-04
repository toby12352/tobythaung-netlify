import React from "react";
import "./style.css";
import { Link, useLocation } from "react-router-dom";
import { logotext } from "../content_option";
import Themetoggle from "../components/themetoggle";
import FontDropdown from "../components/font-dropdown/FontDropdown";
import BubbleMenu from "../components/bubble-menu/BubbleMenu";

const MENU_ITEMS = [
  {
    label: "Home",
    href: "/",
    ariaLabel: "Home",
    rotation: -8,
    hoverStyles: { bgColor: "#3b82f6", textColor: "#ffffff" },
  },
  {
    label: "My Work",
    href: "/my-work",
    ariaLabel: "My Work",
    rotation: 8,
    hoverStyles: { bgColor: "#10b981", textColor: "#ffffff" },
  },
  {
    label: "My Resume",
    href: "/resume",
    ariaLabel: "My Resume",
    rotation: 8,
    hoverStyles: { bgColor: "#f59e0b", textColor: "#ffffff" },
  },
  {
    label: "About",
    href: "/about",
    ariaLabel: "About",
    rotation: 8,
    hoverStyles: { bgColor: "#ef4444", textColor: "#ffffff" },
  },
  {
    label: "Contact",
    href: "/contact",
    ariaLabel: "Contact",
    rotation: -8,
    hoverStyles: { bgColor: "#8b5cf6", textColor: "#ffffff" },
  },
];

const Headermain = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const logo = isHome ? (
    <span>{logotext}</span>
  ) : (
    <Link to="/">{logotext}</Link>
  );

  return (
    <>
      <BubbleMenu
        logo={logo}
        items={MENU_ITEMS}
        menuAriaLabel="Toggle navigation"
        menuBg="var(--secondary-color)"
        menuContentColor="var(--primary-color)"
        useFixedPosition
        animationEase="back.out(1.5)"
        animationDuration={0.5}
        staggerDelay={0.12}
        controls={
          <>
            <FontDropdown />
            <Themetoggle className="bubble-theme-toggle" />
          </>
        }
      />
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
    </>
  );
};

export default Headermain;
