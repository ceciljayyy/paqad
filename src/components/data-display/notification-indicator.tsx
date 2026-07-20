import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";

export function NotificationIndicator({ count = 0 }: { count?: number }) {
  return (
    <Button type="button" variant="outline" size="icon" aria-label={`${count} unread notifications`} className="relative">
      <Bell className="h-4 w-4" aria-hidden="true" />
      {count > 0 ? (
        <span className="absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-[var(--danger-red)] px-1 text-xs font-semibold text-white">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Button>
  );
}
