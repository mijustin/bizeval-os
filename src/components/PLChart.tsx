import type { Forecast } from "@/types/opportunity";
import { formatCurrency } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";

export function PLChart({ forecast }: { forecast: Forecast }) {
  const data = forecast.periods.map((p) => ({
    name: p.label,
    Revenue: p.cumulative.revenue,
    Costs: p.cumulative.costs,
    Profit: p.cumulative.profit,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h3 className="text-lg font-semibold">Financial Forecast</h3>
        <StatusBadge signal={forecast.forecastSignal} />
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border p-4">
          <div className="text-sm text-[var(--color-muted-foreground)]">Pricing</div>
          <div className="text-xl font-bold mt-1">{formatCurrency(forecast.assumptions.pricing)}<span className="text-sm font-normal text-[var(--color-muted-foreground)]">/mo</span></div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-[var(--color-muted-foreground)]">Growth Rate</div>
          <div className="text-xl font-bold mt-1">{(forecast.assumptions.monthlyGrowthRate * 100).toFixed(0)}%<span className="text-sm font-normal text-[var(--color-muted-foreground)]">/mo</span></div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-[var(--color-muted-foreground)]">Churn Rate</div>
          <div className="text-xl font-bold mt-1">{(forecast.assumptions.churnRate * 100).toFixed(1)}%<span className="text-sm font-normal text-[var(--color-muted-foreground)]">/mo</span></div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-[var(--color-muted-foreground)]">Break-Even</div>
          <div className="text-xl font-bold mt-1">{forecast.breakEvenMonth ? `Month ${forecast.breakEvenMonth}` : "N/A"}</div>
        </div>
      </div>

      <div className="rounded-lg border p-4" style={{ height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} />
            <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickFormatter={(v: number) => formatCurrency(v)} />
            <Tooltip
              contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "0.5rem" }}
              labelStyle={{ color: "var(--color-foreground)" }}
              formatter={(value: number) => formatCurrency(value)}
            />
            <Legend />
            <ReferenceLine y={0} stroke="var(--color-muted-foreground)" />
            <Bar dataKey="Revenue" fill="var(--color-go)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Costs" fill="var(--color-nogo)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Profit" fill="var(--color-caution)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 pr-4 font-medium">Period</th>
              <th className="text-right py-2 px-4 font-medium">Customers</th>
              <th className="text-right py-2 px-4 font-medium">Revenue</th>
              <th className="text-right py-2 px-4 font-medium">Costs</th>
              <th className="text-right py-2 px-4 font-medium">Profit</th>
              <th className="text-right py-2 pl-4 font-medium">Cumulative</th>
            </tr>
          </thead>
          <tbody>
            {forecast.periods.map((p) => (
              <tr key={p.label} className="border-b border-[var(--color-border)]">
                <td className="py-2 pr-4">{p.label}</td>
                <td className="text-right py-2 px-4">{p.customers}</td>
                <td className="text-right py-2 px-4">{formatCurrency(p.revenue)}</td>
                <td className="text-right py-2 px-4">{formatCurrency(p.costs)}</td>
                <td className={`text-right py-2 px-4 ${p.profit >= 0 ? "text-[var(--color-go)]" : "text-[var(--color-nogo)]"}`}>{formatCurrency(p.profit)}</td>
                <td className={`text-right py-2 pl-4 ${p.cumulative.profit >= 0 ? "text-[var(--color-go)]" : "text-[var(--color-nogo)]"}`}>{formatCurrency(p.cumulative.profit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
