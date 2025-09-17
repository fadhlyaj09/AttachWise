'use server';

/**
 * @fileOverview Analyzes attachment style based on quiz answers using AI.
 *
 * - analyzeAttachmentStyle - A function that handles the attachment style analysis process.
 * - AnalyzeAttachmentStyleInput - The input type for the analyzeAttachmentStyle function.
 * - AnalyzeAttachmentStyleOutput - The return type for the analyzeAttachmentStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeAttachmentStyleInputSchema = z.object({
  answers: z
    .record(z.number())
    .describe('A map of question IDs to the user provided answers (1-5 scale)'),
  scores: z
    .object({
      anxious: z.number().describe('The anxious score.'),
      avoidant: z.number().describe('The avoidant score.'),
      secure: z.number().describe('The secure score.'),
    })
    .describe('The precalculated attachment style scores.'),
});
export type AnalyzeAttachmentStyleInput = z.infer<
  typeof AnalyzeAttachmentStyleInputSchema
>;

const AnalyzeAttachmentStyleOutputSchema = z.object({
  dominantStyle: z.string().describe('The dominant attachment style.'),
  secondaryStyle: z.string().describe('The secondary attachment style (if any).'),
  analysis: z
    .string()
    .describe('A personalized narrative analysis of the attachment style.'),
  tips: z.array(z.string()).describe('Practical tips for self-improvement.'),
});
export type AnalyzeAttachmentStyleOutput = z.infer<
  typeof AnalyzeAttachmentStyleOutputSchema
>;

export async function analyzeAttachmentStyle(
  input: AnalyzeAttachmentStyleInput
): Promise<AnalyzeAttachmentStyleOutput> {
  return analyzeAttachmentStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeAttachmentStylePrompt',
  input: {schema: AnalyzeAttachmentStyleInputSchema},
  output: {schema: AnalyzeAttachmentStyleOutputSchema},
  prompt: `User answers:\n{% for question, answer in answers %}\n{{question}}: {{answer}}\n{% endfor %}\n\nAttachment Style Scores:\nAnxious: {{scores.anxious}}\nAvoidant: {{scores.avoidant}}\nSecure: {{scores.secure}}\n\nTask:\n- Determine the dominant and secondary attachment styles based on the user's answers and scores. Attachment styles include: Secure, Anxious, Avoidant, Fearful/Disorganized.\n- Create a brief (3-4 sentences) personalized analysis of the user's attachment style, providing deeper insights and real-life examples.\n- Provide 2-3 practical and actionable tips for self-improvement, tailored to the user's attachment style.\n\nOutput format: Dominant Style: [style], Secondary Style: [style or None], Insight: [analysis], Tips: [tip1, tip2, tip3] `,
});

const analyzeAttachmentStyleFlow = ai.defineFlow(
  {
    name: 'analyzeAttachmentStyleFlow',
    inputSchema: AnalyzeAttachmentStyleInputSchema,
    outputSchema: AnalyzeAttachmentStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
