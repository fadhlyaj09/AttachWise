
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { questions } from '@/lib/questions';
import { analyzeAttachmentStyle } from '@/ai/flows/analyze-attachment-style';
import { cn } from '@/lib/utils';
import type { AnalyzeAttachmentStyleOutput } from '@/ai/flows/analyze-attachment-style';

type Answers = Record<number, number>;

export default function QuizPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [isLoading, setIsLoading] = useState(false);

  const totalQuestions = questions.length;
  const progress = ((currentStep + 1) / totalQuestions) * 100;
  const currentQuestion = questions[currentStep];

  const handleAnswerChange = (questionId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: parseInt(value, 10) }));
  };

  const handleNext = () => {
    if (answers[currentQuestion.id] === undefined) {
      toast({
        title: 'Harap pilih jawaban',
        description: 'Anda harus memilih jawaban untuk melanjutkan.',
        variant: 'destructive',
      });
      return;
    }
    if (currentStep < totalQuestions - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== totalQuestions) {
       toast({
        title: 'Kuis Belum Selesai',
        description: 'Harap jawab semua pertanyaan sebelum mengirim.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      const scores = { anxious: 0, avoidant: 0, secure: 0 };
      const counts = { anxious: 0, avoidant: 0, secure: 0 };
      
      questions.forEach(q => {
        const answer = answers[q.id];
        const score = q.reverseScore ? 6 - answer : answer;
        scores[q.category] += score;
        counts[q.category]++;
      });

      const finalScores = {
        anxious: scores.anxious / counts.anxious,
        avoidant: scores.avoidant / counts.avoidant,
        secure: scores.secure / counts.secure,
      };

      const result: AnalyzeAttachmentStyleOutput = await analyzeAttachmentStyle({ answers, scores: finalScores });
      
      // Save current result to local storage for progress tracking
      const previousResult = localStorage.getItem('attachmentReport');
      const reportToStore = { ...result, answers, scores: finalScores };
      localStorage.setItem('attachmentReport', JSON.stringify(reportToStore));

      const reportData = encodeURIComponent(JSON.stringify(result));
      const previousReportData = previousResult ? encodeURIComponent(previousResult) : undefined;
      
      let url = `/report?data=${reportData}`;
      if (previousReportData) {
        url += `&prevData=${previousReportData}`;
      }
      
      router.push(url);

    } catch (error) {
      console.error('Failed to get analysis:', error);
      toast({
        title: 'Analisis Gagal',
        description: 'Terjadi kesalahan saat mendapatkan analisis Anda. Silakan coba lagi.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  const ratingLabels = ['Sangat Tidak Setuju', 'Tidak Setuju', 'Netral', 'Setuju', 'Sangat Setuju'];


  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
      <Card className="shadow-lg">
        <CardHeader>
          <Progress value={progress} className="mb-4" />
          <CardTitle className="text-2xl">
            Pertanyaan {currentStep + 1}/{totalQuestions}
          </CardTitle>
          <CardDescription className="text-lg pt-4 min-h-[6rem] flex items-center">{currentQuestion.text}</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            onValueChange={value => handleAnswerChange(currentQuestion.id, value)}
            value={answers[currentQuestion.id]?.toString()}
            className="space-y-4"
          >
            {[1, 2, 3, 4, 5].map(value => (
              <div
                key={value}
                className={cn(
                  "flex items-center space-x-3 p-4 border rounded-md transition-colors",
                  answers[currentQuestion.id] === value && "bg-primary/10 border-primary"
                )}
              >
                <RadioGroupItem value={value.toString()} id={`q${currentQuestion.id}-r${value}`} />
                <Label htmlFor={`q${currentQuestion.id}-r${value}`} className="flex-1 cursor-pointer text-base">
                  {ratingLabels[value-1]}
                </Label>
              </div>
            ))}
          </RadioGroup>
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 0 || isLoading}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali
            </Button>
            {currentStep < totalQuestions - 1 ? (
              <Button onClick={handleNext} disabled={isLoading}>
                Selanjutnya
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Menganalisis...
                  </>
                ) : (
                  'Dapatkan Laporan Saya'
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
