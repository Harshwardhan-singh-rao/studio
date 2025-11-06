'use server';

import { liabilityClauseDetection } from '@/ai/flows/liability-clause-detection';
import { analyzePaymentTerms } from '@/ai/flows/payment-term-analysis';
import { contractRiskScoring } from '@/ai/flows/contract-risk-scoring';
import { suggestNegotiationPosition } from '@/ai/flows/benchmark-negotiation-position';
import type { ContractAnalysis, ContractAnalysisInput } from '@/lib/types';

export async function analyzeContract(
  input: ContractAnalysisInput
): Promise<ContractAnalysis> {
  const { contractText, negotiationPrompt } = input;

  if (!contractText.trim()) {
    throw new Error('Contract text cannot be empty.');
  }

  try {
    const [liability, payment, risk, negotiation] = await Promise.all([
      liabilityClauseDetection({ contractText }),
      analyzePaymentTerms({ contractText }),
      contractRiskScoring({ contractText }),
      suggestNegotiationPosition({
        contractTerms: contractText,
        userPrompt: negotiationPrompt,
      }),
    ]);

    return { liability, payment, risk, negotiation };
  } catch (error) {
    console.error('Error analyzing contract:', error);
    throw new Error('Failed to analyze contract due to a server error. Please try again.');
  }
}
