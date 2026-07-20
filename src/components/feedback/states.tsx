import { AlertTriangle, Inbox, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface StateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: StateProps) {
  return (
    <div className={cn("rounded-lg border border-dashed border-border bg-card p-8 text-center", className)}>
      <Inbox className="mx-auto h-9 w-9 text-primary" aria-hidden="true" />
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      {description ? <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ title, description, action, className }: StateProps) {
  return (
    <div className={cn("rounded-lg border border-red-200 bg-red-50 p-6 text-red-900 dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-100", className)}>
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <h2 className="font-semibold">{title}</h2>
          {description ? <p className="mt-1 text-sm leading-6 opacity-80">{description}</p> : null}
          {action ? <div className="mt-4">{action}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function LoadingState({
  title = "Loading",
  description,
  className,
}: Partial<StateProps>) {
  return (
    <div className={cn("flex items-center gap-3 rounded-lg border border-border bg-card p-5", className)} role="status">
      <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
      <div>
        <p className="font-medium">{title}</p>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
    </div>
  );
}

export function RetryButton({ onClick }: { onClick?: () => void }) {
  return (
    <Button type="button" variant="outline" onClick={onClick}>
      Retry
    </Button>
  );
}
