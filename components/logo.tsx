export function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Vigneswar R Logo"
    >
      {/* Outer hexagon */}
      <path
        d="M19 2.5L34 11V27L19 35.5L4 27V11L19 2.5Z"
        stroke="oklch(0.75 0.15 180)"
        strokeWidth="1.5"
        fill="oklch(0.75 0.15 180 / 0.08)"
      />
      {/* Inner dashed hexagon */}
      <path
        d="M19 7.5L29.5 13.5V25.5L19 31.5L8.5 25.5V13.5L19 7.5Z"
        stroke="oklch(0.75 0.15 180)"
        strokeWidth="0.6"
        strokeDasharray="2 2"
        fill="none"
        opacity="0.5"
      />
      {/* Corner dots */}
      <circle cx="19" cy="2.5"  r="1.2" fill="oklch(0.75 0.15 180)" />
      <circle cx="34" cy="11"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
      <circle cx="34" cy="27"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
      <circle cx="19" cy="35.5" r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
      <circle cx="4"  cy="27"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
      <circle cx="4"  cy="11"   r="1.2" fill="oklch(0.75 0.15 180)" opacity="0.6" />
      {/* VR text */}
      <text
        x="19"
        y="22.5"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        fontFamily="monospace"
        fill="oklch(0.75 0.15 180)"
        letterSpacing="0.5"
      >
        VR
      </text>
    </svg>
  );
}
