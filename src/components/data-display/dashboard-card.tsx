import { MoreHorizontal } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  subtitle?: string;
  actionMenu?: ReactNode;
  children: ReactNode;
  padding?: "sm" | "md" | "lg";
  dark?: boolean;
  className?: string;
}

export function DashboardCard({
  title,
  subtitle,
  actionMenu,
  children,
  padding = "md",
  dark = false,
  className,
}: DashboardCardProps) {
  return (
    <section
      className={cn(
        "rounded-lg border shadow-sm",
        dark
          ? "border-white/10 bg-[var(--deep-navy)] text-white shadow-black/10"
          : "border-border bg-card text-card-foreground",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-current/10 px-5 py-4">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {subtitle ? (
            <p className={cn("mt-1 text-sm", dark ? "text-white/70" : "text-muted-foreground")}>
              {subtitle}
            </p>
          ) : null}
        </div>
        {actionMenu ?? (
          <Button
            type="button"
            variant={dark ? "secondary" : "ghost"}
            size="icon"
            aria-label={`${title} actions`}
            className={dark ? "bg-white/10 text-white hover:bg-white/15" : undefined}
          >
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
      <div
        className={cn(
          padding === "sm" && "p-4",
          padding === "md" && "p-5",
          padding === "lg" && "p-6",
        )}
      >
        {children}
      </div>
    </section>
  );
}
