import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Target, BookOpen, RefreshCw } from 'lucide-react';
import type { AnalyzeAttachmentStyleOutput } from '@/ai/flows/analyze-attachment-style';

function ReportDisplay({ data }: { data: string | undefined }) {
  if (!data) {
    return notFound();
  }

  let report: AnalyzeAttachmentStyleOutput;
  try {
    report = JSON.parse(decodeURIComponent(data));
  } catch (error) {
    console.error('Failed to parse report data:', error);
    return notFound();
  }

  return (
    <div className="space-y-6">
        <Card className="text-center bg-primary/5">
            <CardHeader>
                <CardTitle className="text-3xl font-headline">Your Attachment Profile</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Dominant Style</h3>
                    <Badge variant="default" className="text-lg px-4 py-1 mt-1">{report.dominantStyle}</Badge>
                </div>
                {report.secondaryStyle && report.secondaryStyle.toLowerCase() !== 'none' && (
                <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Secondary Style</h3>
                    <Badge variant="secondary" className="text-md px-3 py-1 mt-1">{report.secondaryStyle}</Badge>
                </div>
                )}
            </CardContent>
        </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Lightbulb className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="text-2xl font-headline">Personalized Insight</CardTitle>
            <CardDescription>An AI-generated analysis of your response patterns.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-relaxed">{report.analysis}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Target className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="text-2xl font-headline">Tips for Growth</CardTitle>
            <CardDescription>Actionable advice to help you build more secure connections.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {report.tips.map((tip, index) => (
              <li key={index} className="flex items-start">
                <div className="bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center font-bold text-sm mr-4 mt-1 shrink-0">
                  {index + 1}
                </div>
                <p className="text-base">{tip}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      
      <div className="text-center pt-6 space-x-4">
        <Link href="/quiz">
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Retake the Quiz
          </Button>
        </Link>
        <Button variant="outline" disabled>
            <BookOpen className="mr-2 h-4 w-4" />
            Learn More (Coming Soon)
        </Button>
      </div>
    </div>
  );
}

export default function ReportPage({ searchParams }: { searchParams: { data?: string } }) {
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4">
        <Suspense fallback={<div className="text-center">Loading your report...</div>}>
            <ReportDisplay data={searchParams.data} />
        </Suspense>
    </div>
  );
}
