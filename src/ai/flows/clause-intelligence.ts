'use server';

/**
 * @fileOverview Summarizes and explains the Limitation of Liability clause.
 *
 * - clauseIntelligence - Analyzes the Limitation of Liability clause.
 * - ClauseIntelligenceInput - The input type for the clauseIntelligence function.
 * - ClauseIntelligenceOutput - The return type for the clauseIntelligence function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClauseIntelligenceInputSchema = z.object({
  contractText: z.string().describe('The full text of the contract.'),
});
export type ClauseIntelligenceInput = z.infer<
  typeof ClauseIntelligenceInputSchema
>;

const ClauseIntelligenceOutputSchema = z.object({
  limitationOfLiabilityClause: z.string().describe('The full Limitation of Liability clause text.'),
  simpleSummary: z
    .string()
    .describe(
      "A 1-2 sentence summary of the clause in plain English."
    ),
  worstCaseScenario: z
    .string()
    .describe(
      "A 1-sentence description of the biggest financial risk."
    ),
  riskScore: z
    .number()
    .describe('A risk score for this clause, from 1 to 10.'),
});
export type ClauseIntelligenceOutput = z.infer<
  typeof ClauseIntelligenceOutputSchema
>;

export async function clauseIntelligence(
  input: ClauseIntelligenceInput
): Promise<ClauseIntelligenceOutput> {
  return clauseIntelligenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'clauseIntelligencePrompt',
  input: {schema: ClauseIntelligenceInputSchema},
  output: {schema: ClauseIntelligenceOutputSchema},
  prompt: `You are an expert contract analyst. From the contract below, isolate the full "Limitation of Liability" clause.
Then, generate three outputs for this clause:
1. A "Simple English Summary" (max 2 sentences, layman's terms).
2. A "Worst-Case Scenario" (max 1 sentence detailing the biggest financial risk).
3. The "Risk Score" (e.g., 8/10).

Contract Text:
{{{contractText}}}
`,
});

const clauseIntelligenceFlow = ai.defineFlow(
  {
    name: 'clauseIntelligenceFlow',
    inputSchema: ClauseIntelligenceInputSchema,
    outputSchema: ClauseIntelligenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
