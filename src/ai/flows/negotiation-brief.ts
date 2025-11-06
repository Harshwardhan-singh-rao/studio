'use server';
/**
 * @fileOverview This flow generates a negotiation brief based on user goals.
 *
 * - generateNegotiationBrief - A function that creates the negotiation brief.
 * - NegotiationBriefInput - The input type for the generateNegotiationBrief function.
 * - NegotiationBriefOutput - The return type for the generateNegotiationBrief function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NegotiationBriefInputSchema = z.object({
  contractText: z.string().describe('The full text of the contract.'),
  negotiationGoal: z.string().describe("The user's stated negotiation goal."),
});
export type NegotiationBriefInput = z.infer<typeof NegotiationBriefInputSchema>;

const RelevantClauseSchema = z.object({
  originalClauseText: z
    .string()
    .describe('The original text of the clause from the contract.'),
  recommendedCounterOffer: z
    .string()
    .describe('The recommended counter-offer text for this clause.'),
  rationale: z
    .string()
    .describe(
      'The justification for the recommended change, citing original wording and industry standards.'
    ),
});

const NegotiationBriefOutputSchema = z.object({
  relevantClauses: z
    .array(RelevantClauseSchema)
    .describe(
      'An array of up to 5 clauses most relevant to the negotiation goal, with recommendations.'
    ),
});
export type NegotiationBriefOutput = z.infer<
  typeof NegotiationBriefOutputSchema
>;

export async function generateNegotiationBrief(
  input: NegotiationBriefInput
): Promise<NegotiationBriefOutput> {
  return negotiationBriefFlow(input);
}

const prompt = ai.definePrompt({
  name: 'negotiationBriefPrompt',
  input: {schema: NegotiationBriefInputSchema},
  output: {schema: NegotiationBriefOutputSchema},
  prompt: `You are an expert negotiation advisor.
Analyze the provided Contract Text and the user's Negotiation Goal.
Identify up to five clauses in the document most relevant to this goal.
For each relevant clause, output a "Recommended Counter-Offer Text" and a brief, confident "Rationale" for the suggested change, citing the document's original wording and the current industry standard.

Contract Text:
{{{contractText}}}

Negotiation Goal:
{{{negotiationGoal}}}
`,
});

const negotiationBriefFlow = ai.defineFlow(
  {
    name: 'negotiationBriefFlow',
    inputSchema: NegotiationBriefInputSchema,
    outputSchema: NegotiationBriefOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
