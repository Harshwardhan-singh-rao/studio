'use client';

import type { IndustryRiskIndexOutput } from '@/ai/flows/industry-risk-index';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface IndustryRiskIndexCardProps {
  riskIndex: IndustryRiskIndexOutput;
}

export function IndustryRiskIndexCard({ riskIndex }: IndustryRiskIndexCardProps) {
  const chartData = [
    {
      name: 'Indemnification',
      'Your Risk': riskIndex.indemnification.currentRisk,
      'Industry Avg': riskIndex.indemnification.averageBenchmarkRisk,
      'Best in Class': riskIndex.indemnification.lowestBenchmarkRisk,
    },
    {
      name: 'Termination',
      'Your Risk': riskIndex.termination.currentRisk,
      'Industry Avg': riskIndex.termination.averageBenchmarkRisk,
      'Best in Class': riskIndex.termination.lowestBenchmarkRisk,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <TrendingUp />
            Industry Risk Index
        </CardTitle>
        <CardDescription>How your contract's key clauses stack up against industry benchmarks.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="Your Risk" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Industry Avg" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Best in Class" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
