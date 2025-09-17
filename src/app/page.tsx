import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, HeartHandshake, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  const features = [
    {
      icon: <BrainCircuit className="h-8 w-8 text-primary" />,
      title: 'Scientific Quiz',
      description: 'Answer questions designed to pinpoint your attachment tendencies.',
    },
    {
      icon: <Star className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Insights',
      description: 'Receive a personalized, nuanced analysis that goes beyond basic labels.',
    },
    {
      icon: <HeartHandshake className="h-8 w-8 text-primary" />,
      title: 'Actionable Tips',
      description: 'Get practical advice tailored to your style to foster healthier relationships.',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full pt-20 pb-24 md:pt-28 md:pb-32 text-center">
        <div className="container z-10 relative">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
            Understand Your Connections.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            AttachWise uses AI to provide deep, personal insights into your attachment style. Discover how you connect with others and learn to build healthier relationships.
          </p>
          <Link href="/quiz">
            <Button size="lg" className="font-bold">
              Start the Quiz for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover opacity-10"
          />
        )}
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-headline font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-headline">How does it work?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
                <p className="text-muted-foreground">
                  Our quiz presents you with a series of reflective statements about relationships. Based on your responses, our system calculates your baseline attachment scores. Then, our advanced AI analyzes the unique patterns in your answers to generate a personalized report that reveals your dominant attachment style, any secondary tendencies, and provides you with custom-tailored advice for personal growth.
                </p>
                <Link href="/quiz">
                  <Button variant="outline">Discover Your Style</Button>
                </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
