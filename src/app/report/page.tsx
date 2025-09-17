
'use client';

import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Target, BookOpen, RefreshCw, Sparkles, TrendingUp, Loader2 } from 'lucide-react';
import type { AnalyzeAttachmentStyleOutput } from '@/ai/flows/analyze-attachment-style';
import { trackAttachmentStyleProgress, TrackAttachmentStyleProgressOutput } from '@/ai/flows/track-attachment-style-progress';

type StoredReport = AnalyzeAttachmentStyleOutput & {
    answers: Record<number, number>;
    scores: Record<string, number>;
}

function ReportDisplay() {
  const searchParams = useSearchParams();
  const data = searchParams.get('data');
  const prevData = searchParams.get('prevData');
  
  const [progressReport, setProgressReport] = useState<TrackAttachmentStyleProgressOutput | null>(null);
  const [isLoadingProgress, setIsLoadingProgress] = useState(false);

  useEffect(() => {
    if (prevData) {
      const analyzeProgress = async () => {
        setIsLoadingProgress(true);
        try {
          const currentReport: StoredReport = JSON.parse(decodeURIComponent(data!));
          const previousReport: StoredReport = JSON.parse(decodeURIComponent(prevData));

          const input = {
            previousAnswers: Object.values(previousReport.answers),
            currentAnswers: Object.values(currentReport.answers),
            previousScores: previousReport.scores,
            currentScores: currentReport.scores,
          };
          const result = await trackAttachmentStyleProgress(input);
          setProgressReport(result);
        } catch (error) {
          console.error("Failed to track progress:", error);
          // Handle error silently for now
        } finally {
          setIsLoadingProgress(false);
        }
      };
      analyzeProgress();
    }
  }, [data, prevData]);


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
                <CardTitle className="text-3xl">Profil Kelekatan Anda</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Gaya Dominan</h3>
                    <Badge variant="default" className="text-lg px-4 py-1 mt-1">{report.dominantStyle}</Badge>
                </div>
                {report.secondaryStyle && report.secondaryStyle.toLowerCase() !== 'none' && (
                <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Gaya Sekunder</h3>
                    <Badge variant="secondary" className="text-md px-3 py-1 mt-1">{report.secondaryStyle}</Badge>
                </div>
                )}
            </CardContent>
        </Card>

      {isLoadingProgress && (
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
             <Loader2 className="h-8 w-8 text-primary animate-spin" />
            <div>
              <CardTitle className="text-2xl">Menganalisis Kemajuan Anda...</CardTitle>
              <CardDescription>AI kami sedang membandingkan hasil Anda untuk melacak pertumbuhan Anda.</CardDescription>
            </div>
          </CardHeader>
        </Card>
      )}
      
      {progressReport && (
        <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
           <CardHeader className="flex flex-row items-center gap-4">
             <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
             <div>
                <CardTitle className="text-2xl text-green-900 dark:text-green-200">Laporan Kemajuan Anda</CardTitle>
                <CardDescription className="text-green-700 dark:text-green-300">Lihat bagaimana gaya kelekatan Anda berkembang.</CardDescription>
             </div>
           </CardHeader>
           <CardContent className="space-y-4">
                <div>
                    <h4 className="font-semibold text-lg">Analisis Kemajuan</h4>
                    <p className="text-base leading-relaxed">{progressReport.progressAnalysis}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-lg">Area untuk Pertumbuhan</h4>
                    <p className="text-base leading-relaxed">{progressReport.areasForGrowth}</p>
                </div>
           </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Lightbulb className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="text-2xl">Wawasan yang Dipersonalisasi</CardTitle>
            <CardDescription>Analisis yang dihasilkan AI dari pola respons Anda.</CardDescription>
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
            <CardTitle className="text-2xl">Tips untuk Bertumbuh</CardTitle>
            <CardDescription>Saran yang dapat ditindaklanjuti untuk membantu Anda membangun koneksi yang lebih aman.</CardDescription>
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
      
      <div className="text-center pt-6 space-y-4 md:space-y-0 md:space-x-4">
        <Link href="/quiz">
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Ulangi Kuis
          </Button>
        </Link>
        <Link href="/chat" passHref>
          <Button variant="outline">
              <Sparkles className="mr-2 h-4 w-4" />
              Chat dengan AI
          </Button>
        </Link>
        <Button variant="outline" disabled>
            <BookOpen className="mr-2 h-4 w-4" />
            Pelajari Lebih Lanjut (Segera Hadir)
        </Button>
      </div>
    </div>
  );
}


export default function ReportPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4">
        <Suspense fallback={<div className="text-center">Memuat laporan Anda...</div>}>
            <ReportDisplay />
        </Suspense>
    </div>
  );
}
