import React from 'react';

interface LogoProps {
  className?: string;
  width?: number | string;
  height?: number | string;
}

export default function Logo({ className = '', width = 48, height = 48 }: LogoProps) {
  return (
    <svg 
      className={className} 
      width={width} 
      height={height} 
      viewBox="0 0 72 72" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Shield glow */}
      <path 
        d="M36 10 L58 22 L58 46 Q58 58 36 64 Q14 58 14 46 L14 22 Z"
        fill="rgba(59,112,242,0.2)" 
        stroke="rgba(59,112,242,0.4)" 
        strokeWidth="0.5"
      />
      {/* Shield body */}
      <path 
        d="M36 16 L54 26 L54 45 Q54 54 36 59 Q18 54 18 45 L18 26 Z"
        fill="#1B4FD8"
      />
      {/* Book left page */}
      <path 
        d="M36 26 L26 29 L26 48 Q30 46 36 46 Z"
        fill="rgba(255,255,255,0.92)"
      />
      {/* Book right page */}
      <path 
        d="M36 26 L46 29 L46 48 Q42 46 36 46 Z"
        fill="rgba(255,255,255,0.70)"
      />
      {/* Amber spine */}
      <rect x="35" y="26" width="2" height="20" fill="#F59E0B"/>
      {/* Star cap */}
      <circle cx="36" cy="21" r="3" fill="#F59E0B"/>
    </svg>
  );
}
