import { Card } from '@/components/ui/card';
import { Search, BarChart3, Bot, Zap } from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Clause Detection',
    description: 'Instantly highlights indemnities, liabilities, and payment risks.',
  },
  {
    icon: BarChart3,
    title: 'Benchmark Insights',
    description: 'Suggests industry-standard positions based on precedent data.',
  },
  {
    icon: Bot,
    title: 'Smart Summaries',
    description: 'Turns 20-page contracts into 5 actionable bullet points.',
  },
  {
    icon: Zap,
    title: 'Integrations',
    description: 'Works with DocuSign, Google Drive, and Slack for seamless workflow.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-poppins">
            A Smarter Way to Review Contracts
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            LexiCheck is packed with features designed to save you time and reduce risk.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-6 p-6 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold font-poppins">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
