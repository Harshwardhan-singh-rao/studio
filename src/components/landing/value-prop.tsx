import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const metrics = [
  {
    value: '80%',
    label: 'Reduction in review time',
  },
  {
    value: '95%',
    label: 'Accuracy in risk detection',
  },
  {
    value: '10x',
    label: 'Faster contract finalization',
  },
];

const testimonials = [
  {
    quote: "LexiCheck caught a critical liability clause we missed. It saved us from a potentially disastrous deal. It's now a mandatory step in our process.",
    name: 'Sarah Johnson',
    title: 'General Counsel, TechCorp',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    companyLogo: '/path/to/techcorp-logo.svg',
  },
  {
    quote: "As a sales leader, I love how LexiCheck gives my team the confidence to negotiate better terms. We're closing deals faster than ever.",
    name: 'Michael Chen',
    title: 'VP of Sales, Innovate Inc.',
    avatar: 'https://picsum.photos/seed/michael/100/100',
    companyLogo: '/path/to/innovate-logo.svg',
  },
];

export function ValueProposition() {
  return (
    <section id="value-prop" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 dark:text-white font-poppins">
            The ROI of AI-Powered Contract Review
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            LexiCheck isn't just a tool; it's a competitive advantage.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-5xl font-extrabold text-primary">{metric.value}</p>
              <p className="mt-2 text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 shadow-lg">
              <CardContent className="p-0">
                <p className="text-lg font-medium text-gray-800 dark:text-gray-200">"{testimonial.quote}"</p>
                <div className="flex items-center mt-6">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
