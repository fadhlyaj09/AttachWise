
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

export const maxDuration = 60; // Increase timeout to 60 seconds

type Answers = Record<number, number>;

export default function QuizPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isAnswerSelected, setIsAnswerSelected] = useState(false);

  const totalQuestions = questions.length;
  const progress = ((currentStep + 1) / totalQuestions) * 100;
  const currentQuestion = questions[currentStep];

  const handleAnswerChange = (questionId: number, value: string) => {
    const newAnswers = { ...answers, [questionId]: parseInt(value, 10) };
    setAnswers(newAnswers);
    setIsAnswerSelected(true);

    // If it's the last question, check for submission readiness
    if (currentStep === totalQuestions - 1) {
      if (Object.keys(newAnswers).length === totalQuestions) {
        // This is a bit of a hack to ensure the state is updated before a potential submit click
      }
    }
  };

  const handleNext = () => {
    if (answers[currentQuestion.id] === undefined) {
      toast({
        title: 'Please select an answer',
        description: 'You must select an answer to continue.',
        variant: 'destructive',
      });
      return;
    }
    if (currentStep < totalQuestions - 1) {
      setCurrentStep(currentStep + 1);
      setIsAnswerSelected(answers[questions[currentStep + 1].id] !== undefined);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setIsAnswerSelected(true); // Always allow going next after going back
    }
  };

  const handleSubmit = async () => {
    // A race condition can occur if the user clicks submit immediately after answering the last Q.
    // The `answers` state might not have updated yet. We check for totalQuestions - 1.
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < totalQuestions) {
      // If we are on the last question and one answer is missing, it's the one just selected.
       if (currentStep === totalQuestions - 1 && answeredCount === totalQuestions - 1 && answers[currentQuestion.id]) {
         // Allow submission, as the final answer is present but state hasn't caught up.
       } else {
          toast({
            title: 'Quiz Incomplete',
            description: 'Please answer all questions before submitting.',
            variant: 'destructive',
          });
          return;
       }
    }

    setIsLoading(true);

    try {
      const scores = { anxious: 0, avoidant: 0, secure: 0 };
      const counts = { anxious: 0, avoidant: 0, secure: 0 };
      
      questions.forEach(q => {
        const answer = answers[q.id];
        if (answer) { // Ensure answer exists
          const score = q.reverseScore ? 6 - answer : answer;
          scores[q.category] += score;
          counts[q.category]++;
        }
      });

      const finalScores = {
        anxious: counts.anxious > 0 ? scores.anxious / counts.anxious : 0,
        avoidant: counts.avoidant > 0 ? scores.avoidant / counts.avoidant : 0,
        secure: counts.secure > 0 ? scores.secure / counts.secure : 0,
      };

      const result: AnalyzeAttachmentStyleOutput = await analyzeAttachmentStyle({ answers, scores: finalScores });
      
      const reportToStore = { ...result, answers, scores: finalScores };
      
      const previousResult = localStorage.getItem('attachmentReport');
      localStorage.setItem('attachmentReport', JSON.stringify(reportToStore));

      const reportData = encodeURIComponent(JSON.stringify(reportToStore));
      const previousReportData = previousResult ? encodeURIComponent(previousResult) : undefined;
      
      let url = `/report?data=${reportData}`;
      if (previousReportData) {
        url += `&prevData=${previousReportData}`;
      }
      
      router.push(url);

    } catch (error) {
      console.error('Failed to get analysis:', error);
      toast({
        title: 'Analysis Failed',
        description: 'An error occurred while getting your analysis. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  const ratingLabels = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];


  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
      <Card className="shadow-lg">
        <CardHeader>
          <Progress value={progress} className="mb-4" />
          <CardTitle className="text-2xl">
            Question {currentStep + 1}/{totalQuestions}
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
              <Label
                key={value}
                htmlFor={`q${currentQuestion.id}-r${value}`}
                className={cn(
                  "flex items-center space-x-3 p-4 border rounded-md transition-colors cursor-pointer",
                  answers[currentQuestion.id] === value && "bg-primary/10 border-primary"
                )}
                onClick={() => handleAnswerChange(currentQuestion.id, value.toString())}
              >
                <RadioGroupItem value={value.toString()} id={`q${currentQuestion.id}-r${value}`} />
                <span className="flex-1 text-base">
                  {ratingLabels[value-1]}
                </span>
              </Label>
            ))}
          </RadioGroup>
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 0 || isLoading}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            {currentStep < totalQuestions - 1 ? (
              <Button onClick={handleNext} disabled={isLoading || !isAnswerSelected}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Get My Report'
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
