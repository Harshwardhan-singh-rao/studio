import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Linkedin, Twitter, Youtube } from 'lucide-react';

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
  { href: '/blog', label: 'Blog' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
];

const socialLinks = [
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Youtube, href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl text-white">LexiCheck</span>
            </Link>
            <p className="mt-4 text-sm text-slate-400">AI-powered contract analysis.</p>
          </div>
          <div className="grid grid-cols-2 md:col-span-3 gap-8">
            <div>
              <h3 className="font-semibold text-white tracking-wider uppercase">Product</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/signup" className="hover:text-white transition-colors">Demo</Link></li>
              </ul>
            </div>
             <div>
              <h3 className="font-semibold text-white tracking-wider uppercase">Company</h3>
              <ul className="mt-4 space-y-2">
                 {footerLinks.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-400">&copy; {new Date().getFullYear()} LexiCheck, Inc. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
                {socialLinks.map((link, index) => (
                    <Link key={index} href={link.href} className="text-slate-400 hover:text-white transition-colors">
                        <link.icon className="h-5 w-5" />
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
}
