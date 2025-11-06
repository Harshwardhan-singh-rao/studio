'use server';

/**
 * @fileOverview This flow simulates comparing a contract's risk against industry benchmarks.
 *
 * - industryRiskIndex - Analyzes key clauses and compares them to benchmarks.
 * - IndustryRiskIndexInput - The input type for the industryRiskIndex function.
 * - IndustryRiskIndexOutput - The return type for the industryRiskIndex function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IndustryRiskIndexInputSchema = z.object({
  contractText: z.string().describe('The full text of the contract.'),
});
export type IndustryRiskIndexInput = z.infer<
  typeof IndustryRiskIndexInputSchema
>;

const ClauseRiskSchema = z.object({
    currentRisk: z.number().describe("The risk score (1-100) for the current contract's clause."),
    averageBenchmarkRisk: z.number().describe("The average risk score (1-100) for this clause across 10 benchmark contracts."),
    lowestBenchmarkRisk: z.number().describe("The lowest risk score (1-100) for this clause found in the benchmark contracts."),
});

const IndustryRiskIndexOutputSchema = z.object({
  indemnification: ClauseRiskSchema,
  termination: ClauseRiskSchema,
});
export type IndustryRiskIndexOutput = z.infer<
  typeof IndustryRiskIndexOutputSchema
>;

export async function industryRiskIndex(
  input: IndustryRiskIndexInput
): Promise<IndustryRiskIndexOutput> {
  return industryRiskIndexFlow(input);
}

const prompt = ai.definePrompt({
  name: 'industryRiskIndexPrompt',
  input: {schema: IndustryRiskIndexInputSchema},
  output: {schema: IndustryRiskIndexOutputSchema},
  prompt: `You are a contract risk analyst. I have a contract I need you to analyze.
  Simulate a database of 10 "Benchmark Contracts" for the same contract type (e.g., "SaaS Vendor Agreement").

  1.  **Analyze Indemnification Clause**: Analyze the current contract's Indemnification Clause. Determine its risk level (1-100). Then, compare it against the 10 benchmark contracts to determine the average and lowest risk scores.
  2.  **Analyze Termination Clause**: Analyze the current contract's Termination Clause. Determine its risk level (1-100). Then, compare it against the 10 benchmark contracts to determine the average and lowest risk scores.

  Return a JSON object with the results.

  Contract Text:
  {{{contractText}}}
`,
});

const industryRiskIndexFlow = ai.defineFlow(
  {
    name: 'industryRiskIndexFlow',
    inputSchema: IndustryRiskIndexInputSchema,
    outputSchema: IndustryRiskIndexOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
