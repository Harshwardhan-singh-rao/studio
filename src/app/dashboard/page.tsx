
'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { analyzeContract } from '@/app/actions';
import type { ContractAnalysis } from '@/lib/types';
import { Loader2, AlertTriangle, FileText, Bot, Milestone, Scale, BarChart2 } from 'lucide-react';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Badge } from '@/components/ui/badge';
import { ResponsiveContainer, BarChart, XAxis, YAxis, Bar, Tooltip } from 'recharts';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';


const formSchema = z.object({
  contractText: z.string().min(100, {
    message: 'Contract text must be at least 100 characters.',
  }),
  negotiationPrompt: z
    .string()
    .optional(),
});

function AnalysisResult({ analysis }: { analysis: ContractAnalysis }) {

  const riskIndexData = [
    {
        name: 'Indemnification',
        'Your Risk': analysis.riskIndex.indemnification.currentRisk,
        'Industry Avg': analysis.riskIndex.indemnification.averageBenchmarkRisk,
        'Best in Class': analysis.riskIndex.indemnification.lowestBenchmarkRisk,
    },
    {
        name: 'Termination',
        'Your Risk': analysis.riskIndex.termination.currentRisk,
        'Industry Avg': analysis.riskIndex.termination.averageBenchmarkRisk,
        'Best in Class': analysis.riskIndex.termination.lowestBenchmarkRisk,
    }
  ];

  return (
    <div className="space-y-8 mt-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Overall Risk Score */}
        <Card className="col-span-1 lg:col-span-1">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="text-primary"/>
                Overall Risk Score
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
             <div className="text-7xl font-bold text-destructive">{analysis.risk.riskScore}
                <span className="text-2xl text-muted-foreground">/ 100</span>
             </div>
             <p className="text-sm text-muted-foreground mt-2">{analysis.risk.justification}</p>
          </CardContent>
        </Card>

        {/* Clause Intelligence */}
        <Card className="col-span-1 lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bot className="text-primary"/>
                    Clause Intelligence: Limitation of Liability
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div>
                    <h4 className="font-semibold text-muted-foreground">Simple Summary</h4>
                    <p className="text-sm">{analysis.clauseIntel.simpleSummary}</p>
                </div>
                 <div>
                    <h4 className="font-semibold text-muted-foreground">Worst-Case Scenario</h4>
                    <p className="text-sm">{analysis.clauseIntel.worstCaseScenario}</p>
                </div>
                <div className="flex items-baseline">
                     <h4 className="font-semibold text-muted-foreground mr-2">Clause-Specific Risk:</h4>
                     <Badge variant={analysis.clauseIntel.riskScore > 7 ? "destructive" : "secondary"}>
                        {analysis.clauseIntel.riskScore} / 10
                     </Badge>
                </div>
                 <details className="text-xs text-muted-foreground">
                    <summary>View full clause text</summary>
                    <p className="mt-2 p-2 bg-muted rounded">{analysis.clauseIntel.limitationOfLiabilityClause}</p>
                 </details>
            </CardContent>
        </Card>

         {/* Industry Risk Index */}
        <Card className="col-span-1 lg:col-span-3">
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart2 className="text-primary"/>
                    Industry Risk Index
                </CardTitle>
                <CardDescription>How your key clauses stack up against industry benchmarks.</CardDescription>
            </CardHeader>
            <CardContent className="h-[250px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={riskIndexData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{
                                background: "hsl(var(--background))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "var(--radius)",
                            }}
                        />
                        <Bar dataKey="Your Risk" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Industry Avg" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Best in Class" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        {/* Negotiation Brief */}
        <Card className="col-span-1 lg:col-span-3">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Milestone className="text-primary"/>
                    Negotiation Brief
                </CardTitle>
                <CardDescription>{analysis.negotiation.negotiationPosition}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {analysis.negotiationBrief.relevantClauses.map((clause, index) => (
                    <div key={index} className="p-4 border rounded-lg bg-background/50">
                        <h4 className="font-semibold mb-2">Clause Recommendation {index + 1}</h4>
                        <div className="space-y-4">
                            <div>
                                <h5 className="text-sm font-semibold text-muted-foreground">Recommended Counter-Offer</h5>
                                <p className="text-sm p-3 bg-green-100/10 rounded border border-green-500/20 text-green-300 font-mono">{clause.recommendedCounterOffer}</p>
                            </div>
                             <div>
                                <h5 className="text-sm font-semibold text-muted-foreground">Original Clause</h5>
                                <p className="text-xs p-3 bg-red-100/10 rounded border border-red-500/20 text-red-300/80 font-mono">{clause.originalClauseText}</p>
                            </div>
                            <div>
                                <h5 className="text-sm font-semibold text-muted-foreground">Rationale</h5>
                                <p className="text-sm">{clause.rationale}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        {/* Other Sections */}
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <FileText className="text-primary"/>
                Full Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div>
                <h3 className="font-semibold text-lg mb-2">Potential Liability Clauses</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                    {analysis.liability.liabilityClauses.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
            </div>
             <div>
                <h3 className="font-semibold text-lg mb-2">Payment Term Analysis</h3>
                 <p className="text-sm text-muted-foreground">{analysis.payment.summary}</p>
                 {analysis.payment.nonStandardTerms.length > 0 && (
                     <div className="mt-4">
                        <h4 className="font-semibold">Non-Standard Terms Flagged:</h4>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-amber-400">
                             {analysis.payment.nonStandardTerms.map((t, i) => <li key={i}>{t}</li>)}
                        </ul>
                     </div>
                 )}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}


export default function DashboardPage() {
  const [analysis, setAnalysis] = useState<ContractAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contractText: '',
      negotiationPrompt: '',
    },
  });

  if (isUserLoading) {
    return <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin" />
    </div>
  }

  if (!user) {
    router.push('/login');
    return null;
  }


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await analyzeContract(values);
      setAnalysis(result);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }
  
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:px-6 md:py-12">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-poppins">Contract Analysis Dashboard</CardTitle>
            <CardDescription>
              Paste your contract text below to get an instant AI-powered risk analysis and negotiation insights.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormProvider {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="contractText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Contract Text</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste the full text of your contract here..."
                          className="min-h-[250px] font-mono text-xs"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Your contract data is encrypted and secure. We don&apos;t store it after analysis.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="negotiationPrompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Negotiation Goal (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 'What is my strongest position for a quicker payment cycle?'"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Tell the AI your primary goal to get a tailored negotiation brief.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Contract'
                  )}
                </Button>
              </form>
            </FormProvider>
          </CardContent>
        </Card>

        {error && (
          <Card className="max-w-4xl mx-auto mt-8 bg-destructive/10 border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive flex items-center gap-2">
                <AlertTriangle />
                Analysis Failed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-destructive-foreground">{error}</p>
            </CardContent>
          </Card>
        )}

        {analysis && <AnalysisResult analysis={analysis} />}
      </main>
      <Footer />
    </div>
  );
}
