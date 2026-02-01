import React from "react";

interface DownloadRecordingIconProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  stroke?: string;
  strokeWidth?: string | number;
}

export function DownloadRecordingIcon({
  className = "",
  width = 20,
  height = 20,
  stroke = "#444",
  strokeWidth = 1.5,
}: DownloadRecordingIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Video/Recording icon */}
      <rect
        x="3"
        y="6"
        width="12"
        height="12"
        rx="2"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 10L19 7V17L15 14"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Download arrow */}
      <path
        d="M12 18V21"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 20L12 23L15 20"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default DownloadRecordingIcon;
