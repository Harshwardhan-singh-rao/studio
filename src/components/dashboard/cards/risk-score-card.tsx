'use client';

import { useState, useEffect } from 'react';
import type { ContractRiskScoringOutput } from '@/ai/flows/contract-risk-scoring';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Scale } from 'lucide-react';

interface RiskScoreCardProps {
  risk: ContractRiskScoringOutput;
}

const RiskScoreCircle = ({ score }: { score: number }) => {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    // This will only run on the client, after initial hydration
    setDisplayScore(score);
  }, [score]);


  const getScoreColor = () => {
    if (displayScore > 75) return 'hsl(var(--destructive))';
    if (displayScore > 40) return 'hsl(var(--chart-4))';
    return 'hsl(var(--chart-2))';
  };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="relative h-40 w-40">
      <svg width="160" height="160" viewBox="0 0 120 120" className="transform -rotate-90">
        <circle cx="60" cy="60" r={radius} strokeWidth="10" stroke="hsl(var(--border))" fill="transparent" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          strokeWidth="10"
          stroke={getScoreColor()}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-4xl font-bold text-foreground">{displayScore}</span>
      </div>
    </div>
  );
};


export function RiskScoreCard({ risk }: RiskScoreCardProps) {
  const getRiskLevel = (score: number) => {
    if (score > 75) return { text: 'High Risk', variant: 'destructive' as const };
    if (score > 40) return { text: 'Medium Risk', variant: 'secondary' as const };
    return { text: 'Low Risk', variant: 'default' as const, className: 'bg-green-600 hover:bg-green-600/80 text-white' };
  };

  const riskLevel = getRiskLevel(risk.riskScore);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Scale />
            Risk Score
        </CardTitle>
        <CardDescription>Overall contract risk assessment.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <RiskScoreCircle score={risk.riskScore} />
        <Badge variant={riskLevel.variant} className={riskLevel.className}>{riskLevel.text}</Badge>
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="justification">
            <AccordionTrigger className="text-sm">View Justification & Factors</AccordionTrigger>
            <AccordionContent className="space-y-4 text-sm">
                <h4 className="font-semibold">Risk Factors</h4>
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                    {risk.riskFactors.map((factor, index) => (
                        <li key={index}>{factor}</li>
                    ))}
                </ul>
                <h4 className="font-semibold mt-4">Justification</h4>
                <p className="text-muted-foreground">{risk.justification}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
