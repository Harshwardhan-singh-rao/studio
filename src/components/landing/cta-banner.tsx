import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CtaBanner() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-poppins">
          Ready to Finalize Contracts 10x Faster?
        </h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Stop wasting time on manual reviews. Let LexiCheck give you the edge.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="font-semibold">
            <Link href="/dashboard">Get Started Free</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
