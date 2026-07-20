import Image from "next/image";

import { cn } from "@/lib/utils";

interface PaqadLogoProps {
  variant?: "full" | "compact";
  width?: number;
  className?: string;
  priority?: boolean;
}

export function PaqadLogo({
  variant = "full",
  width = variant === "compact" ? 44 : 148,
  className,
  priority = false,
}: PaqadLogoProps) {
  const height = Math.round(width * (variant === "compact" ? 1 : 0.32));

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-white/95 p-1 shadow-sm ring-1 ring-black/5 dark:bg-white",
        variant === "compact" && "justify-center",
        className,
      )}
      style={{ width: `${width}px` }}
    >
      <Image
        src="/brand/paqad-logo.png"
        alt="Paqad"
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full object-contain"
      />
    </span>
  );
}
