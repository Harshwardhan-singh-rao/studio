import type { SuggestNegotiationPositionOutput } from '@/ai/flows/benchmark-negotiation-position';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gavel } from 'lucide-react';

interface NegotiationCardProps {
  negotiation: SuggestNegotiationPositionOutput;
}

export function NegotiationCard({ negotiation }: NegotiationCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Gavel />
            Benchmark Negotiation Position
        </CardTitle>
        <CardDescription>AI-powered suggestions for your negotiation strategy.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          {negotiation.negotiationPosition}
        </p>
      </CardContent>
    </Card>
  );
}
