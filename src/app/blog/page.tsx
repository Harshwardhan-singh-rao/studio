
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

const blogPosts = [
  {
    title: 'The Future of AI in Legal Tech',
    description: 'How artificial intelligence is transforming the legal landscape, one contract at a time.',
    author: 'Jane Doe',
    date: 'October 26, 2023',
    image: 'https://picsum.photos/seed/blog1/400/250',
    href: '#',
  },
  {
    title: '5 Common Contract Clauses to Watch Out For',
    description: 'A practical guide to identifying and negotiating risky clauses in your contracts.',
     author: 'John Smith',
    date: 'October 15, 2023',
    image: 'https://picsum.photos/seed/blog2/400/250',
    href: '#',
  },
   {
    title: 'How LexiCheck Saved a Client $1M',
    description: 'A case study on how our AI caught a critical liability clause that was missed during manual review.',
    author: 'Sarah Johnson',
    date: 'October 1, 2023',
    image: 'https://picsum.photos/seed/blog3/400/250',
    href: '#',
  },
];


export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-20 lg:py-32">
        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-poppins mb-8">
          LexiCheck Blog
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mb-16">
            Insights and updates from the team building the future of contract analysis.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
                <Card key={post.title} className="flex flex-col">
                    <CardHeader className="p-0">
                        <Image src={post.image} alt={post.title} width={400} height={250} className="rounded-t-lg object-cover w-full h-auto" />
                    </CardHeader>
                    <CardContent className="flex-1 p-6">
                        <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                        <CardDescription>{post.description}</CardDescription>
                    </CardContent>
                    <CardFooter className="p-6 pt-0 flex justify-between items-center text-sm text-muted-foreground">
                       <span>{post.author} &middot; {post.date}</span>
                       <Button asChild variant="link">
                           <Link href={post.href}>Read More</Link>
                       </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
