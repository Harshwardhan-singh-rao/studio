'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';

import type { ContractAnalysis } from '@/lib/types';
import { analyzeContract } from '@/app/actions';
import { ContractForm } from './contract-form';
import { AnalysisDisplay } from './analysis-display';

const formSchema = z.object({
  contractText: z.string().min(100, {
    message: 'Contract text must be at least 100 characters.',
  }),
  negotiationPrompt: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContractAnalysisDashboard() {
  const [analysisResult, setAnalysisResult] = useState<ContractAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contractText: '',
      negotiationPrompt: '',
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await analyzeContract({
        contractText: data.contractText,
        negotiationPrompt: data.negotiationPrompt || 'Identify standard negotiation points.',
      });
      setAnalysisResult(result);
    } catch (e: unknown) {
      const error = e as Error;
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error.message || 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <ContractForm form={form} onSubmit={onSubmit} isLoading={isLoading} />
      <AnalysisDisplay result={analysisResult} isLoading={isLoading} />
    </div>
  );
}
