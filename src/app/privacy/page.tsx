
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-20 lg:py-32">
        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-poppins mb-8">
          Privacy Policy
        </h1>
        <div className="prose dark:prose-invert lg:prose-xl max-w-none space-y-4">
            <p>Last updated: October 26, 2023</p>

            <h2 className="text-2xl font-bold">1. Introduction</h2>
            <p>
                Welcome to LexiCheck. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.
            </p>

            <h2 className="text-2xl font-bold">2. Information We Collect</h2>
            <p>
                We may collect personal information such as your name, email address, and payment information. We also collect data related to the contracts you upload for analysis. All contract data is encrypted and handled with the utmost confidentiality.
            </p>

            <h2 className="text-2xl font-bold">3. How We Use Your Information</h2>
            <p>
                We use the information we collect to:
            </p>
            <ul>
                <li>Provide, operate, and maintain our services.</li>
                <li>Improve, personalize, and expand our services.</li>
                <li>Understand and analyze how you use our services.</li>
                <li>Process your transactions.</li>
                <li>Communicate with you for customer service and marketing purposes.</li>
            </ul>

            <h2 className="text-2xl font-bold">4. Data Security</h2>
            <p>
                We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
            </p>

             <h2 className="text-2xl font-bold">5. Contact Us</h2>
            <p>
                If you have questions or comments about this Privacy Policy, please contact us at: privacy@lexicheck.com
            </p>

        </div>
      </main>
      <Footer />
    </div>
  );
}
