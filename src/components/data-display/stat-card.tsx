import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  progress?: number;
  loading?: boolean;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  progress,
  loading = false,
  className,
}: StatCardProps) {
  if (loading) {
    return (
      <div
        className={cn(
          "rounded-lg border border-border bg-card p-5 shadow-sm",
          className,
        )}
        aria-label={`${title} loading`}
      >
        <div className="h-4 w-28 animate-pulse rounded bg-muted" />
        <div className="mt-4 h-8 w-20 animate-pulse rounded bg-muted" />
        <div className="mt-4 h-2 w-full animate-pulse rounded bg-muted" />
      </div>
    );
  }

  return (
    <article className={cn("rounded-lg border border-border bg-card p-5 shadow-sm", className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
        </div>
        <span className="rounded-md bg-secondary p-2.5 text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      {trend ? <p className="mt-3 text-sm font-medium text-[var(--success-green)]">{trend}</p> : null}
      {typeof progress === "number" ? (
        <div className="mt-4" aria-label={`${title} progress ${progress}%`}>
          <div className="h-2 rounded-full bg-muted">
            <div
              className="h-2 rounded-full bg-primary transition-all"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      ) : null}
    </article>
  );
}
