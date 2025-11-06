import type { LiabilityClauseDetectionOutput } from '@/ai/flows/liability-clause-detection';
import type { PaymentTermAnalysisOutput } from '@/ai/flows/payment-term-analysis';
import type { ContractRiskScoringOutput } from '@/ai/flows/contract-risk-scoring';
import type { SuggestNegotiationPositionOutput } from '@/ai/flows/benchmark-negotiation-position';

export type ContractAnalysis = {
  liability: LiabilityClauseDetectionOutput;
  payment: PaymentTermAnalysisOutput;
  risk: ContractRiskScoringOutput;
  negotiation: SuggestNegotiationPositionOutput;
};

export type ContractAnalysisInput = {
  contractText: string;
  negotiationPrompt: string;
};
