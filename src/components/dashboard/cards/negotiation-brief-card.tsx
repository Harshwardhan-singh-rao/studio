import type { NegotiationBriefOutput } from '@/ai/flows/negotiation-brief';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Clipboard, Lightbulb, Check } from 'lucide-react';

interface NegotiationBriefCardProps {
  brief: NegotiationBriefOutput;
}

export function NegotiationBriefCard({ brief }: NegotiationBriefCardProps) {
  const { toast } = useToast();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to Clipboard!',
      description: 'You can now paste the recommended text.',
      action: <Check className="h-5 w-5 text-green-500" />,
    });
  };

  return (
    <Card className="border-accent border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-accent">
          <Lightbulb />
          Your Negotiation Brief
        </CardTitle>
        <CardDescription>
          Tailored recommendations based on your negotiation goal.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {brief.relevantClauses.length > 0 ? (
          <Accordion type="single" collapsible className="w-full space-y-4">
            {brief.relevantClauses.map((clause, index) => (
              <AccordionItem value={`item-${index}`} key={index} className="rounded-md border bg-background px-4">
                <AccordionTrigger className="hover:no-underline">
                  <span className="font-semibold text-left">Clause Recommendation #{index + 1}</span>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                  <div>
                    <h4 className="font-semibold mb-1">Recommended Counter-Offer:</h4>
                    <div className="relative rounded-md border bg-muted/50 p-3">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 h-6 w-6"
                        onClick={() => handleCopy(clause.recommendedCounterOffer)}
                      >
                        <Clipboard className="h-4 w-4" />
                      </Button>
                      <p className="text-sm text-muted-foreground pr-8">
                        {clause.recommendedCounterOffer}
                      </p>
                    </div>
                  </div>
                   <div>
                    <h4 className="font-semibold mb-1">Rationale:</h4>
                    <p className="text-sm text-muted-foreground">{clause.rationale}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Original Clause:</h4>
                    <p className="text-xs text-muted-foreground/70 italic">
                      "{clause.originalClauseText}"
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="flex h-40 items-center justify-center rounded-md border border-dashed text-center">
            <p className="text-sm text-muted-foreground">
              Provide a negotiation goal in the form above to generate specific recommendations.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
