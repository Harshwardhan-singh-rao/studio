'use server';

/**
 * @fileOverview This file defines a Genkit flow for detecting potential liability clauses in a contract.
 *
 * - LiabilityClauseDetectionInput: Input type for the liability clause detection flow.
 * - LiabilityClauseDetectionOutput: Output type for the liability clause detection flow.
 * - liabilityClauseDetection: A function that takes a contract as input and returns the detected liability clauses.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LiabilityClauseDetectionInputSchema = z.object({
  contractText: z
    .string()
    .describe('The text of the contract to analyze for liability clauses.'),
});
export type LiabilityClauseDetectionInput = z.infer<
  typeof LiabilityClauseDetectionInputSchema
>;

const LiabilityClauseDetectionOutputSchema = z.object({
  liabilityClauses: z
    .array(z.string())
    .describe('An array of strings, where each string is a liability clause.'),
});
export type LiabilityClauseDetectionOutput = z.infer<
  typeof LiabilityClauseDetectionOutputSchema
>;

export async function liabilityClauseDetection(
  input: LiabilityClauseDetectionInput
): Promise<LiabilityClauseDetectionOutput> {
  return liabilityClauseDetectionFlow(input);
}

const liabilityClauseDetectionPrompt = ai.definePrompt({
  name: 'liabilityClauseDetectionPrompt',
  input: {schema: LiabilityClauseDetectionInputSchema},
  output: {schema: LiabilityClauseDetectionOutputSchema},
  prompt: `You are an AI assistant specialized in legal contract review.
Your task is to identify and extract potential liability clauses from the given contract text.

Contract Text:
{{contractText}}

Identify all clauses that may impose liability on either party. Focus on clauses related to indemnification, warranties, limitations of liability, and consequential damages.
Return the identified liability clauses as a list of strings.

Output the liability clauses in the following JSON format:
{
  "liabilityClauses": ["clause 1", "clause 2", ...]
}
`,
});

const liabilityClauseDetectionFlow = ai.defineFlow(
  {
    name: 'liabilityClauseDetectionFlow',
    inputSchema: LiabilityClauseDetectionInputSchema,
    outputSchema: LiabilityClauseDetectionOutputSchema,
  },
  async input => {
    const {output} = await liabilityClauseDetectionPrompt(input);
    return output!;
  }
);
