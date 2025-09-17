
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, LineChart, MessageSquare } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleReportClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const report = localStorage.getItem('attachmentReport');
    if (report) {
      const reportData = encodeURIComponent(report);
      router.push(`/report?data=${reportData}`);
    } else {
      // If no report, go to quiz first
      router.push('/quiz');
    }
  };

  const features = [
    {
      icon: <BrainCircuit className="h-8 w-8 text-primary" />,
      title: 'Take the Quiz',
      description: 'Discover your attachment style by answering a series of insightful questions.',
      href: '/quiz',
      onClick: undefined,
    },
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: 'Track Your Progress',
      description: 'Retake the quiz to see how your attachment style evolves and gain new insights.',
      href: '/report',
      onClick: handleReportClick,
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-primary" />,
      title: 'Chat with AI',
      description: 'Ask questions and explore your attachment style further with a personal AI guide.',
      href: '/chat',
      onClick: undefined,
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full pt-20 pb-24 md:pt-28 md:pb-32 text-center bg-gradient-to-b from-background to-secondary">
        <div className="container z-10 relative">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Understand Your Connections.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            AttachWise uses AI to provide deep, personal insights into your attachment style. Discover how you connect with others and learn to build healthier relationships.
          </p>
          <Link href="/quiz">
            <Button size="lg">
              Start the Quiz for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {features.map((feature, index) => (
            <Link 
              key={index} 
              href={feature.href} 
              onClick={(e) => {
                if(feature.onClick) {
                  e.preventDefault();
                  feature.onClick(e);
                }
              }}
              className="block h-full"
            >
              <Card className="h-full transform transition-transform hover:-translate-y-2 hover:shadow-xl">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">How does it work?</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Our quiz presents you with a series of reflective statements about relationships. Based on your responses, our system calculates your baseline attachment scores. Then, our advanced AI analyzes the unique patterns in your answers to generate a personalized report that reveals your dominant attachment style, any secondary tendencies, and provides you with custom-tailored advice for personal growth.
                </p>
                <div className="mt-6">
                  <Link href="/quiz">
                    <Button variant="outline">Discover Your Style</Button>
                  </Link>
                </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
