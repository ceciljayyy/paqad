import type { ReactNode } from "react";

import { SearchInput } from "@/components/data-display/search-input";
import { cn } from "@/lib/utils";

interface DataTableToolbarProps {
  searchPlaceholder?: string;
  filters?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function DataTableToolbar({
  searchPlaceholder = "Search records",
  filters,
  actions,
  className,
}: DataTableToolbarProps) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", className)}>
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput placeholder={searchPlaceholder} className="w-full sm:max-w-xs" />
        {filters}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}
