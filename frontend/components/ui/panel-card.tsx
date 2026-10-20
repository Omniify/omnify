import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PanelCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function PanelCard({
  title,
  description,
  children,
  className,
}: PanelCardProps) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-slate-200 font-sans bg-white p-3 shadow-sm",
        className,
      )}
    >
      <header className="mb-2">
        <h2 className="text-[16px] font-sans font-semibold text-slate-900">
          {title}
        </h2>
        {description && (
          <p className="mt-0.5 text-xs font-sans text-slate-500">
            {description}
          </p>
        )}
      </header>
      {children}
    </section>
  );
}
