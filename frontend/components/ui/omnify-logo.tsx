import * as React from "react";
import { cn } from "@/lib/utils";

type OmnifyMarkProps = React.SVGProps<SVGSVGElement> & { size?: number };

export function OmnifyMark({
  size = 40,
  className,
  ...props
}: OmnifyMarkProps) {
  const id = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="Omnify"
      className={cn("shrink-0", className)}
      {...props}
    >
      <defs>
        <linearGradient
          id={`${id}-ring`}
          x1="8"
          y1="6"
          x2="56"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#3FBF7F" />
          <stop offset="0.45" stopColor="#14935B" />
          <stop offset="1" stopColor="#075C38" />
        </linearGradient>
        <linearGradient
          id={`${id}-shine`}
          x1="14"
          y1="10"
          x2="40"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E4F4EB" />
        </radialGradient>
        <filter id={`${id}-drop`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow
            dx="0"
            dy="1.6"
            stdDeviation="1.6"
            floodColor="#075C38"
            floodOpacity="0.28"
          />
        </filter>
      </defs>
      <g filter={`url(#${id}-drop)`}>
        <circle cx="32" cy="32" r="25" fill={`url(#${id}-ring)`} />
      </g>
      <circle
        cx="32"
        cy="32"
        r="25"
        stroke={`url(#${id}-shine)`}
        strokeWidth="1.4"
      />
      <circle cx="32" cy="32" r="11.5" fill="#06462B" opacity="0.35" />
      <circle cx="32" cy="32.6" r="10.8" fill={`url(#${id}-core)`} />
      <path
        d="M13.5 24.5A20 20 0 0 1 28 12.6"
        stroke="#fff"
        strokeOpacity="0.32"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OmnifyLogo({
  size = 40,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <OmnifyMark size={size} />
      {/* wordmark hides automatically when the sidebar collapses to icons */}
      <span
        className="bg-gradient-to-b from-[#14935B] font-sans to-[#075C38] bg-clip-text   font-semibold leading-none tracking-tight text-transparent group-data-[collapsible=icon]:hidden"
        style={{ fontSize: size * 0.8 }}
      >
        Omnify
      </span>
    </div>
  );
}
