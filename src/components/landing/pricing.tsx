import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const tiers = [
  {
    name: 'Startup',
    price: '$99',
    period: '/month',
    features: [
      '10 Contract Analyses/Month',
      'Standard Clause Detection',
      'Basic Risk Scoring',
      'Email Support',
    ],
    isPopular: false,
    href: '/dashboard?plan=startup'
  },
  {
    name: 'Business',
    price: '$249',
    period: '/month',
    features: [
      '50 Contract Analyses/Month',
      'Advanced Clause Detection',
      'Industry Benchmarking',
      'Negotiation Briefs',
      'Priority Support',
    ],
    isPopular: true,
    href: '/dashboard?plan=business'
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: [
      'Unlimited Analyses',
      'Custom AI Models',
      'API & Integrations',
      'Dedicated Account Manager',
      'SOC 2 & GDPR Compliance',
    ],
    isPopular: false,
    href: '/contact'
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-poppins">
            Transparent Pricing for Teams of All Sizes
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Choose the plan that's right for you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'border-primary border-2 shadow-primary/20 shadow-lg' : 'shadow-lg'}`}>
              <CardHeader className="relative">
                {tier.isPopular && (
                  <div className="absolute top-0 -translate-y-1/2 w-full flex justify-center">
                    <div className="bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">MOST POPULAR</div>
                  </div>
                )}
                <CardTitle className="font-poppins">{tier.name}</CardTitle>
                <CardDescription>
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                 <Button className="w-full" asChild variant={tier.isPopular ? 'default' : 'outline'}>
                  <Link href={tier.href}>
                    {tier.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
