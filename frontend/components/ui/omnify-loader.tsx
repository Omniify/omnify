import { OmnifyLogo, OmnifyMark, brandName } from "./omnify-logo";
import styles from "./omnify-loader.module.css";

type LoaderProps = {
  variant?: "screen" | "intro" | "inline";
  label?: string;
};

export function OmnifyLoader({
  variant = "screen",
  label = "Opening " + brandName,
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
        {variant === "inline" ? (
          <>
            <OmnifyMark decorative />
            <span>{label}…</span>
          </>
        ) : (
          <>
            <OmnifyLogo stacked />
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
          </>
        )}
      </div>
    </div>
  );
}
