import React from "react";
import "./style.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { socialprofils } from "../../content_option";
import SlingButton from "../sling-button/SlingButton";

const openExternal = (url) => {
  if (!url || typeof document === "undefined") return;
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
};

const slingColors = {
  padColor: "var(--text-color)",
  iconColor: "var(--bg-color)",
  accentColor: "var(--sling-accent)",
  wellColor: "var(--sling-well)",
  bandColor: "var(--sling-band)",
};

export const Socialicons = () => {
  return (
    <div className="stick_follow_icon">
      <ul>
        {socialprofils.github && (
          <li>
            <SlingButton
              {...slingColors}
              size={48}
              strokeWidth={3}
              armAt={52}
              maxPull={160}
              launchSpeed={2600}
              recoil={0.2}
              flight={120}
              particles={51}
              spread={60}
              axis="any"
              tapSends
              ariaLabel="Open GitHub"
              onSend={() => openExternal(socialprofils.github)}
            >
              <FaGithub size={19} aria-hidden="true" />
            </SlingButton>
          </li>
        )}
        {socialprofils.linkedin && (
          <li>
            <SlingButton
              {...slingColors}
              size={48}
              strokeWidth={3}
              armAt={52}
              maxPull={160}
              launchSpeed={2600}
              recoil={0.2}
              flight={120}
              particles={51}
              spread={60}
              axis="any"
              tapSends
              ariaLabel="Open LinkedIn"
              onSend={() => openExternal(socialprofils.linkedin)}
            >
              <FaLinkedin size={19} aria-hidden="true" />
            </SlingButton>
          </li>
        )}
      </ul>
    </div>
  );
};
