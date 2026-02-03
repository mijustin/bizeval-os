import { useEffect, useState } from "react";
import type { Opportunity } from "@/types/opportunity";
import { listOpportunities, loadOpportunity } from "@/lib/data";
import { ComparisonTable } from "@/components/ComparisonTable";

export function ComparePage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const metas = await listOpportunities();
      const kept = metas.filter((m) => m.status === "kept");
      const opps = (await Promise.all(kept.map((m) => loadOpportunity(m.slug)))).filter((o): o is Opportunity => o !== null);
      setOpportunities(opps);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="text-[var(--color-muted-foreground)]">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Compare Ideas</h1>
        <p className="text-[var(--color-muted-foreground)] mt-1">Side-by-side comparison of kept opportunities</p>
      </div>
      <ComparisonTable opportunities={opportunities} />
    </div>
  );
}
