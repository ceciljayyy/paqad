"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ResponsiveDrawerProps {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose?: () => void;
  className?: string;
}

export function ResponsiveDrawer({
  open,
  title,
  children,
  onClose,
  className,
}: ResponsiveDrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <aside className="fixed inset-0 z-40 bg-black/35" aria-label={title}>
      <div
        className={cn(
          "ml-auto flex h-full w-full max-w-md flex-col border-l border-border bg-card text-card-foreground shadow-xl",
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <Button type="button" variant="ghost" size="icon" aria-label="Close drawer" onClick={onClose}>
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="flex-1 overflow-auto p-4">{children}</div>
      </div>
    </aside>
  );
}
