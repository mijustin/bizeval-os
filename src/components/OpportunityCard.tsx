import { Link } from "react-router-dom";
import type { OpportunityMeta, Signal } from "@/types/opportunity";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import { StatusBadge } from "./StatusBadge";
import { formatDate, getPhaseOrder } from "@/lib/data";

const phaseLabels: Record<string, string> = {
  overview: "Overview",
  "market-research": "Market Research",
  "founder-fit": "Founder Fit",
  "cost-analysis": "Cost Analysis",
  "financial-forecast": "Financial Forecast",
  complete: "Complete",
};

export function OpportunityCard({ meta, signal }: { meta: OpportunityMeta; signal?: Signal }) {
  const progress = getPhaseOrder(meta.phase);
  const totalPhases = 6;

  return (
    <Link to={`/opportunity/${meta.slug}`}>
      <Card className="hover:border-[var(--color-muted-foreground)] transition-colors cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>{meta.title}</CardTitle>
            {signal && <StatusBadge signal={signal} />}
          </div>
          <CardDescription>
            {meta.status === "active" ? `Phase: ${phaseLabels[meta.phase] ?? meta.phase}` : meta.status === "kept" ? "Kept for comparison" : "Archived"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex gap-1">
              {Array.from({ length: totalPhases }).map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${i < progress ? "bg-[var(--color-go)]" : "bg-[var(--color-muted)]"}`}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs text-[var(--color-muted-foreground)]">
              <span>{progress}/{totalPhases} phases</span>
              <span>{formatDate(meta.updatedAt)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
