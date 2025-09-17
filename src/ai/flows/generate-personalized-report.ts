'use server';

/**
 * @fileOverview Generates a personalized attachment style report using AI analysis.
 *
 * - generatePersonalizedReport - A function that generates the personalized report.
 * - GeneratePersonalizedReportInput - The input type for the generatePersonalizedReport function.
 * - GeneratePersonalizedReportOutput - The return type for the generatePersonalizedReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedReportInputSchema = z.object({
  quizResponses: z.record(z.string(), z.number()).describe('A map of quiz questions to the user answers (1-5 scale).'),
  categoryScores: z.object({
    anxious: z.number().describe('The anxious attachment score.'),
    avoidant: z.number().describe('The avoidant attachment score.'),
    secure: z.number().describe('The secure attachment score.'),
  }).describe('The attachment category scores.'),
});
export type GeneratePersonalizedReportInput = z.infer<typeof GeneratePersonalizedReportInputSchema>;

const GeneratePersonalizedReportOutputSchema = z.object({
  dominantStyle: z.string().describe('The dominant attachment style.'),
  secondaryStyle: z.string().describe('The secondary attachment style, if any.'),
  analysis: z.string().describe('A personalized narrative analysis of the user attachment style.'),
  tips: z.array(z.string()).describe('Actionable tips for personal development.'),
});
export type GeneratePersonalizedReportOutput = z.infer<typeof GeneratePersonalizedReportOutputSchema>;

export async function generatePersonalizedReport(input: GeneratePersonalizedReportInput): Promise<GeneratePersonalizedReportOutput> {
  return generatePersonalizedReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedReportPrompt',
  input: {schema: GeneratePersonalizedReportInputSchema},
  output: {schema: GeneratePersonalizedReportOutputSchema},
  prompt: `User answers:\n{% for question, answer in quizResponses %}\n{{question}}: {{answer}}\n{% endfor %}\n\nCategory Scores:\n- Anxious: {{categoryScores.anxious}}\n- Avoidant: {{categoryScores.avoidant}}\n- Secure: {{categoryScores.secure}}\n\nTask:\n- Determine the dominant and secondary attachment styles based on the user answers and scores.\n- Create a short (3-4 sentences) personalized narrative analysis of the user's attachment style, providing insight and real-life examples where relevant.\n- Provide 2-3 practical tips for personal development, tailored to the user's attachment style.\n\nEnsure the analysis and tips are easy to understand and actionable.\n`,
});

const generatePersonalizedReportFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedReportFlow',
    inputSchema: GeneratePersonalizedReportInputSchema,
    outputSchema: GeneratePersonalizedReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
