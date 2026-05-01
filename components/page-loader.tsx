"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setVisible(true);
    setFadeOut(false);

    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 900);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className={`page-loader${fadeOut ? " page-loader--out" : ""}`} aria-hidden="true">
      {/* Backdrop glow */}
      <div className="page-loader__glow" />

      {/* Ring stack */}
      <div className="page-loader__rings">
        <span className="page-loader__ring page-loader__ring--outer" />
        <span className="page-loader__ring page-loader__ring--mid" />
        <span className="page-loader__ring page-loader__ring--inner" />

        {/* Centre monogram */}
        <div className="page-loader__mono">
          <svg width="44" height="44" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 2.5L34 11V27L19 35.5L4 27V11L19 2.5Z"
              stroke="oklch(0.75 0.15 180)" strokeWidth="1.5"
              fill="oklch(0.75 0.15 180 / 0.12)" />
            <path d="M19 7.5L29.5 13.5V25.5L19 31.5L8.5 25.5V13.5L19 7.5Z"
              stroke="oklch(0.75 0.15 180)" strokeWidth="0.6"
              strokeDasharray="2 2" fill="none" opacity="0.5" />
            <circle cx="19" cy="2.5"  r="1.2" fill="oklch(0.75 0.15 180)" />
            <circle cx="34" cy="11"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
            <circle cx="34" cy="27"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
            <circle cx="19" cy="35.5" r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
            <circle cx="4"  cy="27"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
            <circle cx="4"  cy="11"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
            <text x="19" y="22.5" textAnchor="middle" fontSize="10" fontWeight="800"
              fontFamily="monospace" fill="oklch(0.75 0.15 180)" letterSpacing="0.5">VR</text>
          </svg>
        </div>
      </div>

      {/* Name + progress bar */}
      <p className="page-loader__name">Vigneswar R</p>
      <div className="page-loader__bar">
        <span className="page-loader__bar-fill" />
      </div>
    </div>
  );
}
