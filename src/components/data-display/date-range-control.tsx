import { CalendarDays } from "lucide-react";
import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface DateRangeControlProps {
  fromProps?: InputHTMLAttributes<HTMLInputElement>;
  toProps?: InputHTMLAttributes<HTMLInputElement>;
  className?: string;
}

export function DateRangeControl({ fromProps, toProps, className }: DateRangeControlProps) {
  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row sm:items-center", className)}>
      <label className="flex h-10 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm">
        <CalendarDays className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <span className="text-muted-foreground">From</span>
        <input type="date" className="bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-ring" {...fromProps} />
      </label>
      <label className="flex h-10 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm">
        <span className="text-muted-foreground">To</span>
        <input type="date" className="bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-ring" {...toProps} />
      </label>
    </div>
  );
}
