import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6 py-20 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                    <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-poppins">
                        Instantly Detect Contract Risks Before You Sign.
                    </h1>
                    <p className="mt-6 text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0">
                        AI that reviews, flags, and benchmarks your contracts in seconds — saving hours of legal review.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Button asChild size="lg" className="font-semibold">
                            <Link href="/dashboard">Get a Demo</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="font-semibold">
                            <Link href="#how-it-works">Watch in Action</Link>
                        </Button>
                    </div>
                </div>
                <div className="relative">
                    <Card className="p-2 shadow-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
                         <Image
                            src="https://picsum.photos/seed/lexidashboard/1200/800"
                            alt="LexiCheck Dashboard Mockup"
                            width={1200}
                            height={800}
                            className="rounded-lg"
                            data-ai-hint="dashboard animation"
                        />
                    </Card>
                </div>
            </div>
        </div>
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(217,249,251,0.7),rgba(255,255,255,0))] -z-10 dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,41,59,0.7),rgba(15,23,42,0))]"></div>
    </section>
  );
}
