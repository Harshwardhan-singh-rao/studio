import type { PaymentTermAnalysisOutput } from '@/ai/flows/payment-term-analysis';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Banknote } from 'lucide-react';

interface PaymentTermsCardProps {
  payment: PaymentTermAnalysisOutput;
}

export function PaymentTermsCard({ payment }: PaymentTermsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Banknote />
            Payment Terms
        </CardTitle>
        <CardDescription>Summary and non-standard conditions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
            <h4 className="font-semibold mb-2">Analysis Summary</h4>
            <p className="text-sm text-muted-foreground">{payment.summary}</p>
        </div>
        {payment.nonStandardTerms.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Non-Standard Terms</h4>
            <ScrollArea className="h-40">
                <ul className="space-y-3 pr-4">
                {payment.nonStandardTerms.map((term, index) => (
                    <li key={index} className="rounded-md border bg-muted/50 p-3 text-sm text-muted-foreground">
                    {term}
                    </li>
                ))}
                </ul>
            </ScrollArea>
          </div>
        )}
         {payment.nonStandardTerms.length === 0 && (
          <div className="flex h-40 items-center justify-center rounded-md border border-dashed text-center">
            <p className="text-sm text-muted-foreground">No non-standard payment terms were found.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
