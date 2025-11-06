
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-20 lg:py-32">
        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-poppins mb-8">
          Terms of Service
        </h1>
        <div className="prose dark:prose-invert lg:prose-xl max-w-none space-y-4">
          <p>Last updated: October 26, 2023</p>

          <h2 className="text-2xl font-bold">1. Agreement to Terms</h2>
          <p>
            By using our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the services.
          </p>

          <h2 className="text-2xl font-bold">2. Service Description</h2>
          <p>
            LexiCheck provides AI-powered contract analysis for informational purposes only. Our service is not a substitute for legal advice from a qualified professional. You are responsible for all decisions made based on the information provided by our service.
          </p>

          <h2 className="text-2xl font-bold">3. User Responsibilities</h2>
          <p>
            You agree to use our services responsibly and in compliance with all applicable laws. You are responsible for maintaining the confidentiality of your account information.
          </p>

          <h2 className="text-2xl font-bold">4. Limitation of Liability</h2>
          <p>
           In no event shall LexiCheck be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
          </p>

          <h2 className="text-2xl font-bold">5. Governing Law</h2>
          <p>
            These terms shall be governed by the laws of the State of Delaware, without respect to its conflict of laws principles.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
