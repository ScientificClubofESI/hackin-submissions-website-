"use client";

import { useId } from "react";

export default function AnimatedHourglass({
  className = "",
  color = "#02153B",
}) {
  const uid = useId().replace(/:/g, "");
  const topClipId = `hg_top_${uid}`;
  const bottomClipId = `hg_bottom_${uid}`;

  return (
    <svg
      viewBox="0 0 24 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`hourglass-flip ${className}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={topClipId}>
          <path d="M5 4H19C19 9.5 13.6 12.6 13.6 17C13.6 17 10.4 17 10.4 17C10.4 12.6 5 9.5 5 4Z" />
        </clipPath>
        <clipPath id={bottomClipId}>
          <path d="M10.4 17C10.4 21.4 5 24.5 5 30H19C19 24.5 13.6 21.4 13.6 17H10.4Z" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${topClipId})`}>
        <rect
          x="4"
          y="4"
          width="16"
          height="13"
          fill={color}
          fillOpacity="0.85"
          className="hourglass-sand-top"
        />
      </g>

      <g clipPath={`url(#${bottomClipId})`}>
        <rect
          x="4"
          y="17"
          width="16"
          height="13"
          fill={color}
          fillOpacity="0.9"
          className="hourglass-sand-bottom"
        />
      </g>

      <line
        x1="12"
        y1="17"
        x2="12"
        y2="29.5"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="2 2"
        className="hourglass-sand-stream"
      />

      <path
        d="M4.5 3.5H19.5C19.5 9.6 13.6 12.8 13.6 17C13.6 21.2 19.5 24.4 19.5 30.5H4.5C4.5 24.4 10.4 21.2 10.4 17C10.4 12.8 4.5 9.6 4.5 3.5Z"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 3.5H21M3 30.5H21"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
