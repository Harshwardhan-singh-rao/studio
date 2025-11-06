import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, ScanText, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const steps = [
  {
    icon: Upload,
    title: 'Upload Contract',
    description: 'Easily upload your contracts in various formats like PDF, DOCX, or simply paste the text.',
  },
  {
    icon: ScanText,
    title: 'AI Analyzes Clauses',
    description: 'Our AI scans every clause, identifying risks, non-standard terms, and liabilities in seconds.',
  },
  {
    icon: ShieldCheck,
    title: 'Get Risks & Suggestions',
    description: 'Receive a detailed report with risk scores and actionable negotiation suggestions.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-poppins">
            Understand Your Contracts in 3 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            LexiCheck simplifies complex legal documents into clear, actionable insights.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {steps.map((step, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  <step.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-poppins">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16 text-center">
            <Card className="p-2 shadow-lg inline-block">
                <Image
                    src="https://picsum.photos/seed/lexigif/1000/600"
                    alt="LexiCheck App GIF"
                    width={1000}
                    height={600}
                    className="rounded-lg"
                    data-ai-hint="app workflow"
                />
            </Card>
        </div>
      </div>
    </section>
  );
}
