import type { LiabilityClauseDetectionOutput } from '@/ai/flows/liability-clause-detection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ShieldAlert } from 'lucide-react';

interface LiabilityClausesCardProps {
  liability: LiabilityClauseDetectionOutput;
}

export function LiabilityClausesCard({ liability }: LiabilityClausesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <ShieldAlert />
            Liability Clauses
        </CardTitle>
        <CardDescription>Potential liability clauses have been identified.</CardDescription>
      </CardHeader>
      <CardContent>
        {liability.liabilityClauses.length > 0 ? (
          <ScrollArea className="h-60">
            <ul className="space-y-3 pr-4">
              {liability.liabilityClauses.map((clause, index) => (
                <li key={index} className="rounded-md border bg-muted/50 p-3 text-sm text-muted-foreground">
                  {clause}
                </li>
              ))}
            </ul>
          </ScrollArea>
        ) : (
          <div className="flex h-60 items-center justify-center rounded-md border border-dashed text-center">
            <p className="text-sm text-muted-foreground">No specific liability clauses were flagged by the AI.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
