'use client';

import type { UseFormReturn } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Wand2 } from 'lucide-react';

interface ContractFormProps {
  form: UseFormReturn<any>;
  onSubmit: (values: any) => void;
  isLoading: boolean;
}

export function ContractForm({ form, onSubmit, isLoading }: ContractFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Analyze a New Contract</CardTitle>
            <CardDescription>
              Paste your contract text below to get an instant risk analysis and negotiation insights.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="contractText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Contract Document
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste the full text of your contract here..."
                      className="min-h-[250px] resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="negotiationPrompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Wand2 className="h-4 w-4" />
                    Negotiation Goal (Optional)
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., 'What is my strongest position for a quicker payment cycle?'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto">
              {isLoading ? 'Analyzing...' : 'Analyze Contract'}
            </Button>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
