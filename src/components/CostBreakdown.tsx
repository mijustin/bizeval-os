import type { Costs } from "@/types/opportunity";
import { formatCurrency } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

export function CostBreakdown({ costs }: { costs: Costs }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h3 className="text-lg font-semibold">Cost Assessment</h3>
        <StatusBadge signal={costs.costSignal} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <h4 className="font-medium mb-3">Startup Costs</h4>
          <div className="text-2xl font-bold mb-4">{formatCurrency(costs.startup.total)}</div>
          <div className="space-y-2">
            {costs.startup.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-[var(--color-muted-foreground)]">{item.item}</span>
                <span>{formatCurrency(item.cost)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border p-4">
          <h4 className="font-medium mb-3">Monthly Costs</h4>
          <div className="text-2xl font-bold mb-4">{formatCurrency(costs.monthly.total)}<span className="text-sm font-normal text-[var(--color-muted-foreground)]">/mo</span></div>
          <div className="space-y-2">
            {costs.monthly.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-[var(--color-muted-foreground)]">{item.item}</span>
                <span>{formatCurrency(item.cost)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <div className="text-sm text-[var(--color-muted-foreground)]">6-Month Burn</div>
          <div className="text-xl font-bold mt-1">{formatCurrency(costs.sixMonthBurn)}</div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-[var(--color-muted-foreground)]">Year 3 Sustainability</div>
          <div className="text-sm mt-1">{costs.yearThreeSustainability}</div>
        </div>
      </div>
    </div>
  );
}
