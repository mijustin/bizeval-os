import type { Opportunity, OpportunityMeta, MarketResearch, FounderFit, Costs, Forecast } from "@/types/opportunity";

const BASE_PATH = "/opportunities";

async function fetchJson<T>(path: string): Promise<T | undefined> {
  try {
    const res = await fetch(path);
    if (!res.ok) return undefined;
    return await res.json();
  } catch {
    return undefined;
  }
}

async function fetchText(path: string): Promise<string | undefined> {
  try {
    const res = await fetch(path);
    if (!res.ok) return undefined;
    return await res.text();
  } catch {
    return undefined;
  }
}

export async function listOpportunities(): Promise<OpportunityMeta[]> {
  const index = await fetchJson<{ opportunities: string[] }>(`${BASE_PATH}/index.json`);
  if (!index) return [];
  const metas = await Promise.all(
    index.opportunities.map((slug) => fetchJson<OpportunityMeta>(`${BASE_PATH}/${slug}/meta.json`))
  );
  return metas.filter((m): m is OpportunityMeta => m !== undefined);
}

export async function loadOpportunity(slug: string): Promise<Opportunity | null> {
  const meta = await fetchJson<OpportunityMeta>(`${BASE_PATH}/${slug}/meta.json`);
  if (!meta) return null;

  const [overview, marketResearch, marketResearchMd, founderFit, founderFitMd, costs, costsMd, forecast, forecastMd, report] = await Promise.all([
    fetchText(`${BASE_PATH}/${slug}/overview.md`),
    fetchJson<MarketResearch>(`${BASE_PATH}/${slug}/market-research.json`),
    fetchText(`${BASE_PATH}/${slug}/market-research.md`),
    fetchJson<FounderFit>(`${BASE_PATH}/${slug}/founder-fit.json`),
    fetchText(`${BASE_PATH}/${slug}/founder-fit.md`),
    fetchJson<Costs>(`${BASE_PATH}/${slug}/costs.json`),
    fetchText(`${BASE_PATH}/${slug}/costs.md`),
    fetchJson<Forecast>(`${BASE_PATH}/${slug}/forecast.json`),
    fetchText(`${BASE_PATH}/${slug}/forecast.md`),
    fetchText(`${BASE_PATH}/${slug}/report.md`),
  ]);

  return { meta, overview, marketResearch, marketResearchMd, founderFit, founderFitMd, costs, costsMd, forecast, forecastMd, report };
}

export function getPhaseOrder(phase: OpportunityMeta["phase"]): number {
  const order: Record<string, number> = {
    overview: 1,
    "market-research": 2,
    "founder-fit": 3,
    "cost-analysis": 4,
    "financial-forecast": 5,
    complete: 6,
  };
  return order[phase] ?? 0;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
