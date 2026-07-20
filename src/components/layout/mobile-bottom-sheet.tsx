"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

interface MobileBottomSheetProps {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose?: () => void;
}

export function MobileBottomSheet({
  open,
  title,
  children,
  onClose,
}: MobileBottomSheetProps) {
  if (!open) {
    return null;
  }

  return (
    <section className="fixed inset-0 z-40 flex items-end bg-black/35 sm:hidden" aria-label={title}>
      <div className="max-h-[80vh] w-full overflow-auto rounded-t-2xl border border-border bg-card p-4 text-card-foreground shadow-xl">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-muted-foreground/35" />
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <Button type="button" variant="ghost" size="icon" aria-label="Close sheet" onClick={onClose}>
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </section>
  );
}
