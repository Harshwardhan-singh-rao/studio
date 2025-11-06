
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-20 lg:py-32">
        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-poppins mb-8">
          About LexiCheck
        </h1>
        <div className="prose dark:prose-invert lg:prose-xl max-w-none">
          <p>
            LexiCheck was founded with a simple mission: to empower legal and business professionals to negotiate contracts with confidence. We believe that contract review shouldn't be a bottleneck. By leveraging the power of artificial intelligence, we're making legal analysis faster, more accurate, and accessible to everyone.
          </p>
          <p>
            Our team is composed of experienced lawyers, talented engineers, and AI researchers dedicated to building the future of legal technology. We're passionate about solving complex problems and creating tools that deliver real-world value.
          </p>
          <p>
            Thank you for being a part of our journey.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
