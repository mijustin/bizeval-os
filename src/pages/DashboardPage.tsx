import { useEffect, useState } from "react";
import type { OpportunityMeta, Signal } from "@/types/opportunity";
import { listOpportunities, loadOpportunity } from "@/lib/data";
import { OpportunityCard } from "@/components/OpportunityCard";

interface CardData {
  meta: OpportunityMeta;
  signal?: Signal;
}

export function DashboardPage() {
  const [cards, setCards] = useState<CardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const metas = await listOpportunities();
      const cardData = await Promise.all(
        metas.map(async (meta) => {
          const opp = await loadOpportunity(meta.slug);
          let signal: Signal | undefined;
          if (opp?.forecast) signal = opp.forecast.forecastSignal;
          else if (opp?.costs) signal = opp.costs.costSignal;
          else if (opp?.founderFit) signal = opp.founderFit.overallFit;
          else if (opp?.marketResearch) signal = opp.marketResearch.demandSignal;
          return { meta, signal };
        })
      );
      setCards(cardData);
      setLoading(false);
    }
    load();
  }, []);

  const active = cards.filter((c) => c.meta.status === "active");
  const kept = cards.filter((c) => c.meta.status === "kept");

  if (loading) {
    return <div className="text-[var(--color-muted-foreground)]">Loading opportunities...</div>;
  }

  if (cards.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-2">Welcome to BizEval OS</h1>
        <p className="text-[var(--color-muted-foreground)] mb-6">
          Start evaluating business opportunities with Claude Code.
        </p>
        <div className="inline-block rounded-lg border p-6 text-left">
          <p className="font-medium mb-2">Get started:</p>
          <code className="text-sm bg-[var(--color-muted)] px-2 py-1 rounded">/bizeval:new-opportunity</code>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {active.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">Active Evaluations</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {active.map((c) => <OpportunityCard key={c.meta.slug} meta={c.meta} signal={c.signal} />)}
          </div>
        </section>
      )}
      {kept.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">Kept Ideas</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {kept.map((c) => <OpportunityCard key={c.meta.slug} meta={c.meta} signal={c.signal} />)}
          </div>
        </section>
      )}
    </div>
  );
}
