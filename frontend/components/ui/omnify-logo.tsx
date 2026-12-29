import Image from "next/image";
import { cn } from "@/lib/utils";
import styles from "./omnify-logo.module.css";

export const brandName = "Omnify";

export function OmnifyMark({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <Image
      src="/images/omnify.svg"
      alt={decorative ? "" : brandName}
      width={64}
      height={64}
      unoptimized
      loading="eager"
      className={cn(styles.mark, className)}
    />
  );
}

export function OmnifyLogo({
  className,
  stacked = false,
}: {
  className?: string;
  stacked?: boolean;
}) {
  return (
    <span
      data-omnify-logo=""
      className={cn(styles.logo, stacked && styles.stacked, className)}
    >
      <OmnifyMark decorative />
      <span>{brandName}</span>
    </span>
  );
}
