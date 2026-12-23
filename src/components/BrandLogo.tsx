import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Custom geometric crest combining a refined Sigma motif and hairline double frame
 * for Raj Sir Math Academy.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="rsmaGoldStroke" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f3e2a7" />
        <stop offset="52%" stopColor="#d4af37" />
        <stop offset="100%" stopColor="#9f7a18" />
      </linearGradient>
    </defs>
    {/* Outer chamfered frame */}
    <rect
      x="1.5"
      y="1.5"
      width="37"
      height="37"
      rx="9"
      fill="#090d14"
      stroke="url(#rsmaGoldStroke)"
      strokeWidth="1.25"
    />
    {/* Subtle inner hairline border */}
    <rect
      x="4.5"
      y="4.5"
      width="31"
      height="31"
      rx="6.5"
      stroke="url(#rsmaGoldStroke)"
      strokeOpacity="0.28"
      strokeWidth="0.75"
    />
    {/* Stylized Sigma (∑) */}
    <path
      d="M19.5 12H11.5L16.5 20L11.5 28H19.5"
      stroke="url(#rsmaGoldStroke)"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Stylized geometric R */}
    <path
      d="M22.5 28V12H26.4C28.4 12 29.7 13.2 29.7 15.2C29.7 17.2 28.4 18.4 26.4 18.4H22.5M25.6 18.4L29.9 28"
      stroke="url(#rsmaGoldStroke)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Minimal corner serif accent */}
    <path
      d="M18.8 10.6L19.5 12L18.8 13.4M18.8 26.6L19.5 28L18.8 29.4"
      stroke="#f0dfa8"
      strokeOpacity="0.6"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
