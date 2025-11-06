
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const openPositions = [
  {
    title: 'Senior Frontend Engineer',
    location: 'Remote',
    department: 'Engineering',
  },
  {
    title: 'AI/ML Research Scientist',
    location: 'San Francisco, CA',
    department: 'AI Research',
  },
  {
    title: 'Product Marketing Manager',
    location: 'New York, NY',
    department: 'Marketing',
  },
];


export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-20 lg:py-32">
        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-poppins mb-8">
          Join Our Team
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mb-16">
            We're looking for passionate people to join us on our mission to revolutionize contract analysis. If you're excited about building the future of legal tech, we'd love to hear from you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {openPositions.map((position) => (
                <Card key={position.title}>
                    <CardHeader>
                        <CardTitle>{position.title}</CardTitle>
                        <CardDescription>{position.location} &middot; {position.department}</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <p>We're seeking a talented individual to fill this role. Click to learn more and apply.</p>
                    </CardContent>
                    <CardFooter>
                        <Button>Apply Now</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>

      </main>
      <Footer />
    </div>
  );
}
