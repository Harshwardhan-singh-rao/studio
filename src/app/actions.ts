'use server';

import { liabilityClauseDetection } from '@/ai/flows/liability-clause-detection';
import { analyzePaymentTerms } from '@/ai/flows/payment-term-analysis';
import { contractRiskScoring } from '@/ai/flows/contract-risk-scoring';
import { suggestNegotiationPosition } from '@/ai/flows/benchmark-negotiation-position';
import { generateNegotiationBrief } from '@/ai/flows/negotiation-brief';
import { clauseIntelligence } from '@/ai/flows/clause-intelligence';
import { industryRiskIndex } from '@/ai/flows/industry-risk-index';
import type { ContractAnalysis, ContractAnalysisInput } from '@/lib/types';

export async function analyzeContract(
  input: ContractAnalysisInput
): Promise<ContractAnalysis> {
  const { contractText, negotiationPrompt } = input;

  if (!contractText.trim()) {
    throw new Error('Contract text cannot be empty.');
  }

  try {
    const [
      liability,
      payment,
      risk,
      negotiation,
      negotiationBrief,
      clauseIntel,
      riskIndex,
    ] = await Promise.all([
      liabilityClauseDetection({ contractText }),
      analyzePaymentTerms({ contractText }),
      contractRiskScoring({ contractText }),
      suggestNegotiationPosition({
        contractTerms: contractText,
        userPrompt: negotiationPrompt,
      }),
      generateNegotiationBrief({
        contractText: contractText,
        negotiationGoal: negotiationPrompt,
      }),
      clauseIntelligence({ contractText }),
      industryRiskIndex({ contractText }),
    ]);

    return {
      liability,
      payment,
      risk,
      negotiation,
      negotiationBrief,
      clauseIntel,
      riskIndex,
    };
  } catch (error) {
    console.error('Error analyzing contract:', error);
    throw new Error('Failed to analyze contract due to a server error. Please try again.');
  }
}
