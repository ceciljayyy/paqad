import Image from "next/image";

import { cn } from "@/lib/utils";

interface UserAvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

export function UserAvatar({ name, src, size = "md", className }: UserAvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--deep-navy)] font-semibold text-white ring-2 ring-white dark:ring-background",
        sizeClasses[size],
        className,
      )}
      aria-label={name}
    >
      {src ? (
        <Image src={src} alt="" width={48} height={48} className="h-full w-full object-cover" />
      ) : (
        initials
      )}
    </span>
  );
}
