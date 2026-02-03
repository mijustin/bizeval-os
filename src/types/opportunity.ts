export type Signal = "go" | "caution" | "no-go";

export interface OpportunityMeta {
  id: string;
  slug: string;
  title: string;
  status: "active" | "kept" | "archived";
  phase:
    | "overview"
    | "market-research"
    | "founder-fit"
    | "cost-analysis"
    | "financial-forecast"
    | "complete";
  createdAt: string;
  updatedAt: string;
}

export interface Competitor {
  name: string;
  description: string;
  pricing: string;
}

export interface MarketResearch {
  hasProvenDemand: boolean;
  demandSignal: Signal;
  competitors: Competitor[];
  typicalPricing: {
    low: number;
    mid: number;
    high: number;
    model: string;
  };
  marketSize: string;
  notes: string;
}

export interface CriteriaScore {
  signal: Signal;
  summary: string;
}

export interface FounderFit {
  overallFit: Signal;
  differentiator: string;
  criteria: {
    experience: CriteriaScore;
    connections: CriteriaScore;
    passion: CriteriaScore;
    distribution: CriteriaScore;
    hiringPartners: CriteriaScore;
  };
}

export interface CostItem {
  category: string;
  item: string;
  cost: number;
  notes: string;
}

export interface Costs {
  startup: {
    total: number;
    items: CostItem[];
  };
  monthly: {
    total: number;
    items: CostItem[];
  };
  costSignal: Signal;
  sixMonthBurn: number;
  yearThreeSustainability: string;
}

export interface ForecastPeriod {
  label: string;
  months: number;
  revenue: number;
  costs: number;
  profit: number;
  customers: number;
  cumulative: {
    revenue: number;
    costs: number;
    profit: number;
  };
}

export interface Forecast {
  assumptions: {
    pricing: number;
    initialCustomers: number;
    monthlyGrowthRate: number;
    churnRate: number;
    grossMargin: number;
  };
  periods: ForecastPeriod[];
  breakEvenMonth: number | null;
  forecastSignal: Signal;
}

export interface Opportunity {
  meta: OpportunityMeta;
  overview?: string;
  marketResearch?: MarketResearch;
  marketResearchMd?: string;
  founderFit?: FounderFit;
  founderFitMd?: string;
  costs?: Costs;
  costsMd?: string;
  forecast?: Forecast;
  forecastMd?: string;
  report?: string;
}
