import styles from "./omnify-loader.module.css";

type LoaderProps = {
  variant?: "screen" | "intro" | "inline";
  label?: string;
};

// With a circumference of 300, each of the three arcs owns one third.
// The arc centers rotate into position before the strokes shrink to dots.
const arcs = [
  { angle: 150, color: "#066b55" },
  { angle: -90, color: "#17b980" },
  { angle: 30, color: "#099669" },
];

export function OmnifyLoader({
  variant = "screen",
  label = "Opening Omnify",
}: LoaderProps) {
  const intro = variant === "intro";
  return (
    <div
      className={styles[variant]}
      role={intro ? undefined : "status"}
      aria-hidden={intro || undefined}
      aria-label={intro ? undefined : label}
      data-omnify-loader={variant}
    >
      <div className={styles.lockup} aria-hidden="true">
        <svg viewBox="0 0 160 160" fill="none" className={styles.symbol}>
          <g className={styles.ripples} stroke="currentColor">
            <circle cx="80" cy="80" r="53" />
            <circle cx="80" cy="80" r="53" />
          </g>
          <g className={styles.spin}>
            {arcs.map(({ angle, color }) => (
              <g key={angle} className={styles.piece}>
                <g transform={`rotate(${angle} 80 80)`}>
                  <circle
                    className={styles.arc}
                    cx="80"
                    cy="80"
                    r="32"
                    stroke={color}
                    strokeWidth="16"
                    strokeLinecap="round"
                    pathLength="300"
                  />
                </g>
              </g>
            ))}
          </g>
        </svg>
        {variant === "inline" ? (
          <span>{label}…</span>
        ) : (
          <span className={styles.name}>
            Omni<span>fy</span>
          </span>
        )}
      </div>
    </div>
  );
}
