import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type LinkRowProps = {
  title: string;
  description: string;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
  /** "card" = bordered box, "plain" = borderless row (put inside a divide-y list) */
  variant?: "card" | "plain";
  tone?: "default" | "danger";
};

const styles = {
  card: "rounded-xl border border-slate-100 px-3 py-2.5",
  plain: "rounded-lg px-1 py-2.5",
};

const tones = {
  default: {
    hover: "hover:bg-emerald-50/70",
    title: "text-slate-900",
    description: "text-slate-500",
  },
  danger: {
    hover: "hover:bg-red-50",
    title: "text-red-600",
    description: "text-red-400",
  },
};

export function LinkRow({
  title,
  description,
  icon,
  href,
  onClick,
  variant = "card",
  tone = "default",
}: LinkRowProps) {
  const t = tones[tone];

  const className = cn(
    "flex w-full items-center gap-3   text-left transition-colors",
    styles[variant],
    t.hover,
  );

  const content = (
    <>
      <span className="flex size-8 shrink-0 items-center justify-center">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block truncate text-[13px]  font-sans font-medium",
            t.title,
          )}
        >
          {title}
        </span>
        <span
          className={cn("block truncate text-[11px] font-sans ", t.description)}
        >
          {description}
        </span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-slate-400" />
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}
