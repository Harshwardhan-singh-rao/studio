import type { ContractAnalysis } from '@/lib/types';
import { InitialState } from './initial-state';
import { LoadingState } from './loading-state';
import { RiskScoreCard } from './cards/risk-score-card';
import { LiabilityClausesCard } from './cards/liability-clauses-card';
import { PaymentTermsCard } from './cards/payment-terms-card';
import { NegotiationCard } from './cards/negotiation-card';
import { Separator } from '../ui/separator';

interface AnalysisDisplayProps {
  result: ContractAnalysis | null;
  isLoading: boolean;
}

export function AnalysisDisplay({ result, isLoading }: AnalysisDisplayProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (!result) {
    return <InitialState />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Analysis Complete</h2>
        <p className="text-muted-foreground">Here is the breakdown of your contract analysis.</p>
      </div>
      <Separator />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <RiskScoreCard risk={result.risk} />
        </div>
        <div className="grid gap-6 lg:col-span-2">
          <NegotiationCard negotiation={result.negotiation} />
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <LiabilityClausesCard liability={result.liability} />
        <PaymentTermsCard payment={result.payment} />
      </div>
    </div>
  );
}
