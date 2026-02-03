import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Opportunity } from "@/types/opportunity";
import { loadOpportunity, formatDate } from "@/lib/data";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { CriteriaGrid } from "@/components/CriteriaGrid";
import { CostBreakdown } from "@/components/CostBreakdown";
import { PLChart } from "@/components/PLChart";
import ReactMarkdown from "react-markdown";

function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:text-[var(--color-foreground)] prose-p:text-[var(--color-muted-foreground)] prose-strong:text-[var(--color-foreground)] prose-li:text-[var(--color-muted-foreground)]">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}

export function OpportunityPage() {
  const { slug } = useParams<{ slug: string }>();
  const [opp, setOpp] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    loadOpportunity(slug).then((data) => {
      setOpp(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="text-[var(--color-muted-foreground)]">Loading...</div>;
  if (!opp) return <div>Opportunity not found. <Link to="/" className="underline">Back to dashboard</Link></div>;

  const defaultTab = opp.report ? "report" : opp.forecast ? "forecast" : opp.costs ? "costs" : opp.founderFit ? "founder-fit" : opp.marketResearch ? "market" : "overview";

  return (
    <div className="space-y-6">
      <div>
        <Link to="/" className="text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]">&larr; Back to Dashboard</Link>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{opp.meta.title}</h1>
          <p className="text-sm text-[var(--color-muted-foreground)] mt-1">
            Created {formatDate(opp.meta.createdAt)} &middot; Updated {formatDate(opp.meta.updatedAt)}
          </p>
        </div>
        <div className="flex gap-2">
          {opp.marketResearch && <StatusBadge signal={opp.marketResearch.demandSignal} />}
          {opp.founderFit && <StatusBadge signal={opp.founderFit.overallFit} />}
          {opp.forecast && <StatusBadge signal={opp.forecast.forecastSignal} />}
        </div>
      </div>

      <Tabs defaultValue={defaultTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          {opp.marketResearch && <TabsTrigger value="market">Market</TabsTrigger>}
          {opp.founderFit && <TabsTrigger value="founder-fit">Founder Fit</TabsTrigger>}
          {opp.costs && <TabsTrigger value="costs">Costs</TabsTrigger>}
          {opp.forecast && <TabsTrigger value="forecast">Forecast</TabsTrigger>}
          {opp.report && <TabsTrigger value="report">Report</TabsTrigger>}
        </TabsList>

        <TabsContent value="overview">
          {opp.overview ? <MarkdownContent content={opp.overview} /> : <p className="text-[var(--color-muted-foreground)]">No overview yet.</p>}
        </TabsContent>

        {opp.marketResearch && (
          <TabsContent value="market">
            <div className="space-y-6">
              <CriteriaGrid criteria={[{ label: "Market Demand", signal: opp.marketResearch.demandSignal, summary: opp.marketResearch.notes }]} />
              {opp.marketResearch.competitors.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Competitors</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 pr-4 font-medium">Name</th>
                          <th className="text-left py-2 px-4 font-medium">Description</th>
                          <th className="text-left py-2 pl-4 font-medium">Pricing</th>
                        </tr>
                      </thead>
                      <tbody>
                        {opp.marketResearch.competitors.map((c, i) => (
                          <tr key={i} className="border-b">
                            <td className="py-2 pr-4 font-medium">{c.name}</td>
                            <td className="py-2 px-4 text-[var(--color-muted-foreground)]">{c.description}</td>
                            <td className="py-2 pl-4">{c.pricing}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {opp.marketResearchMd && <MarkdownContent content={opp.marketResearchMd} />}
            </div>
          </TabsContent>
        )}

        {opp.founderFit && (
          <TabsContent value="founder-fit">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold">Overall Founder Fit</h3>
                <StatusBadge signal={opp.founderFit.overallFit} />
              </div>
              {opp.founderFit.differentiator && (
                <div className="rounded-lg border p-4">
                  <div className="text-sm text-[var(--color-muted-foreground)]">Key Differentiator</div>
                  <div className="mt-1">{opp.founderFit.differentiator}</div>
                </div>
              )}
              <CriteriaGrid
                criteria={Object.entries(opp.founderFit.criteria).map(([key, val]) => ({
                  label: key === "hiringPartners" ? "Hiring & Partners" : key.charAt(0).toUpperCase() + key.slice(1),
                  signal: val.signal,
                  summary: val.summary,
                }))}
              />
              {opp.founderFitMd && <MarkdownContent content={opp.founderFitMd} />}
            </div>
          </TabsContent>
        )}

        {opp.costs && (
          <TabsContent value="costs">
            <CostBreakdown costs={opp.costs} />
            {opp.costsMd && <div className="mt-6"><MarkdownContent content={opp.costsMd} /></div>}
          </TabsContent>
        )}

        {opp.forecast && (
          <TabsContent value="forecast">
            <PLChart forecast={opp.forecast} />
            {opp.forecastMd && <div className="mt-6"><MarkdownContent content={opp.forecastMd} /></div>}
          </TabsContent>
        )}

        {opp.report && (
          <TabsContent value="report">
            <MarkdownContent content={opp.report} />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
