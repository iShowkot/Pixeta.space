import React, { useState } from 'react';
import svgPaths from "../../imports/svg-1qhhyij44v";
import { playHoverSound, playClickSound } from '../../utils/sounds';

interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "link";
  className?: string;
  icon?: React.ReactNode; // Custom icon to replace default
  hideDefaultIcon?: boolean; // Flag to hide default icon
  isClicked?: boolean; // External control for clicked state
}

function UploadIcon({ color }: { color: string }) {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g>
          <path d={svgPaths.p2efc3b00} fill={color} />
        </g>
      </svg>
    </div>
  );
}



export default function Button({
  children = "New Icon",
  onClick,
  variant = "primary",
  className = "",
  icon,
  hideDefaultIcon = false,
  isClicked: externalIsClicked,
}: ButtonProps) {
  const [internalIsClicked, setInternalIsClicked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isClicked = externalIsClicked !== undefined ? externalIsClicked : internalIsClicked;

  const handleClick = () => {
    playClickSound();
    if (externalIsClicked === undefined) {
      setInternalIsClicked(!internalIsClicked);
    }
    onClick?.();
  };



  // PRIMARY VARIANT - Three States (Idle, Hover, Clicked)
  if (variant === "primary") {
    return (
      <button
        onClick={handleClick}
        onMouseEnter={playHoverSound}
        className={`
          relative transition-all duration-150 ease-out group
          ${!isClicked ? "hover:bg-[#5a5a62]" : ""}
          ${className.includes("rounded") ? "" : "rounded-[12px]"}
          ${className}
        `}
        style={{
          backgroundColor: isClicked
            ? "var(--figma-accent)"
            : "var(--figma-actions-bg)",
          boxShadow: isClicked
            ? "0px 4px 34px 0px rgba(83,191,90,0.4)"
            : "none",
        }}
      >
        <div className="flex flex-row items-center justify-center relative size-full">
          <div className="box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[6px] relative rounded-l-[99px] rounded-r-[8px]">
            {/* Render custom icon if provided, or default icon if not hidden */}
            {icon ? (
              <div
                className={`relative shrink-0 ${!isClicked ? "group-hover:[&_svg_path]:fill-[#53bf5a] [&_svg_path]:transition-colors [&_svg_path]:duration-150 [&_svg_path]:ease-out" : ""}`}
              >
                {icon}
              </div>
            ) : !hideDefaultIcon ? (
              <div className="relative shrink-0 size-[16px]">
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 16 16"
                >
                  <g>
                    <path
                      d={svgPaths.p2efc3b00}
                      className={`transition-colors duration-150 ease-out ${!isClicked ? "group-hover:fill-[#53bf5a]" : ""}`}
                      style={{
                        fill: isClicked
                          ? "var(--figma-text-icons-dark)"
                          : "var(--figma-text-icons-light)",
                      }}
                    />
                  </g>
                </svg>
              </div>
            ) : null}
            <div
              className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap transition-colors duration-150 ease-out"
              style={{
                color: isClicked
                  ? "var(--figma-text-icons-dark)"
                  : "var(--figma-text-icons-light)",
              }}
            >
              <p
                className={`leading-[18px] whitespace-pre ${!isClicked ? "group-hover:!text-[#53bf5a]" : ""}`}
              >
                {children}
              </p>
            </div>
          </div>
        </div>
      </button>
    );
  }

  // SECONDARY VARIANT - Three States
  if (variant === "secondary") {
    return (
      <button
        onClick={handleClick}
        onMouseEnter={playHoverSound}
        className={`
          relative rounded-[6px] transition-all duration-150 ease-out group
          ${className}
        `}
        style={{
          backgroundColor: isClicked
            ? "var(--figma-text-icons-dark)"
            : "var(--figma-actions-bg)",
          border: isClicked
            ? "1px solid var(--figma-accent)"
            : "none",
        }}
      >
        <div className="flex flex-row items-center justify-center relative size-full">
          <div className="box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative">
            {/* Render custom icon if provided, or default icon if not hidden */}
            {icon ? (
              icon
            ) : !hideDefaultIcon ? (
              <div className="relative shrink-0 size-[16px]">
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 16 16"
                >
                  <g>
                    <path
                      d={svgPaths.p2efc3b00}
                      fill="var(--figma-text-icons-light)"
                      className="group-hover:fill-[#53bf5a] transition-colors duration-150 ease-out"
                    />
                  </g>
                </svg>
              </div>
            ) : null}
            <div
              className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap transition-colors duration-150 ease-out"
              style={{
                color: isClicked
                  ? "var(--figma-accent)"
                  : "var(--figma-text-icons-light)",
              }}
            >
              <p
                className="leading-[18px] whitespace-pre group-hover:!text-[var(--figma-accent)]"
                style={{
                  color: isClicked
                    ? "var(--figma-accent)"
                    : undefined,
                }}
              >
                {children}
              </p>
            </div>
          </div>
        </div>
      </button>
    );
  }

  // LINK VARIANT - Three States
  if (variant === "link") {
    return (
      <button
        onClick={handleClick}
        onMouseDown={(e) => e.currentTarget.blur()} // Fix: Remove focus immediately on click
        onMouseEnter={() => {
          playHoverSound();
          setIsHovered(true);
        }}
        onMouseLeave={() => setIsHovered(false)}
        className={`
          relative rounded-[12px] transition-all duration-150 ease-out group
          ${className}
        `}
        style={{
          backgroundColor: "transparent",
        }}
      >
        <div className="box-border content-stretch flex font-['Orbit:Regular',_sans-serif] gap-[2px] items-center justify-center leading-[0] not-italic px-0 py-[3px] relative size-full text-[13px] text-nowrap">
          {(isHovered || isClicked) && (
            <div
              className="relative shrink-0 transition-all duration-150 ease-out"
              style={{
                color: "#53bf5a",
                textShadow: "#4dff4c 0px 2px 14px",
              }}
            >
              <p className="leading-[18px] text-nowrap whitespace-pre">..]</p>
            </div>
          )}
          <div
            className="relative shrink-0 transition-all duration-150 ease-out"
            style={{
              color: (isHovered || isClicked) ? "#53bf5a" : "#5b5b5b",
              textShadow: (isHovered || isClicked)
                ? "#4dff4c 0px 2px 14px"
                : "none",
            }}
          >
            <p className="leading-[18px] text-nowrap whitespace-pre">{children}</p>
          </div>
          {(isHovered || isClicked) && (
            <div
              className="relative shrink-0 transition-all duration-150 ease-out"
              style={{
                color: "#53bf5a",
                textShadow: "#4dff4c 0px 2px 14px",
              }}
            >
              <p className="leading-[18px] text-nowrap whitespace-pre">[..</p>
            </div>
          )}
        </div>
      </button>
    );
  }



  // Default fallback
  return (
    <button onClick={handleClick} onMouseEnter={playHoverSound} className={className}>
      {children}
    </button>
  );
}