import type { UserRole } from "@/types";

import { cn } from "@/lib/utils";

export function RoleBadge({ role, className }: { role: UserRole; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground ring-1 ring-inset ring-border",
        className,
      )}
    >
      {role.replaceAll("_", " ")}
    </span>
  );
}
