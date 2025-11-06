import { ShieldCheck, Lock, FileKey } from 'lucide-react';

const securityFeatures = [
    {
        icon: ShieldCheck,
        title: "SOC 2 Type II",
        description: "Independently audited and certified for security, availability, and confidentiality.",
    },
    {
        icon: Lock,
        title: "GDPR Compliant",
        description: "Adhering to the highest standards of data protection and privacy for our EU users.",
    },
    {
        icon: FileKey,
        title: "ISO 27001",
        description: "Following internationally recognized standards for information security management.",
    },
];

export function Security() {
    return (
        <section id="security" className="py-20 lg:py-32 bg-slate-900 text-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold tracking-tight font-poppins">
                       Security You Can Trust
                    </h2>
                    <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
                        Your data is protected by enterprise-grade security protocols and compliance standards.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {securityFeatures.map((feature) => (
                        <div key={feature.title} className="text-center p-6 bg-slate-800/50 rounded-lg border border-slate-700">
                             <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-400 mb-4 ring-2 ring-blue-500/20">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 font-poppins">{feature.title}</h3>
                            <p className="text-slate-400">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
