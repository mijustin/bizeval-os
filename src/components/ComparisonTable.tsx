import type { Opportunity, Signal } from "@/types/opportunity";
import { StatusBadge } from "./StatusBadge";
import { formatCurrency } from "@/lib/data";
import { Link } from "react-router-dom";

function SignalCell({ signal }: { signal?: Signal }) {
  if (!signal) return <span className="text-[var(--color-muted-foreground)]">-</span>;
  return <StatusBadge signal={signal} />;
}

export function ComparisonTable({ opportunities }: { opportunities: Opportunity[] }) {
  if (opportunities.length === 0) {
    return <div className="text-[var(--color-muted-foreground)] text-center py-8">No ideas to compare. Keep at least 2 evaluated ideas to compare them.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 pr-4 font-medium">Criteria</th>
            {opportunities.map((o) => (
              <th key={o.meta.slug} className="text-center py-3 px-4 font-medium">
                <Link to={`/opportunity/${o.meta.slug}`} className="hover:underline">{o.meta.title}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">Market Demand</td>
            {opportunities.map((o) => (
              <td key={o.meta.slug} className="text-center py-3 px-4"><SignalCell signal={o.marketResearch?.demandSignal} /></td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">Founder Fit</td>
            {opportunities.map((o) => (
              <td key={o.meta.slug} className="text-center py-3 px-4"><SignalCell signal={o.founderFit?.overallFit} /></td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">Cost Feasibility</td>
            {opportunities.map((o) => (
              <td key={o.meta.slug} className="text-center py-3 px-4"><SignalCell signal={o.costs?.costSignal} /></td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">Financial Outlook</td>
            {opportunities.map((o) => (
              <td key={o.meta.slug} className="text-center py-3 px-4"><SignalCell signal={o.forecast?.forecastSignal} /></td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">Startup Costs</td>
            {opportunities.map((o) => (
              <td key={o.meta.slug} className="text-center py-3 px-4 font-mono">{o.costs ? formatCurrency(o.costs.startup.total) : "-"}</td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">Monthly Costs</td>
            {opportunities.map((o) => (
              <td key={o.meta.slug} className="text-center py-3 px-4 font-mono">{o.costs ? formatCurrency(o.costs.monthly.total) : "-"}</td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">Break-Even</td>
            {opportunities.map((o) => (
              <td key={o.meta.slug} className="text-center py-3 px-4">{o.forecast?.breakEvenMonth ? `Month ${o.forecast.breakEvenMonth}` : "-"}</td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="py-3 pr-4 font-medium">3-Year Profit</td>
            {opportunities.map((o) => {
              const threeYear = o.forecast?.periods.find((p) => p.months === 36);
              return (
                <td key={o.meta.slug} className="text-center py-3 px-4 font-mono">
                  {threeYear ? formatCurrency(threeYear.cumulative.profit) : "-"}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
