'use server';

/**
 * @fileOverview A flow that suggests benchmark negotiation positions based on industry precedent and similar contract terms.
 *
 * - suggestNegotiationPosition - A function that suggests negotiation positions.
 * - SuggestNegotiationPositionInput - The input type for the suggestNegotiationPosition function.
 * - SuggestNegotiationPositionOutput - The return type for the suggestNegotiationPosition function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNegotiationPositionInputSchema = z.object({
  contractTerms: z
    .string()
    .describe('The key terms of the contract under consideration.'),
  industryPrecedent: z
    .string()
    .optional()
    .describe('Information on industry precedent for similar contracts.'),
  userPrompt: z
    .string()
    .describe('The user prompt to determine relevance of negotiation positions'),
});
export type SuggestNegotiationPositionInput =
  z.infer<typeof SuggestNegotiationPositionInputSchema>;

const SuggestNegotiationPositionOutputSchema = z.object({
  negotiationPosition: z
    .string()
    .describe(
      'Suggested negotiation positions based on industry precedent and similar contract terms.'
    ),
});
export type SuggestNegotiationPositionOutput =
  z.infer<typeof SuggestNegotiationPositionOutputSchema>;

export async function suggestNegotiationPosition(
  input: SuggestNegotiationPositionInput
): Promise<SuggestNegotiationPositionOutput> {
  return suggestNegotiationPositionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNegotiationPositionPrompt',
  input: {schema: SuggestNegotiationPositionInputSchema},
  output: {schema: SuggestNegotiationPositionOutputSchema},
  prompt: `Based on the contract terms, industry precedent, and user prompt, suggest a one to two paragraph optimal negotiation position. Consider user prompt to determine relevance.

Contract Terms: {{{contractTerms}}}
Industry Precedent: {{{industryPrecedent}}}
User Prompt: {{{userPrompt}}}

Negotiation Position:`,
});

const suggestNegotiationPositionFlow = ai.defineFlow(
  {
    name: 'suggestNegotiationPositionFlow',
    inputSchema: SuggestNegotiationPositionInputSchema,
    outputSchema: SuggestNegotiationPositionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
