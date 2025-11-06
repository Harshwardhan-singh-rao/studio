import type { ContractAnalysis } from '@/lib/types';
import { InitialState } from './initial-state';
import { LoadingState } from './loading-state';
import { RiskScoreCard } from './cards/risk-score-card';
import { LiabilityClausesCard } from './cards/liability-clauses-card';
import { PaymentTermsCard } from './cards/payment-terms-card';
import { NegotiationCard } from './cards/negotiation-card';
import { NegotiationBriefCard } from './cards/negotiation-brief-card';
import { ClauseIntelligenceCard } from './cards/clause-intelligence-card';
import { IndustryRiskIndexCard } from './cards/industry-risk-index-card';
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

  const hasNegotiationGoal = result.negotiationBrief.relevantClauses.length > 0;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Analysis Complete</h2>
        <p className="text-muted-foreground">Here is the breakdown of your contract analysis.</p>
      </div>
      <Separator />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <RiskScoreCard risk={result.risk} />
        <div className="lg:col-span-2">
            <NegotiationCard negotiation={result.negotiation} />
        </div>
      </div>
      
      {hasNegotiationGoal && (
        <NegotiationBriefCard brief={result.negotiationBrief} />
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
            <IndustryRiskIndexCard riskIndex={result.riskIndex} />
        </div>
        <ClauseIntelligenceCard clauseIntel={result.clauseIntel} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <LiabilityClausesCard liability={result.liability} />
        <PaymentTermsCard payment={result.payment} />
      </div>
    </div>
  );
}
