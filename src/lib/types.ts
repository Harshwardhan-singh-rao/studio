import type { LiabilityClauseDetectionOutput } from '@/ai/flows/liability-clause-detection';
import type { PaymentTermAnalysisOutput } from '@/ai/flows/payment-term-analysis';
import type { ContractRiskScoringOutput } from '@/ai/flows/contract-risk-scoring';
import type { SuggestNegotiationPositionOutput } from '@/ai/flows/benchmark-negotiation-position';
import type { NegotiationBriefOutput } from '@/ai/flows/negotiation-brief';
import type { ClauseIntelligenceOutput } from '@/ai/flows/clause-intelligence';
import type { IndustryRiskIndexOutput } from '@/ai/flows/industry-risk-index';

export type ContractAnalysis = {
  liability: LiabilityClauseDetectionOutput;
  payment: PaymentTermAnalysisOutput;
  risk: ContractRiskScoringOutput;
  negotiation: SuggestNegotiationPositionOutput;
  negotiationBrief: NegotiationBriefOutput;
  clauseIntel: ClauseIntelligenceOutput;
  riskIndex: IndustryRiskIndexOutput;
};

export type ContractAnalysisInput = {
  contractText: string;
  negotiationPrompt: string;
};
