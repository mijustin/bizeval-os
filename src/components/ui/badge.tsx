import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variant === "default" && "border-transparent bg-[var(--color-primary)] text-[var(--color-primary-foreground)]",
        variant === "secondary" && "border-transparent bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)]",
        variant === "outline" && "text-[var(--color-foreground)]",
        className
      )}
      {...props}
    />
  );
}
