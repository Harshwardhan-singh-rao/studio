import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, Banknote, Gavel, Scale } from 'lucide-react';

export function InitialState() {
  const features = [
    {
      icon: ShieldAlert,
      title: 'Liability Detection',
      description: 'Uncover hidden liability clauses that could put you at risk.',
    },
    {
      icon: Banknote,
      title: 'Payment Term Analysis',
      description: 'Flag non-standard payment terms against industry benchmarks.',
    },
    {
      icon: Scale,
      title: 'Contract Risk Scoring',
      description: 'Get an objective risk score to quickly assess contract viability.',
    },
    {
      icon: Gavel,
      title: 'Negotiation Benchmarking',
      description: 'Receive AI-powered suggestions for a stronger negotiation position.',
    },
  ];

  return (
    <Card className="border-dashed">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Welcome to Your Legal Co-Pilot</CardTitle>
        <p className="text-muted-foreground">
          Ready to supercharge your contract review process? Start by pasting a contract above.
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
