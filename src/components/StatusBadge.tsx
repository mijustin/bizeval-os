import type { Signal } from "@/types/opportunity";
import { cn } from "@/lib/utils";

const config: Record<Signal, { label: string; className: string }> = {
  go: { label: "Go", className: "bg-[var(--color-go)]/15 text-[var(--color-go)] border-[var(--color-go)]/30" },
  caution: { label: "Caution", className: "bg-[var(--color-caution)]/15 text-[var(--color-caution)] border-[var(--color-caution)]/30" },
  "no-go": { label: "No-Go", className: "bg-[var(--color-nogo)]/15 text-[var(--color-nogo)] border-[var(--color-nogo)]/30" },
};

export function StatusBadge({ signal, className }: { signal: Signal; className?: string }) {
  const c = config[signal];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold", c.className, className)}>
      <span className={cn("h-2 w-2 rounded-full", signal === "go" && "bg-[var(--color-go)]", signal === "caution" && "bg-[var(--color-caution)]", signal === "no-go" && "bg-[var(--color-nogo)]")} />
      {c.label}
    </span>
  );
}
