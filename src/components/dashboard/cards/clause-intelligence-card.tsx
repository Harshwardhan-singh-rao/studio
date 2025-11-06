import type { ClauseIntelligenceOutput } from '@/ai/flows/clause-intelligence';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, AlertTriangle } from 'lucide-react';

interface ClauseIntelligenceCardProps {
  clauseIntel: ClauseIntelligenceOutput;
}

export function ClauseIntelligenceCard({ clauseIntel }: ClauseIntelligenceCardProps) {
  const getRiskColor = (score: number) => {
    if (score >= 8) return 'bg-destructive/80 text-destructive-foreground';
    if (score >= 5) return 'bg-yellow-500 text-black';
    return 'bg-green-500 text-white';
  };
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb />
          Clause Intelligence
        </CardTitle>
        <CardDescription>Limitation of Liability Analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold mb-2">Simple English Summary</h4>
          <p className="text-sm text-muted-foreground">{clauseIntel.simpleSummary}</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <AlertTriangle className="text-destructive" /> Worst-Case Scenario
          </h4>
          <p className="text-sm text-muted-foreground">{clauseIntel.worstCaseScenario}</p>
        </div>

        <div className="flex justify-between items-center pt-2">
            <h4 className="font-semibold">Clause Risk Score</h4>
            <Badge className={getRiskColor(clauseIntel.riskScore)}>{clauseIntel.riskScore}/10</Badge>
        </div>

        <details className="text-sm">
            <summary className="cursor-pointer font-medium text-primary hover:underline">View full clause</summary>
            <ScrollArea className="mt-2 h-28">
                <p className="text-xs text-muted-foreground pr-4">{clauseIntel.limitationOfLiabilityClause}</p>
            </ScrollArea>
        </details>
      </CardContent>
    </Card>
  );
}
