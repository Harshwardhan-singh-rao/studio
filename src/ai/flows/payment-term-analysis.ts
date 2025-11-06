'use server';

/**
 * @fileOverview Analyzes payment terms in a contract and flags non-standard conditions.
 *
 * - analyzePaymentTerms - Analyzes payment terms and flags non-standard conditions.
 * - PaymentTermAnalysisInput - The input type for the analyzePaymentTerms function.
 * - PaymentTermAnalysisOutput - The return type for the analyzePaymentTerms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PaymentTermAnalysisInputSchema = z.object({
  contractText: z.string().describe('The full text of the contract to analyze.'),
});
export type PaymentTermAnalysisInput = z.infer<typeof PaymentTermAnalysisInputSchema>;

const PaymentTermAnalysisOutputSchema = z.object({
  nonStandardTerms: z
    .array(z.string())
    .describe('A list of non-standard payment terms identified in the contract.'),
  summary: z.string().describe('A summary of the payment terms analysis.'),
});
export type PaymentTermAnalysisOutput = z.infer<typeof PaymentTermAnalysisOutputSchema>;

export async function analyzePaymentTerms(
  input: PaymentTermAnalysisInput
): Promise<PaymentTermAnalysisOutput> {
  return analyzePaymentTermsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'paymentTermAnalysisPrompt',
  input: {schema: PaymentTermAnalysisInputSchema},
  output: {schema: PaymentTermAnalysisOutputSchema},
  prompt: `You are an expert contract analyst.
  Your task is to analyze the payment terms in the provided contract text and identify any non-standard conditions.
  Provide a summary of your analysis and a list of the non-standard terms.

  Contract Text:
  {{contractText}}

  Respond in the following format:
  {
    "nonStandardTerms": ["List of non-standard payment terms"],
    "summary": "A summary of the payment terms analysis."
  }`,
});

const analyzePaymentTermsFlow = ai.defineFlow(
  {
    name: 'analyzePaymentTermsFlow',
    inputSchema: PaymentTermAnalysisInputSchema,
    outputSchema: PaymentTermAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
