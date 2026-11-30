import type { CSSProperties } from 'react';

interface V2xLogoProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Geometric "V" network-node emblem for v2x-ui.
 */
export function V2xLogo({ size = 28, className, style }: V2xLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="v2x-grad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="55%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="9"
        fill="url(#v2x-grad)"
        fillOpacity="0.14"
        stroke="url(#v2x-grad)"
        strokeWidth="1.5"
      />
      <path
        d="M10.5 11.5L18 25.5L25.5 11.5"
        stroke="url(#v2x-grad)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10.5" cy="11.5" r="2.2" fill="#60a5fa" />
      <circle cx="25.5" cy="11.5" r="2.2" fill="#60a5fa" />
      <circle cx="18" cy="25.5" r="2.5" fill="#3b82f6" />
    </svg>
  );
}
