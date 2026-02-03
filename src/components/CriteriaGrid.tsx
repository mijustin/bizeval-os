import { StatusBadge } from "./StatusBadge";
import type { Signal } from "@/types/opportunity";

interface Criterion {
  label: string;
  signal: Signal;
  summary: string;
}

export function CriteriaGrid({ criteria }: { criteria: Criterion[] }) {
  return (
    <div className="grid gap-3">
      {criteria.map((c) => (
        <div key={c.label} className="flex items-start gap-4 rounded-lg border p-4">
          <div className="flex-shrink-0 pt-0.5">
            <StatusBadge signal={c.signal} />
          </div>
          <div className="min-w-0">
            <div className="font-medium text-sm">{c.label}</div>
            <div className="text-sm text-[var(--color-muted-foreground)] mt-1">{c.summary}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
