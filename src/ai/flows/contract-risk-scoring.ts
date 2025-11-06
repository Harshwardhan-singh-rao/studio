'use server';

/**
 * @fileOverview A contract risk scoring AI agent.
 *
 * - contractRiskScoring - A function that handles the contract risk scoring process.
 * - ContractRiskScoringInput - The input type for the contractRiskScoring function.
 * - ContractRiskScoringOutput - The return type for the contractRiskScoring function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContractRiskScoringInputSchema = z.object({
  contractText: z.string().describe('The text of the contract to be analyzed.'),
});
export type ContractRiskScoringInput = z.infer<typeof ContractRiskScoringInputSchema>;

const ContractRiskScoringOutputSchema = z.object({
  riskScore: z
    .number()
    .describe(
      'A numerical score representing the overall risk associated with the contract, ranging from 0 (low risk) to 100 (high risk).'
    ),
  riskFactors: z
    .array(z.string())
    .describe(
      'A list of specific clauses or terms that contribute to the overall risk score.'
    ),
  justification: z
    .string()
    .describe(
      'A detailed explanation of how the risk score was determined, including specific references to the contract text and relevant industry precedents.'
    ),
});
export type ContractRiskScoringOutput = z.infer<typeof ContractRiskScoringOutputSchema>;

export async function contractRiskScoring(input: ContractRiskScoringInput): Promise<ContractRiskScoringOutput> {
  return contractRiskScoringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contractRiskScoringPrompt',
  input: {schema: ContractRiskScoringInputSchema},
  output: {schema: ContractRiskScoringOutputSchema},
  prompt: `You are an expert in contract law and risk assessment. Analyze the following contract text to determine its overall risk score and identify specific risk factors.

Contract Text: {{{contractText}}}

Provide a risk score between 0 and 100, where 0 is low risk and 100 is high risk. List the specific clauses or terms that contribute to the risk score. Provide a detailed justification for the risk score, including references to the contract text and any relevant industry precedents.

Your response should include the risk score, risk factors, and justification in the following JSON format:
{
  "riskScore": number,
  "riskFactors": string[],
  "justification": string
}`,
});

const contractRiskScoringFlow = ai.defineFlow(
  {
    name: 'contractRiskScoringFlow',
    inputSchema: ContractRiskScoringInputSchema,
    outputSchema: ContractRiskScoringOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
