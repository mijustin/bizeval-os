import { useEffect, useState } from "react";
import type { OpportunityMeta } from "@/types/opportunity";
import { listOpportunities, formatDate } from "@/lib/data";
import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function ArchivePage() {
  const [archived, setArchived] = useState<OpportunityMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const metas = await listOpportunities();
      setArchived(metas.filter((m) => m.status === "archived"));
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="text-[var(--color-muted-foreground)]">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Archive</h1>
        <p className="text-[var(--color-muted-foreground)] mt-1">Previously evaluated and archived opportunities</p>
      </div>
      {archived.length === 0 ? (
        <div className="text-center py-16 text-[var(--color-muted-foreground)]">
          No archived ideas yet. Use <code className="bg-[var(--color-muted)] px-1.5 py-0.5 rounded text-xs">/bizeval:archive-idea</code> to archive completed evaluations.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {archived.map((meta) => (
            <Link key={meta.slug} to={`/opportunity/${meta.slug}`}>
              <Card className="hover:border-[var(--color-muted-foreground)] transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle>{meta.title}</CardTitle>
                  <CardDescription>Archived &middot; Last updated {formatDate(meta.updatedAt)}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
