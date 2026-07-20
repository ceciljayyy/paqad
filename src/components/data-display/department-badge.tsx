import { Building2 } from "lucide-react";

import { cn } from "@/lib/utils";

export function DepartmentBadge({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground",
        className,
      )}
    >
      <Building2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
      {name}
    </span>
  );
}
